import React, { useState } from 'react';
import { Calendar as ReactCalendar } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

interface CalendarProps {
  onChange: (date: Date) => void;
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ onChange, className }) => {
  const [value, setValue] = useState(new Date());

  return (
    <div className={className} aria-label="calendar">
      <ReactCalendar onChange={(date) => { setValue(date as Date); onChange(date as Date); }} value={value} />
    </div>
  );
};

export default Calendar;
