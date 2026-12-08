(() => {
  'use strict'

  const WATERMARK_TEXT = '© Shirley'
  const WATERMARK_OPACITY = 0.8
  const JPEG_TYPE = 'image/jpeg'
  const JPEG_QUALITY = 0.9
  const URL_RELEASE_DELAY_MS = 30_000

  async function loadDisplayImage(link) {
    const source = new URL(link.href)
    if (source.origin !== window.location.origin) {
      throw new Error('Watermark source must be hosted on this site')
    }

    const image = new Image()
    image.src = source.href
    await image.decode()
    return image
  }

  function drawWatermark(context, width, height) {
    const shortSide = Math.min(width, height)
    const fontSize = Math.max(12, Math.round(shortSide * 0.028))
    const margin = Math.max(8, Math.round(shortSide * 0.025))
    const textWidth = width - 2 * margin
    if (textWidth <= 0) throw new Error('Image is too small to watermark')

    const layer = document.createElement('canvas')
    layer.width = width
    layer.height = Math.min(height, margin + 2 * fontSize)
    const ink = layer.getContext('2d')
    if (!ink) throw new Error('Watermark canvas is unavailable')

    ink.font = `600 ${fontSize}px system-ui, sans-serif`
    ink.textAlign = 'right'
    ink.textBaseline = 'bottom'
    ink.lineJoin = 'round'
    ink.lineWidth = Math.max(1, fontSize * 0.085)
    ink.strokeStyle = 'black'
    ink.fillStyle = 'white'
    ink.strokeText(WATERMARK_TEXT, width - margin, layer.height - margin, textWidth)
    ink.fillText(WATERMARK_TEXT, width - margin, layer.height - margin, textWidth)

    // Blend once so overlapping fill and outline share the same opacity.
    context.save()
    context.globalAlpha = WATERMARK_OPACITY
    context.drawImage(layer, 0, height - layer.height)
    context.restore()
  }

  async function createWatermarkedJpeg(image) {
    const canvas = document.createElement('canvas')
    canvas.width = image.naturalWidth
    canvas.height = image.naturalHeight
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Canvas is unavailable')

    context.fillStyle = 'white'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(image, 0, 0)
    drawWatermark(context, canvas.width, canvas.height)

    const jpeg = await new Promise((resolve) => canvas.toBlob(resolve, JPEG_TYPE, JPEG_QUALITY))
    if (jpeg?.type !== JPEG_TYPE) throw new Error('JPEG export is unavailable')
    return jpeg
  }

  function startDownload(jpeg, filename) {
    const url = URL.createObjectURL(jpeg)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.hidden = true
    document.body.append(link)
    try {
      link.click()
    } finally {
      link.remove()
      // Give the browser time to start reading the URL before releasing it.
      window.setTimeout(() => URL.revokeObjectURL(url), URL_RELEASE_DELAY_MS)
    }
  }

  for (const figure of document.querySelectorAll('[data-photo-watermark]')) {
    const button = figure.querySelector('button[data-photo-download]')
    const sourceLink = figure.querySelector('a[data-photo-view][href]')
    const status = figure.querySelector('[data-photo-status]')
    const photoName = figure.dataset.photoWatermark
    if (!button || !sourceLink || !status || !photoName) continue

    button.addEventListener('click', async () => {
      button.disabled = true
      status.textContent = '正在生成带水印的照片…'
      try {
        const image = await loadDisplayImage(sourceLink)
        const jpeg = await createWatermarkedJpeg(image)
        startDownload(jpeg, `${photoName}-watermarked.jpg`)
        status.textContent = '已发起下载，请查看浏览器的下载记录。'
      } catch {
        status.textContent = '无法下载带水印的照片。请确认大图可以打开，再重试。'
      } finally {
        button.disabled = false
      }
    })
    button.hidden = false
  }
})()
