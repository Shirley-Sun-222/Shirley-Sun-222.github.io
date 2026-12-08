(() => {
  'use strict'

  const GISCUS_ORIGIN = 'https://giscus.app'

  async function showPageViews(element) {
    const { pageViews, pagePath, viewLabel } = element.dataset
    const tracking = document.createElement('script')
    tracking.src = 'https://gc.zgo.at/count.js'
    tracking.async = true
    tracking.dataset.goatcounter = `${pageViews}/count`
    tracking.dataset.goatcounterSettings = JSON.stringify({ path: pagePath })
    document.head.append(tracking)

    try {
      const response = await fetch(`${pageViews}/counter/${encodeURIComponent(pagePath)}.json`)
      if (!response.ok) return
      const { count } = await response.json()
      if (typeof count !== 'string' || !/^\d+(?:[, .\u00a0\u202f]\d{3})*$/.test(count)) return
      element.textContent = `${viewLabel} ${count} 次`
      element.hidden = false
    } catch {
      // A blocked or unavailable counter must not affect the rest of the page.
    }
  }

  function loadComments(element) {
    const { repo, repoId, category, categoryId, pagePath } = element.dataset
    if (!repo || !repoId || !category || !categoryId) return

    const theme = () => document.body.dataset.mdColorScheme === 'slate' ? 'transparent_dark' : 'light'
    const client = document.createElement('script')
    client.src = `${GISCUS_ORIGIN}/client.js`
    client.async = true
    client.crossOrigin = 'anonymous'
    Object.assign(client.dataset, {
      repo, repoId, category, categoryId,
      mapping: 'specific',
      term: pagePath,
      strict: '1',
      reactionsEnabled: '1',
      emitMetadata: '0',
      inputPosition: 'bottom',
      theme: theme(),
      lang: 'zh-CN',
      loading: 'lazy',
    })

    function syncTheme() {
      client.dataset.theme = theme()
      const frame = element.querySelector('iframe.giscus-frame')
      frame?.contentWindow?.postMessage({ giscus: { setConfig: { theme: theme() } } }, GISCUS_ORIGIN)
    }

    const paletteObserver = new MutationObserver(syncTheme)
    paletteObserver.observe(document.body, { attributes: true, attributeFilter: ['data-md-color-scheme'] })
    element.addEventListener('load', syncTheme, true)
    client.addEventListener('error', () => {
      paletteObserver.disconnect()
      element.hidden = true
    }, { once: true })
    element.hidden = false
    element.append(client)
  }

  const stats = document.querySelector('[data-page-views]')
  const comments = document.querySelector('[data-page-comments]')
  if (stats?.dataset.siteOrigin === window.location.origin) void showPageViews(stats)
  if (comments?.dataset.siteOrigin === window.location.origin) loadComments(comments)
})()
