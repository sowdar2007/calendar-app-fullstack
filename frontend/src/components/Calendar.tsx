import React from 'react';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent } from '@dnd-kit/core';
import { CalendarEvent } from '../types';
import CalendarGrid from './CalendarGrid';
import CalendarHeader from './CalendarHeader';
import EventCard from './EventCard';
import { useState } from 'react';

interface CalendarProps {
  events: CalendarEvent[];
  currentMonth: Date;
  onDateClick: (date: string) => void;
  onEventClick: (event: CalendarEvent) => void;
  onEventDrop: (eventId: number, newDate: string) => void;
  onMonthChange: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({
  events,
  currentMonth,
  onDateClick,
  onEventClick,
  onEventDrop,
  onMonthChange,
}) => {
  const [activeEvent, setActiveEvent] = useState<CalendarEvent | null>(null);

  const handleDragStart = (event: DragStartEvent) => {
    const draggedEvent = events.find(e => e.id.toString() === event.active.id);
    setActiveEvent(draggedEvent || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveEvent(null);
    
    if (!over || !active) return;
    
    const eventId = Number(active.id);
    const newDate = over.id as string;
    
    if (newDate && eventId) {
      onEventDrop(eventId, newDate);
    }
  };

  return (
    <div className="calendar">
      <CalendarHeader
        currentMonth={currentMonth}
        onMonthChange={onMonthChange}
      />
      
      <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <CalendarGrid
          events={events}
          currentMonth={currentMonth}
          onDateClick={onDateClick}
          onEventClick={onEventClick}
        />
        
        <DragOverlay>
          {activeEvent ? (
            <EventCard event={activeEvent} isDragging />
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
};

export default Calendar;