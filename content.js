const processed = new Set()
let enabled = true

chrome.storage.local.get(['enabled'], (res) => {
  if (typeof res.enabled === 'boolean') enabled = res.enabled
})

chrome.storage.onChanged.addListener((changes) => {
  if (changes.enabled) enabled = changes.enabled.newValue
})

function scanAndOpenLinks() {
  if (!enabled) return

  const links = document.querySelectorAll('#chatroom-messages a[href]')

  for (const link of links) {
    const url = link.href
    if (!url || processed.has(url)) continue

    processed.add(url)
    chrome.runtime.sendMessage({ type: 'openTabs', url: url })
  }
}

const observer = new MutationObserver(scanAndOpenLinks)
observer.observe(document.body, { childList: true, subtree: true })
