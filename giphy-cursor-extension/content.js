// Content script to manage custom cursor

// Initialize cursor on page load
(async function initCursor() {
  const data = await chrome.storage.sync.get(['customCursor', 'cursorSize', 'cursorEnabled']);

  if (data.customCursor && data.cursorEnabled !== false) {
    applyCursor(data.customCursor, data.cursorSize || '32');
  }
})();

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'updateCursor') {
    applyCursor(message.cursorUrl, message.cursorSize);
    sendResponse({ success: true });
  } else if (message.action === 'resetCursor') {
    removeCursor();
    sendResponse({ success: true });
  } else if (message.action === 'disableCursor') {
    removeCursor();
    sendResponse({ success: true });
  } else if (message.action === 'enableCursor') {
    chrome.storage.sync.get(['customCursor', 'cursorSize'], (data) => {
      if (data.customCursor) {
        applyCursor(data.customCursor, data.cursorSize || '32');
      }
    });
    sendResponse({ success: true });
  }
  return true;
});

// Apply custom cursor
function applyCursor(cursorUrl, size) {
  // Remove existing style if any
  removeCursor();

  // Create style element
  const style = document.createElement('style');
  style.id = 'giphy-cursor-style';

  // Calculate hotspot (center of cursor)
  const hotspot = Math.floor(size / 2);

  // Create CSS with the custom cursor
  style.textContent = `
    * {
      cursor: url('${cursorUrl}') ${hotspot} ${hotspot}, auto !important;
    }

    a, button, input[type="submit"], input[type="button"],
    select, [role="button"], [onclick] {
      cursor: url('${cursorUrl}') ${hotspot} ${hotspot}, pointer !important;
    }

    input[type="text"], input[type="email"], input[type="password"],
    input[type="search"], input[type="tel"], input[type="url"],
    textarea, [contenteditable="true"] {
      cursor: url('${cursorUrl}') ${hotspot} ${hotspot}, text !important;
    }
  `;

  document.head.appendChild(style);

  // Also apply to body as fallback
  document.body.style.setProperty('cursor', `url('${cursorUrl}') ${hotspot} ${hotspot}, auto`, 'important');
}

// Remove custom cursor
function removeCursor() {
  const existingStyle = document.getElementById('giphy-cursor-style');
  if (existingStyle) {
    existingStyle.remove();
  }

  // Reset body cursor
  document.body.style.cursor = '';
}

// Watch for dynamically added elements
const observer = new MutationObserver(() => {
  chrome.storage.sync.get(['customCursor', 'cursorSize', 'cursorEnabled'], (data) => {
    if (data.customCursor && data.cursorEnabled !== false) {
      // Check if style still exists
      if (!document.getElementById('giphy-cursor-style')) {
        applyCursor(data.customCursor, data.cursorSize || '32');
      }
    }
  });
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});
