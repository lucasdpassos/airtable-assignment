import React, { useState, useRef, useEffect } from "react";
import TimelineItem from "./TimelineItem.js";
import { toPng } from 'html-to-image';
import { ZoomIn, ZoomOut, Sun, Moon, Camera, Minus, Plus } from 'lucide-react'; // Lucas: Import icons

// Lucas: Function to assign items to lanes efficiently using the provided algorithm
function assignLanes(items) {
  const sortedItems = items.sort((a, b) =>
      new Date(a.start) - new Date(b.start)
  );
  const lanes = [];

  function assignItemToLane(item) {
      for (const lane of lanes) {
          if (new Date(lane[lane.length - 1].end) < new Date(item.start)) {
              lane.push(item);
              return;
          }
      }
      lanes.push([item]);
  }

  for (const item of sortedItems) {
      assignItemToLane(item);
  }
  return lanes;
}

// Lucas: Main Timeline component that renders items in horizontal lanes
function Timeline({ items }) {
  const [zoomLevel, setZoomLevel] = useState(3.38); // Lucas: Default zoom at 338%
  const [editingItem, setEditingItem] = useState(null);
  const [timelineItems, setTimelineItems] = useState(items);
  const [darkMode, setDarkMode] = useState(true); // Lucas: Default to dark mode
  const timelineRef = useRef(null);

  // Lucas: Calculate the date range for the timeline
  const getDateRange = () => {
    const dates = timelineItems.flatMap(item => [new Date(item.start), new Date(item.end)]);
    const minDate = new Date(Math.min(...dates));
    const maxDate = new Date(Math.max(...dates));
    
    // Add some padding to the timeline
    const paddingDays = 7;
    minDate.setDate(minDate.getDate() - paddingDays);
    maxDate.setDate(maxDate.getDate() + paddingDays);
    
    return { minDate, maxDate };
  };

  const { minDate, maxDate } = getDateRange();
  const totalDays = Math.ceil((maxDate - minDate) / (1000 * 60 * 60 * 24));

  // Lucas: Convert date to pixel position with precise calculation
  const dateToPixel = (date) => {
    const targetDate = new Date(date);
    const timelineStart = new Date(minDate);
    const timelineEnd = new Date(maxDate);
    
    // Lucas: Calculate exact milliseconds from start
    const msFromStart = targetDate.getTime() - timelineStart.getTime();
    const totalMs = timelineEnd.getTime() - timelineStart.getTime();
    
    // Lucas: Convert to pixel position with high precision
    const ratio = msFromStart / totalMs;
    return ratio * 800 * zoomLevel;
  };

  // Lucas: Convert pixel position back to date with precise calculation
  const pixelToDate = (pixel) => {
    const timelineStart = new Date(minDate);
    const timelineEnd = new Date(maxDate);
    const totalMs = timelineEnd.getTime() - timelineStart.getTime();
    
    // Lucas: Calculate ratio and convert back to date
    const ratio = pixel / (800 * zoomLevel);
    const msFromStart = ratio * totalMs;
    const targetDate = new Date(timelineStart.getTime() + msFromStart);
    
    return targetDate.toISOString().split('T')[0];
  };

  // Lucas: Handle zoom in and zoom out functionality
  const handleZoom = (direction) => {
    setZoomLevel(prev => {
      if (direction === 'in') {
        return Math.min(prev * 1.5, 5); // Max zoom 5x
      } else {
        return Math.max(prev / 1.5, 0.2); // Min zoom 0.2x
      }
    });
  };

  // Lucas: Handle drag and drop to change item dates
  const handleItemDrag = (itemId, newStart, newEnd) => {
    setTimelineItems(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, start: newStart, end: newEnd }
          : item
      )
    );
  };

  // Lucas: Handle inline editing of item names
  const handleItemNameChange = (itemId, newName) => {
    setTimelineItems(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, name: newName }
          : item
      )
    );
    setEditingItem(null);
  };

  // Lucas: Toggle dark mode and apply theme class to body
  const toggleDarkMode = () => {
    setDarkMode(prev => {
      const newMode = !prev;
      if (newMode) {
        document.body.classList.add('dark-theme');
      } else {
        document.body.classList.remove('dark-theme');
      }
      return newMode;
    });
  };

  // Lucas: Export timeline as PNG image
  const exportAsPNG = async () => {
    if (!timelineRef.current) return;
    
    try {
      // Lucas: Show loading state
      const originalCursor = document.body.style.cursor;
      document.body.style.cursor = 'wait';
      
      // Lucas: Generate PNG with high quality settings
      const dataUrl = await toPng(timelineRef.current, {
        quality: 1.0,
        pixelRatio: 2, // Higher resolution
        backgroundColor: darkMode ? '#0f172a' : '#ffffff',
        width: timelineRef.current.scrollWidth,
        height: timelineRef.current.scrollHeight,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left'
        }
      });
      
      // Lucas: Create download link
      const link = document.createElement('a');
      link.download = `timeline-${new Date().toISOString().slice(0, 10)}.png`;
      link.href = dataUrl;
      link.click();
      
      // Lucas: Reset cursor
      document.body.style.cursor = originalCursor;
      
      console.log('Timeline exported successfully!');
    } catch (error) {
      console.error('Error exporting timeline:', error);
      alert('Failed to export timeline. Please try again.');
    }
  };

  // Lucas: Initialize dark theme as default on component mount
  useEffect(() => {
    // Lucas: Apply dark theme by default
    document.body.classList.add('dark-theme');
    
    return () => {
      document.body.classList.remove('dark-theme');
    };
  }, []);

  // Lucas: Update theme when darkMode state changes
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [darkMode]);

  // Lucas: Generate lanes using the lane assignment algorithm
  const lanes = assignLanes(timelineItems);

  // Lucas: Generate a perfect timeline with accurate date markers
  const generateMonthMarkers = () => {
    const markers = [];
    const timelineWidth = 800 * zoomLevel;
    
    // Lucas: Start from the beginning of the first month in range
    const startDate = new Date(minDate);
    startDate.setDate(1); // First day of month
    
    // Lucas: End at the beginning of the month after maxDate
    const endDate = new Date(maxDate);
    endDate.setMonth(endDate.getMonth() + 1);
    endDate.setDate(1);
    
    // Lucas: Generate markers for each month in the range
    const current = new Date(startDate);
    
    while (current <= endDate) {
      const dateStr = current.toISOString().split('T')[0];
      const position = dateToPixel(dateStr);
      
      // Lucas: Only include markers that are visible in the timeline
      if (position >= -50 && position <= timelineWidth + 50) {
        // Lucas: Determine year display logic
        const isFirstMarker = markers.length === 0;
        const isNewYear = markers.length > 0 && 
          markers[markers.length - 1].date.getFullYear() !== current.getFullYear();
        const isJanuary = current.getMonth() === 0;
        
        const showYear = isFirstMarker || isNewYear || isJanuary;
        
        markers.push({
          date: new Date(current),
          position: position,
          label: current.toLocaleDateString('en-US', { 
            month: 'short',
            year: showYear ? 'numeric' : undefined
          })
        });
      }
      
      // Lucas: Move to next month
      current.setMonth(current.getMonth() + 1);
    }
    
    // Lucas: Filter markers that are too close together based on zoom level
    const minSpacing = zoomLevel > 2 ? 50 : zoomLevel > 1 ? 70 : 90;
    const filteredMarkers = [];
    let lastPosition = -minSpacing;
    
    for (const marker of markers) {
      if (marker.position - lastPosition >= minSpacing) {
        filteredMarkers.push(marker);
        lastPosition = marker.position;
      }
    }
    
    return filteredMarkers;
  };

  const monthMarkers = generateMonthMarkers();

  return (
    <div className="timeline-container">
      {/* Lucas: Enhanced controls with zoom and dark mode toggle */}
      <div className="timeline-controls">
        <div className="controls-section">
          <button onClick={() => handleZoom('out')} className="zoom-btn">
            <Minus size={16} />
            Zoom Out
          </button>
          <span className="zoom-level">Zoom: {(zoomLevel * 100).toFixed(0)}%</span>
          <button onClick={() => handleZoom('in')} className="zoom-btn">
            <Plus size={16} />
            Zoom In
          </button>
        </div>
        <div className="controls-section">
          <button onClick={toggleDarkMode} className="theme-btn">
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button onClick={exportAsPNG} className="export-btn">
            <Camera size={16} />
            Export PNG
          </button>
        </div>
      </div>

      <div className="timeline-wrapper" ref={timelineRef}>
        {/* Lucas: Enhanced timeline header with perfectly aligned grid markers */}
        <div className="timeline-header" style={{ width: `${800 * zoomLevel}px` }}>
          {monthMarkers.map((marker, index) => (
            <div
              key={`${marker.date.getFullYear()}-${marker.date.getMonth()}-${index}`}
              className="month-marker"
              style={{ left: `${marker.position}px` }}
            >
              <div className="month-line"></div>
              <div className="month-label">
                {marker.label}
              </div>
            </div>
          ))}
        </div>

        {/* Lucas: Timeline lanes containing the actual items */}
        <div className="timeline-lanes" style={{ width: `${800 * zoomLevel}px` }}>
          {lanes.map((lane, laneIndex) => (
            <div key={laneIndex} className="timeline-lane">
              {lane.map(item => (
                <TimelineItem
                  key={item.id}
                  item={item}
                  startPosition={dateToPixel(item.start)}
                  width={dateToPixel(item.end) - dateToPixel(item.start)}
                  onDrag={handleItemDrag}
                  onNameChange={handleItemNameChange}
                  isEditing={editingItem === item.id}
                  onStartEdit={() => setEditingItem(item.id)}
                  onEndEdit={() => setEditingItem(null)}
                  pixelToDate={pixelToDate}
                  dateToPixel={dateToPixel}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Timeline;
