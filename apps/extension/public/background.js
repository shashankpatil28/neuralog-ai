// Listens for when a tab is updated (e.g., new URL)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url && tab.url.startsWith('http')) {
    console.log(`NeuraLog: Page visited: ${tab.title}`);
    sendDataToBackend({
      userId: 'temp_user_id', // TODO: Get from auth
      timestamp: Date.now(),
      url: tab.url,
      title: tab.title,
      eventType: 'page_visit'
    });
  }
});

// Listens for when the user clicks on a different tab
chrome.tabs.onActivated.addListener((activeInfo) => {
  chrome.tabs.get(activeInfo.tabId, (tab) => {
    if (tab.url && tab.url.startsWith('http')) {
      console.log(`NeuraLog: Tab activated: ${tab.title}`);
      sendDataToBackend({
        userId: 'temp_user_id', // TODO: Get from auth
        timestamp: Date.now(),
        url: tab.url,
        title: tab.title,
        eventType: 'tab_active'
      });
    }
  });
});

// A simple function to send data to our FastAPI backend
async function sendDataToBackend(eventData) {
  // TODO: Add auth token to headers

  // --- THIS IS THE UPDATED LOGIC ---
  // 1. Check if tracking is enabled before sending
  chrome.storage.local.get(['trackingEnabled'], async (result) => {
    
    // 2. Only if 'trackingEnabled' is true, proceed with the fetch
    if (result.trackingEnabled) {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/v1/track', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(eventData)
        });
        const responseData = await response.json();
        console.log('Backend response:', responseData);
      } catch (error) {
        console.error('Failed to send data to backend:', error);
      }
    } else {
      // 3. If tracking is off, do nothing and log it
      console.log('NeuraLog: Tracking is OFF. Event ignored.');
    }
  });
  // --- END OF UPDATED LOGIC ---
}

// Listen for messages from content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "SEND_DATA_TO_BACKEND") {
    console.log("Received data from content script:", request.payload.eventType);
    // Use our existing function to send it
    // This now automatically checks the toggle state!
    sendDataToBackend(request.payload);
    sendResponse({ status: "received" });
    return true; // Indicates async response
  }
});