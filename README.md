# Airtable Timeline Assignment

A sleek, interactive timeline component that I built from scratch using React and vanilla JavaScript. This was my take on the Airtable timeline challenge, focusing on clean code and smooth user interactions.

## ✨ Features

- **🎯 Drag & Drop**: Move timeline items around and resize them by dragging the edges to change dates
- **✏️ Inline Editing**: Double-click any item to rename it instantly
- **🌙 Dark/Light Mode**: Toggle between themes with a beautiful dark mode as default
- **🔍 Zoom Controls**: Zoom from 20% to 500% to get the perfect view of your timeline
- **📷 PNG Export**: Export your timeline as a high-quality PNG image
- **📱 Responsive Design**: Works great on desktop and mobile
- **⚡ Smooth Animations**: Polished interactions with hover effects and transitions
- **📊 Smart Lane Assignment**: Items are automatically organized in the most space-efficient way

## 🎨 Design Philosophy

I chose to stick with the starter code approach using vanilla JavaScript + React instead of jumping to a modern framework like Next.js with Tailwind CSS. Why? Because the goal wasn't to build the most sophisticated timeline with every possible feature - it was to show that I can work with existing code, handle pure JavaScript logic, and create something functional and beautiful in under 4 hours.

Sometimes the best solution isn't the fanciest one. Sometimes it's about taking what you're given and making it shine.

## 🔥 Challenges I Faced

### The Date Rendering
 Getting the date markers to align perfectly with the timeline content was trickier than I expected. The issue was that I was trying to force a grid system instead of working with the actual date positions. I went through several iterations:
- First tried absolute positioning with monthly intervals
- Then attempted a fixed grid system that looked pretty but didn't match real dates
- Finally landed on a mathematical approach using precise millisecond calculations

The breakthrough came when I realized I needed to generate dates sequentially and filter them based on spacing, rather than trying to create artificial grid positions.

### Drag vs Double-Click: The Event War
This was genuinely frustrating. I had drag-and-drop working beautifully, but then double-click editing would never trigger because the `mousedown` event was hijacking everything. The solution wasn't obvious at first.

I tried several approaches:
- Using timeouts to distinguish between clicks (messy)
- Complex event state management (overcomplicated)
- Finally settled on a movement threshold - only start dragging if the mouse moves more than 5px

The elegant solution was to separate the concerns: let the click events through normally, but only initiate drag operations when there's actual movement intent.

## How to Run

1. Navigate to the project directory
2. Run `npm install` to install dependencies
3. Run `npm start` to start the development server
4. Open your browser (should open automatically) to view the timeline

## Implementation Details

### What I'm Proud Of

1. **The Interactions Feel Natural**: I spent a lot of time getting the hover states and transitions just right. When you drag an item, it rotates slightly and scales up - those little details matter.

2. **Working with the Given Code**: Instead of throwing away the starter code, I embraced it. The `assignLanes.js` function was actually pretty clever, and I built the entire lane system around it.

3. **The Dark Mode**: It's not just "invert the colors" - I carefully chose a palette that's easy on the eyes and maintains good contrast. Plus, it's the default because dark mode is just better.

4. **Performance**: Even with 16+ timeline items, drag operations are smooth thanks to throttling and efficient state management. No janky animations here.

5. **The Little Things**: The avatar bubble animation, the snap-to-grid dragging, the export filename with today's date - these aren't requirements, but they make the app feel polished.

### What I'd Do Differently Next Time

1. **Start with the Date System**: I'd tackle the date alignment challenge first instead of leaving it for later. It ended up being more complex than I anticipated.

2. **Mobile-First Approach**: While the timeline is responsive, I designed for desktop first. Starting mobile would have led to different interaction patterns.

3. **More Accessibility**: I focused on visual polish but didn't spend enough time on keyboard navigation and screen readers. That's important stuff.

4. **State Management**: For a larger app, I'd probably reach for Context or a proper state management library. The prop drilling got a bit messy.

5. **Testing**: I was so focused on getting features working that I didn't write any tests. In a real project, I'd have at least basic unit tests for the core functions.

### Design Decisions I Made

1. **Stuck with the Algorithm**: The provided `assignLanes.js` was actually solid, so I didn't reinvent the wheel. Sometimes the best code is the code you don't write.

2. **Native Events Over HTML5 Drag API**: The HTML5 drag-and-drop API is... not great. Native mouse events gave me way more control over the experience.

3. **Color Psychology**: I went with a 5-color rotation that's both visually distinct and colorblind-friendly. The gradients add depth without being distracting.

4. **Horizontal First**: Timeline apps are inherently horizontal, so I optimized for that. Vertical scrolling is secondary.

5. **Inspiration from the Pros**: I definitely looked at Asana, Linear, and Monday.com for reference. No shame in learning from the best.

### Technical Choices

- **React Hooks**: Used functional components with hooks for cleaner, more maintainable code
- **CSS-in-CSS**: Chose traditional CSS over CSS-in-JS for better performance and easier theming
- **Date Calculations**: Implemented custom date-to-pixel conversion for precise positioning
- **State Management**: Used local component state since the timeline is self-contained

### How I'd Test This (If I Had More Time)

1. **Unit Tests**: The date calculations and lane assignment logic definitely need tests. Those functions are pure and easy to test.

2. **User Journey Tests**: Can a user actually accomplish their goals? Can they create, edit, and export a timeline without getting confused?

3. **Edge Cases**: What happens with overlapping dates? Items that are too short? Really long item names?

4. **Performance**: How does it handle 100+ items? Where does it start to feel slow?

5. **Real User Testing**: Nothing beats watching someone actually use your app. You learn so much from just observing.

## Final Thoughts

This was a fun challenge! I love projects where you get to focus on the user experience and make something that feels good to use. The 4-hour constraint was actually helpful - it forced me to prioritize features and not get lost in perfectionism.

The timeline works well, looks good, and has some nice touches that make it feel polished. More importantly, it shows that you can build something solid with vanilla JavaScript and React without needing a massive framework or library ecosystem.

### For a Real Product Though...

If I was building this as a production application, I'd probably reach for different tools:

- **Next.js** for the framework (better performance, SSR, routing out of the box)
- **Tailwind CSS** for styling (faster development, consistent design system)
- **Zustand** for state management (cleaner than Context API, less boilerplate than Redux)
- **TypeScript** for type safety (catch bugs before they happen)
- **GitHub Actions** for CI/CD (automated testing, building, and deployment)
- **Vercel** or **Netlify** for hosting (zero-config deployments)

But this assignment was specifically about working with the given starter code and showing vanilla JavaScript skills. Sometimes the constraint is the point.

---

**Tech Stack**: React 18, Vanilla JavaScript, CSS3, html-to-image, Lucide React  
**Build Tool**: Parcel  
**Browser Support**: Modern browsers (Chrome 80+, Firefox 75+, Safari 13+, Edge 80+)
