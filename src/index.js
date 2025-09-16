import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import timelineItems from "./timelineItems.js";
import Timeline from "./Timeline.js";
import { Sparkles } from 'lucide-react'; // Lucas: Import sparkles icon
// Lucas: Import the image using a different syntax that works with Parcel
const lucasImage = new URL('./lucas.png', import.meta.url).href;

function App() {
  console.log('Image URL:', lucasImage);

  return (
    <div className="app-container">
      {/* Lucas: Centered header with title and author information */}
      <header className="app-header">
        <h1 className="app-title">
          Airtable Timeline Assignment <Sparkles size={24} className="title-icon" />
        </h1>
        <div className="app-subtitle">
          Created By: 
          <a 
            href="https://www.linkedin.com/in/lucasdezerto/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="author-link"
          >
            Lucas Passos
            <div className="avatar-bubble" id="avatar-bubble">
              <img 
                src={lucasImage} 
                alt="Lucas Passos" 
                className="avatar-image"
                onError={(e) => {
                  console.log('Image failed to load:', e.target.src);
                  e.target.style.display = 'none';
                  document.getElementById('avatar-bubble').classList.add('image-error');
                }}
                onLoad={() => console.log('Image loaded successfully')}
              />
            </div>
          </a>
        </div>
      </header>
      <Timeline items={timelineItems} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);