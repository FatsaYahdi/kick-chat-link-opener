chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === 'openTabs' && msg.url) {
    chrome.storage.local.get(['openTab', 'openIncognito'], (res) => {
      if (res.openTab) {
        chrome.tabs.create({ url: msg.url, active: false })
      }
      if (res.openIncognito) {
        chrome.windows.create({ url: msg.url, incognito: true })
      }
    })
  }
})
