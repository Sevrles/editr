// DOM Elements
const apiKeyInput = document.getElementById('apiKey');
const saveApiKeyBtn = document.getElementById('saveApiKey');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');
const statusDiv = document.getElementById('status');
const resetBtn = document.getElementById('resetCursor');
const toggleBtn = document.getElementById('toggleCursor');
const cursorSizeSelect = document.getElementById('cursorSize');

let currentApiKey = '';
let isEnabled = true;

// Load saved data on popup open
document.addEventListener('DOMContentLoaded', async () => {
  const data = await chrome.storage.sync.get(['giphyApiKey', 'cursorEnabled', 'cursorSize']);

  if (data.giphyApiKey) {
    currentApiKey = data.giphyApiKey;
    apiKeyInput.value = currentApiKey;
    showStatus('API Key loaded', 'success');
  }

  if (data.cursorSize) {
    cursorSizeSelect.value = data.cursorSize;
  }

  isEnabled = data.cursorEnabled !== false;
  updateToggleButton();
});

// Save API Key
saveApiKeyBtn.addEventListener('click', async () => {
  const apiKey = apiKeyInput.value.trim();

  if (!apiKey) {
    showStatus('Please enter an API key', 'error');
    return;
  }

  currentApiKey = apiKey;
  await chrome.storage.sync.set({ giphyApiKey: apiKey });
  showStatus('API Key saved successfully!', 'success');
});

// Search GIFs
searchBtn.addEventListener('click', async () => {
  const query = searchInput.value.trim();

  if (!currentApiKey) {
    showStatus('Please save your API key first', 'error');
    return;
  }

  if (!query) {
    showStatus('Please enter a search term', 'error');
    return;
  }

  await searchGiphy(query);
});

// Search on Enter key
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    searchBtn.click();
  }
});

// Search Giphy API
async function searchGiphy(query) {
  showStatus('Searching...', '');
  resultsDiv.innerHTML = '<div class="loading">Loading GIFs...</div>';

  try {
    const response = await fetch(
      `https://api.giphy.com/v1/gifs/search?api_key=${currentApiKey}&q=${encodeURIComponent(query)}&limit=12&rating=g`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch GIFs. Check your API key.');
    }

    const data = await response.json();
    displayResults(data.data);
    showStatus(`Found ${data.data.length} GIFs`, 'success');
  } catch (error) {
    showStatus(error.message, 'error');
    resultsDiv.innerHTML = '';
  }
}

// Display search results
function displayResults(gifs) {
  if (gifs.length === 0) {
    resultsDiv.innerHTML = '<div class="loading">No GIFs found. Try another search!</div>';
    return;
  }

  resultsDiv.innerHTML = '';

  gifs.forEach((gif) => {
    const gifItem = document.createElement('div');
    gifItem.className = 'gif-item';

    const img = document.createElement('img');
    img.src = gif.images.fixed_height_small.url;
    img.alt = gif.title;

    gifItem.appendChild(img);

    gifItem.addEventListener('click', () => {
      selectGif(gif, gifItem);
    });

    resultsDiv.appendChild(gifItem);
  });
}

// Select a GIF as cursor
async function selectGif(gif, element) {
  // Remove previous selection
  document.querySelectorAll('.gif-item').forEach(item => {
    item.classList.remove('selected');
  });

  // Add selection to clicked item
  element.classList.add('selected');

  const cursorSize = cursorSizeSelect.value;

  // Get the original GIF URL (high quality)
  const cursorUrl = gif.images.original.url;

  // Save cursor data
  await chrome.storage.sync.set({
    customCursor: cursorUrl,
    cursorSize: cursorSize,
    cursorEnabled: true
  });

  // Send message to content script to update cursor
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    await chrome.tabs.sendMessage(tab.id, {
      action: 'updateCursor',
      cursorUrl: cursorUrl,
      cursorSize: cursorSize
    });
    showStatus('Cursor updated! Refresh page if needed.', 'success');
  } catch (error) {
    showStatus('Cursor saved! Refresh the page to see changes.', 'success');
  }

  isEnabled = true;
  updateToggleButton();
}

// Reset cursor to default
resetBtn.addEventListener('click', async () => {
  await chrome.storage.sync.remove(['customCursor', 'cursorSize']);

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    await chrome.tabs.sendMessage(tab.id, { action: 'resetCursor' });
    showStatus('Cursor reset to default', 'success');
  } catch (error) {
    showStatus('Cursor reset! Refresh page to see changes.', 'success');
  }

  document.querySelectorAll('.gif-item').forEach(item => {
    item.classList.remove('selected');
  });
});

// Toggle cursor on/off
toggleBtn.addEventListener('click', async () => {
  isEnabled = !isEnabled;
  await chrome.storage.sync.set({ cursorEnabled: isEnabled });

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    await chrome.tabs.sendMessage(tab.id, {
      action: isEnabled ? 'enableCursor' : 'disableCursor'
    });
    showStatus(isEnabled ? 'Custom cursor enabled' : 'Custom cursor disabled', 'success');
  } catch (error) {
    showStatus(isEnabled ? 'Cursor enabled! Refresh to see changes.' : 'Cursor disabled! Refresh to see changes.', 'success');
  }

  updateToggleButton();
});

// Update cursor size
cursorSizeSelect.addEventListener('change', async () => {
  const cursorSize = cursorSizeSelect.value;
  await chrome.storage.sync.set({ cursorSize: cursorSize });

  const data = await chrome.storage.sync.get(['customCursor']);
  if (data.customCursor) {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      await chrome.tabs.sendMessage(tab.id, {
        action: 'updateCursor',
        cursorUrl: data.customCursor,
        cursorSize: cursorSize
      });
      showStatus('Cursor size updated!', 'success');
    } catch (error) {
      showStatus('Size saved! Refresh to see changes.', 'success');
    }
  }
});

// Update toggle button text
function updateToggleButton() {
  toggleBtn.textContent = isEnabled ? 'Disable Custom Cursor' : 'Enable Custom Cursor';
}

// Show status message
function showStatus(message, type) {
  statusDiv.textContent = message;
  statusDiv.className = `status ${type}`;

  if (message) {
    setTimeout(() => {
      statusDiv.textContent = '';
      statusDiv.className = 'status';
    }, 3000);
  }
}
