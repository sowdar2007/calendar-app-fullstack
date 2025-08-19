import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CalendarEvent } from '../types';

interface EventCardProps {
  event: CalendarEvent;
  onClick?: (event: CalendarEvent) => void;
  isDragging?: boolean;
}

const EventCard: React.FC<EventCardProps> = ({
  event,
  onClick,
  isDragging = false,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging: isBeingDragged,
  } = useDraggable({
    id: event.id.toString(),
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    opacity: isBeingDragged ? 0.5 : 1,
  } : undefined;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onClick && !isBeingDragged) {
      onClick(event);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`event-card ${isDragging ? 'dragging' : ''}`}
      onClick={handleClick}
    >
      <div className="event-title">{event.title}</div>
      {event.time && (
        <div className="event-time">{event.time}</div>
      )}
    </div>
  );
};

export default EventCard;