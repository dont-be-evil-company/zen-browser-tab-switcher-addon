import { Logger } from "./utils.js";

const browser = globalThis.browser ?? globalThis.chrome;

const NEW_TAB_URLS = new Set([
  "about:newtab",
  "chrome://newtab/",
  "chrome://newtab",
  "chrome://new-tab-page/",
  "chrome://new-tab-page",
  "chrome-untrusted://new-tab-page/",
  "chrome-untrusted://new-tab-page",
]);

const newTabRedirects = new Set();

const isBrowserNewTabUrl = (url) => {
  if (!url) return false;
  return NEW_TAB_URLS.has(url.split("#")[0]);
};

const maybeOverrideNewTab = async (tabId, url) => {
  if (!Number.isInteger(tabId) || tabId < 0 || !isBrowserNewTabUrl(url)) return;
  if (newTabRedirects.has(tabId)) return;
  newTabRedirects.add(tabId);
  try {
    const { overrideNewTab } = await browser.storage.sync.get("overrideNewTab");
    if (!overrideNewTab) return;
    await browser.tabs.update(tabId, {
      url: browser.runtime.getURL("newtab.html"),
    });
  } catch (error) {
    Logger.error("Error overriding new tab:", error);
  } finally {
    newTabRedirects.delete(tabId);
  }
};

browser.tabs.onCreated.addListener((tab) => {
  maybeOverrideNewTab(tab.id, tab.pendingUrl || tab.url);
});

browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  maybeOverrideNewTab(tabId, changeInfo.url || tab.url);
});

/* Listen for the command */
browser.commands.onCommand.addListener((command) => {
  if (command === "show-zen-browner-tab-switcher-omnibar") {
    /* Get the active tab and send message to its content script */
    browser.tabs
      .query({ active: true, currentWindow: true })
      .then((tabs) => {
        if (tabs[0] && Number.isInteger(tabs[0].id) && tabs[0].id >= 0) {
          browser.tabs
            .sendMessage(tabs[0].id, { type: "showOmnibar" })
            .then(() => {})
            .catch((error) => {
              Logger.error("Error sending showOmnibar message:", error);
            });
        } else {
          Logger.error("No valid active tab found");
        }
      })
      .catch((error) => {
        Logger.error("Error querying tabs:", error);
      });
  }
});

/* Handle messages from content scripts */
browser.runtime.onMessage.addListener((message, _, sendResponse) => {
  if (message.type === "getTabs") {
    browser.tabs
      .query({})
      .then((tabs) => {
        sendResponse(
          tabs.map((tab) => ({
            id: tab.id,
            title: tab.title || "Untitled",
            url: tab.url || "",
            favIconUrl: tab.favIconUrl || "",
            windowId: tab.windowId,
          })),
        );
      })
      .catch((error) => {
        Logger.error("Error querying tabs:", error);
        sendResponse({ error: error.message });
      });
    return true; /* Keep the message channel open for async response */
  } else if (message.type === "switchTab") {
    const tabId = message.tabId;
    if (!Number.isInteger(tabId) || tabId < 0) {
      Logger.error("Invalid tabId:", tabId);
      sendResponse({ error: "Invalid tabId" });
      return true;
    }
    browser.tabs
      .get(tabId)
      .then((tab) => {
        if (!tab || !Number.isInteger(tab.windowId)) {
          Logger.error("Tab not found or invalid windowId for tabId:", tabId);
          sendResponse({ error: "Tab or window not found" });
          return;
        }
        browser.windows
          .update(tab.windowId, { focused: true })
          .then(() => {
            browser.tabs
              .update(tabId, { active: true })
              .then(() => {
                sendResponse({ success: true });
              })
              .catch((error) => {
                Logger.error("Error activating tab:", error);
                sendResponse({ error: error.message });
              });
          })
          .catch((error) => {
            Logger.error("Error focusing window:", error);
            sendResponse({ error: error.message });
          });
      })
      .catch((error) => {
        Logger.error("Error getting tab:", error);
        sendResponse({ error: error.message });
      });
    return true; /* Keep the message channel open for async response */
  } else if (message.type === "closeTab") {
    const tabId = message.tabId;
    if (!Number.isInteger(tabId) || tabId < 0) {
      Logger.error("Invalid tabId for closing:", tabId);
      sendResponse({ error: "Invalid tabId" });
      return true;
    }
    browser.tabs
      .remove(tabId)
      .then(() => {
        sendResponse({ success: true });
      })
      .catch((error) => {
        Logger.error("Error closing tab:", error);
        sendResponse({ error: error.message });
      });
    return true;
  } else if (message.type === "getConfig") {
    browser.storage.sync
      .get()
      .then((config) => {
        sendResponse(config);
      })
      .catch((error) => {
        Logger.error("Error getting config:", error);
      });
    return true;
  }
});

Logger.log("Background script initialized");
