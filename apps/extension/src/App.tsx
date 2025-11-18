import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [isEnabled, setIsEnabled] = useState(false);

  // On popup load, read the saved state from Chrome's storage
  useEffect(() => {
    // Check if chrome.storage is available (it won't be in a normal browser tab)
    if (chrome.storage && chrome.storage.local) {
      chrome.storage.local.get(['trackingEnabled'], (result) => {
        // Set state to the saved value, default to false if not set
        setIsEnabled(!!result.trackingEnabled);
      });
    }
  }, []);

  // When the toggle is clicked, save the new state
  const handleToggle = () => {
    const newState = !isEnabled;
    setIsEnabled(newState);

    // Save the new state to Chrome's storage
    if (chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ trackingEnabled: newState });
      
      // TODO: In the future, we can send a message to background.js
      // to tell it to start/stop immediately, but for now,
      // background.js will just read this value when it runs.
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>NeuraLog-ai</h1>
        <p>
          Tracking is <strong>{isEnabled ? 'ON' : 'OFF'}</strong>
        </p>
      </header>
      
      <div className="toggle-container">
        <label className="switch">
          <input 
            type="checkbox" 
            checked={isEnabled} 
            onChange={handleToggle} 
          />
          <span className="slider round"></span>
        </label>
      </div>

      {/* Auth section will go here later */}
      {/* <div className="auth-container">
        <button>Login with Google</button>
      </div> */}
    </div>
  );
}

export default App;