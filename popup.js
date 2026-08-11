const enabledEl = document.getElementById('enabled')
const openTabEl = document.getElementById('openTab')
const openIncognitoEl = document.getElementById('openIncognito')

chrome.storage.local.get(['enabled', 'openTab', 'openIncognito'], (res) => {
  enabledEl.checked = res.enabled !== false
  openTabEl.checked = res.openTab !== false
  openIncognitoEl.checked = res.openIncognito !== false
})

enabledEl.addEventListener('change', () => {
  chrome.storage.local.set({ enabled: enabledEl.checked })
})

openTabEl.addEventListener('change', () => {
  chrome.storage.local.set({ openTab: openTabEl.checked })
})

openIncognitoEl.addEventListener('change', () => {
  chrome.storage.local.set({ openIncognito: openIncognitoEl.checked })
})