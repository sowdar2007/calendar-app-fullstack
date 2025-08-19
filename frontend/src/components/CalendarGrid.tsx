import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { CalendarEvent } from '../types';
import EventCard from './EventCard';

interface CalendarGridProps {
  events: CalendarEvent[];
  currentMonth: Date;
  onDateClick: (date: string) => void;
  onEventClick: (event: CalendarEvent) => void;
}

const CalendarGrid: React.FC<CalendarGridProps> = ({
  events,
  currentMonth,
  onDateClick,
  onEventClick,
}) => {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const formatDate = (day: number) => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    return new Date(year, month, day).toISOString().split('T')[0];
  };

  const getEventsForDate = (dateStr: string) => {
    return events.filter(event => event.date === dateStr);
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <div className="calendar-grid">
      <div className="weekdays">
        {daysOfWeek.map(day => (
          <div key={day} className="weekday">
            {day}
          </div>
        ))}
      </div>
      
      <div className="days-grid">
        {days.map((day, index) => {
          if (day === null) {
            return <div key={index} className="day empty" />;
          }
          
          const dateStr = formatDate(day);
          const dayEvents = getEventsForDate(dateStr);
          
          return (
            <DayCell
              key={dateStr}
              date={dateStr}
              day={day}
              events={dayEvents}
              onDateClick={onDateClick}
              onEventClick={onEventClick}
            />
          );
        })}
      </div>
    </div>
  );
};

interface DayCellProps {
  date: string;
  day: number;
  events: CalendarEvent[];
  onDateClick: (date: string) => void;
  onEventClick: (event: CalendarEvent) => void;
}

const DayCell: React.FC<DayCellProps> = ({
  date,
  day,
  events,
  onDateClick,
  onEventClick,
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id: date,
  });

  const isToday = date === new Date().toISOString().split('T')[0];

  return (
    <div
      ref={setNodeRef}
      className={`day ${isToday ? 'today' : ''} ${isOver ? 'drag-over' : ''}`}
      onClick={() => onDateClick(date)}
    >
      <div className="day-number">{day}</div>
      <div className="events">
        {events.map(event => (
          <EventCard
            key={event.id}
            event={event}
            onClick={onEventClick}
          />
        ))}
      </div>
    </div>
  );
};

export default CalendarGrid;