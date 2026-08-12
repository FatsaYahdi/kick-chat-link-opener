chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type !== 'openTabs' || !msg.url) return

  chrome.storage.local.get(['enabled', 'openTab', 'openIncognito'], (res) => {
    if (res.enabled === false) return

    if (res.openTab !== false) {
      chrome.tabs.create({ url: msg.url, active: false })
    }

    if (res.openIncognito === true) {
      chrome.windows.create({ url: msg.url, incognito: true })
    }
  })
})
