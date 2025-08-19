import React, { useState, useEffect } from 'react';
import Calendar from './components/Calendar';
import EventModal from './components/EventModal';
import { CalendarEvent, EventFormData } from './types';
import { eventAPI } from './api';
import './App.css';

function App() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const data = await eventAPI.getAllEvents();
      setEvents(data);
    } catch (error) {
      console.error('Failed to load events:', error);
    }
  };

  const handleDateClick = (date: string) => {
    setSelectedDate(date);
    setEditingEvent(null);
    setIsModalOpen(true);
  };

  const handleEventClick = (event: CalendarEvent) => {
    setEditingEvent(event);
    setSelectedDate(event.date);
    setIsModalOpen(true);
  };

  const handleEventSubmit = async (formData: EventFormData) => {
    try {
      if (editingEvent) {
        const updatedEvent = await eventAPI.updateEvent(editingEvent.id, formData);
        setEvents(events.map(e => e.id === editingEvent.id ? updatedEvent : e));
      } else {
        const newEvent = await eventAPI.createEvent(formData);
        setEvents([...events, newEvent]);
      }
      setIsModalOpen(false);
      setEditingEvent(null);
    } catch (error) {
      console.error('Failed to save event:', error);
    }
  };

  const handleEventDelete = async (eventId: number) => {
    try {
      await eventAPI.deleteEvent(eventId);
      setEvents(events.filter(e => e.id !== eventId));
      setIsModalOpen(false);
      setEditingEvent(null);
    } catch (error) {
      console.error('Failed to delete event:', error);
    }
  };

  const handleEventDrop = async (eventId: number, newDate: string) => {
    try {
      const updatedEvent = await eventAPI.updateEvent(eventId, { date: newDate });
      setEvents(events.map(e => e.id === eventId ? updatedEvent : e));
    } catch (error) {
      console.error('Failed to move event:', error);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🗓️ Calendar App</h1>
      </header>
      
      <main className="app-main">
        <Calendar
          events={events}
          currentMonth={currentMonth}
          onDateClick={handleDateClick}
          onEventClick={handleEventClick}
          onEventDrop={handleEventDrop}
          onMonthChange={setCurrentMonth}
        />
      </main>

      {isModalOpen && (
        <EventModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleEventSubmit}
          onDelete={editingEvent ? () => handleEventDelete(editingEvent.id) : undefined}
          initialData={editingEvent || { title: '', date: selectedDate, time: '', description: '' }}
        />
      )}
    </div>
  );
}

export default App;