import React, { useState, useRef } from "react";

// Lucas: Individual timeline item component with drag and drop functionality
function TimelineItem({ 
  item, 
  startPosition, 
  width, 
  onDrag, 
  onNameChange, 
  isEditing, 
  onStartEdit, 
  onEndEdit,
  pixelToDate,
  dateToPixel 
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragType, setDragType] = useState(null); // 'move', 'resize-start', 'resize-end'
  const [dragStart, setDragStart] = useState({ x: 0, startPos: 0, width: 0 });
  const [editName, setEditName] = useState(item.name);
  const [isDragActive, setIsDragActive] = useState(false); // Lucas: Track if actively dragging
  const itemRef = useRef(null);

  // Lucas: Separate handlers for drag and double-click to avoid conflicts
  const handleDoubleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onStartEdit();
  };

  const handleMouseDown = (e, type) => {
    // Lucas: Only prevent default on resize handles, not on content
    if (type !== 'move') {
      e.preventDefault();
    }
    e.stopPropagation();
    
    let hasMoved = false;
    const startX = e.clientX;
    
    const initialDragStart = {
      x: e.clientX,
      startPos: startPosition,
      width: width
    };
    
    // Lucas: Throttled drag handler to reduce re-renders and maintain text visibility
    let lastUpdate = 0;
    const handleMouseMove = (e) => {
      const deltaX = Math.abs(e.clientX - startX);
      
      // Lucas: Only start dragging if mouse moved more than 5px
      if (deltaX > 5 && !hasMoved) {
        hasMoved = true;
        setIsDragging(true);
        setIsDragActive(true);
        setDragType(type);
        setDragStart(initialDragStart);
        
        // Lucas: Add visual cursor feedback for drag operations
        document.body.style.cursor = type === 'move' ? 'grabbing' : 'ew-resize';
        document.body.style.userSelect = 'none';
      }
      
      if (!hasMoved) return;
      
      const now = Date.now();
      // Lucas: Throttle updates to every 16ms (60fps) to maintain smooth text display
      if (now - lastUpdate < 16) return;
      lastUpdate = now;
      
      const totalDeltaX = e.clientX - initialDragStart.x;
      
      if (type === 'move') {
        // Lucas: Move entire item with snap-to-grid functionality
        const newStartPos = Math.max(0, initialDragStart.startPos + totalDeltaX);
        const snappedStartPos = Math.round(newStartPos / 5) * 5; // Snap to 5px grid
        const newStartDate = pixelToDate(snappedStartPos);
        const newEndDate = pixelToDate(snappedStartPos + initialDragStart.width);
        
        onDrag(item.id, newStartDate, newEndDate);
      } else if (type === 'resize-start') {
        // Lucas: Resize from start with minimum duration constraint
        const minWidth = 30; // Minimum 30px width
        const maxStartPos = initialDragStart.startPos + initialDragStart.width - minWidth;
        const newStartPos = Math.max(0, Math.min(initialDragStart.startPos + totalDeltaX, maxStartPos));
        const snappedStartPos = Math.round(newStartPos / 5) * 5;
        const newStartDate = pixelToDate(snappedStartPos);
        
        onDrag(item.id, newStartDate, item.end);
      } else if (type === 'resize-end') {
        // Lucas: Resize from end with minimum duration constraint
        const minWidth = 30;
        const newWidth = Math.max(minWidth, initialDragStart.width + totalDeltaX);
        const snappedWidth = Math.round(newWidth / 5) * 5;
        const newEndDate = pixelToDate(initialDragStart.startPos + snappedWidth);
        
        onDrag(item.id, item.start, newEndDate);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsDragActive(false);
      setDragType(null);
      // Lucas: Reset cursor and selection styles
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // Lucas: Handle name editing with Enter key or blur
  const handleNameSubmit = () => {
    if (editName.trim() !== item.name) {
      onNameChange(item.id, editName.trim());
    }
    onEndEdit();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleNameSubmit();
    } else if (e.key === 'Escape') {
      setEditName(item.name);
      onEndEdit();
    }
  };

  // Lucas: Format date for display
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Lucas: Calculate if item width is too small for full text
  const isNarrow = width < 120;

  return (
    <div
      ref={itemRef}
      className={`timeline-item ${isDragging ? 'dragging' : ''}`}
      style={{
        left: `${startPosition}px`,
        width: `${Math.max(width, 20)}px`,
      }}
    >
      {/* Lucas: Resize handle for start date */}
      <div
        className="resize-handle resize-start"
        onMouseDown={(e) => handleMouseDown(e, 'resize-start')}
        title="Drag to change start date"
      />

      {/* Lucas: Main item content area with improved double-click handling */}
      <div
        className="item-content"
        onMouseDown={(e) => handleMouseDown(e, 'move')}
        onDoubleClick={handleDoubleClick}
        title={`${item.name} (${formatDate(item.start)} - ${formatDate(item.end)})`}
      >
        {isEditing ? (
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onBlur={handleNameSubmit}
            onKeyDown={handleKeyPress}
            className="name-input"
            autoFocus
          />
        ) : (
          <div className="item-text">
            <div className="item-name" style={{ fontSize: isNarrow ? '10px' : '12px' }}>
              {isNarrow ? item.name.substring(0, 15) + (item.name.length > 15 ? '...' : '') : item.name}
            </div>
            {!isNarrow && (
              <div className="item-dates">
                {formatDate(item.start)} - {formatDate(item.end)}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Lucas: Resize handle for end date */}
      <div
        className="resize-handle resize-end"
        onMouseDown={(e) => handleMouseDown(e, 'resize-end')}
        title="Drag to change end date"
      />
    </div>
  );
}

export default TimelineItem;
