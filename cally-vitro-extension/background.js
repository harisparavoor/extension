// Records when the extension was installed or updated, so the popup can show it.
chrome.runtime.onInstalled.addListener((details) => {
  chrome.storage.local.set({
    lastEvent: details.reason, // "install" or "update"
    previousVersion: details.previousVersion || null,
    eventTime: new Date().toISOString()
  });
});

// Lets the company web app check that the extension is installed.
// Web app calls: chrome.runtime.sendMessage(EXTENSION_ID, { type: "ping" }, callback)
chrome.runtime.onMessageExternal.addListener((message, sender, sendResponse) => {
  if (message && message.type === "ping") {
    sendResponse({
      installed: true,
      version: chrome.runtime.getManifest().version
    });
  }
});
