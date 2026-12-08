(() => {
  'use strict'

  // Use the same dispatch target as PDF.js, even if embedded by another site.
  let eventTarget = document
  try {
    eventTarget = window.parent.document
  } catch {
    // A cross-origin parent is inaccessible; PDF.js falls back to this document.
  }

  function configureReader(event) {
    if (event.detail?.source !== window) return
    eventTarget.removeEventListener('webviewerloaded', configureReader)

    window.PDFViewerApplicationOptions.setAll({
      defaultUrl: '',
      defaultZoomValue: 'page-width',
      disablePreferences: true,
      enableComment: true,
      enableHighlightFloatingButton: true,
      enableScripting: false,
      localeProperties: { lang: 'zh-CN' },
    })
  }
  eventTarget.addEventListener('webviewerloaded', configureReader)
})()
