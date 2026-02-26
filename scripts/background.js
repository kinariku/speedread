(() => {
  "use strict";

  const COMMAND_TOGGLE_POPUP = "toggle-speedread-popup";

  chrome.commands.onCommand.addListener(async (command) => {
    if (command !== COMMAND_TOGGLE_POPUP) {
      return;
    }

    try {
      const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!activeTab || typeof activeTab.id !== "number") {
        return;
      }

      chrome.tabs.sendMessage(activeTab.id, { type: "speedread-toggle-popup" }, () => {
        void chrome.runtime.lastError;
      });
    } catch {
      // no-op: command may be triggered on unsupported pages
    }
  });
})();
