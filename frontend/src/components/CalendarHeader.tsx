import React from 'react';

interface CalendarHeaderProps {
  currentMonth: Date;
  onMonthChange: (date: Date) => void;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentMonth,
  onMonthChange,
}) => {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const goToPreviousMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() - 1);
    onMonthChange(newDate);
  };

  const goToNextMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() + 1);
    onMonthChange(newDate);
  };

  return (
    <div className="calendar-header">
      <button
        className="nav-button prev"
        onClick={goToPreviousMonth}
        aria-label="Previous month"
      >
        ←
      </button>
      
      <h2 className="month-year">
        {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
      </h2>
      
      <button
        className="nav-button next"
        onClick={goToNextMonth}
        aria-label="Next month"
      >
        →
      </button>
    </div>
  );
};

export default CalendarHeader;