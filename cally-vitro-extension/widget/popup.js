const manifest = chrome.runtime.getManifest();

document.getElementById("name").textContent = manifest.name;
document.getElementById("version").textContent = manifest.version;
document.getElementById("extId").textContent = chrome.runtime.id;
document.getElementById("updateUrl").textContent =
  manifest.update_url || "Not set (local build)";

// installType is "admin" when the extension was installed by policy (GPO).
chrome.management.getSelf((info) => {
  const el = document.getElementById("installType");
  const note = document.getElementById("note");

  if (info.installType === "admin") {
    el.textContent = "Installed by company policy";
    el.className = "ok";
  } else if (info.installType === "development") {
    el.textContent = "Loaded unpacked (developer)";
    el.className = "warn";
    note.textContent = "This copy was loaded by hand. Policy installs show “Installed by company policy”.";
  } else {
    el.textContent = info.installType;
    el.className = "warn";
  }
});

chrome.storage.local.get(["lastEvent", "previousVersion", "eventTime"], (data) => {
  const el = document.getElementById("lastEvent");
  if (!data.lastEvent) return;

  const when = new Date(data.eventTime).toLocaleString();
  el.textContent = data.lastEvent === "update" && data.previousVersion
    ? `Updated from ${data.previousVersion} on ${when}`
    : `Installed on ${when}`;
});
