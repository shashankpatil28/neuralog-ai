console.log('NeuraLog Content Script Injected!');

// --- Track Text Inputs ---
// Debounce function to avoid spamming the backend on every keystroke
function debounce(func, delay) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), delay);
  };
}

const handleInput = (event) => {
  const target = event.target;
  // Ignore passwords!
  if (target.type === 'password' || !target.value) {
    return;
  }

  // Check if it's a "significant" input (e.g., chat box, search bar)
  // This logic can be improved later
  if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
    console.log('NeuraLog: User typed:', target.value.substring(0, 50) + '...');
    
    // Send data to the background script, which will send to backend
    chrome.runtime.sendMessage({
      type: "SEND_DATA_TO_BACKEND",
      payload: {
        userId: 'temp_user_id', // TODO: Get from auth
        timestamp: Date.now(),
        url: window.location.href,
        title: document.title,
        eventType: 'text_input',
        inputValue: target.value 
      }
    });
  }
};

// We debounce this to 2 seconds to capture the *end* of a typing session
document.addEventListener('input', debounce(handleInput, 2000));

// --- Listen for messages from background.js (if needed) ---
// (Not used yet, but good to have)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'GET_DOM_CONTENT') {
    // This is how the background *could* ask for data
    sendResponse({ content: document.body.innerText.substring(0, 1000) });
  }
});