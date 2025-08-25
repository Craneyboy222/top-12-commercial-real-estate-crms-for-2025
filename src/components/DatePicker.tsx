import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface DatePickerProps {
  selected: Date;
  onChange: (date: Date) => void;
  className?: string;
}

const CustomDatePicker: React.FC<DatePickerProps> = ({ selected, onChange, className }) => {
  return (
    <div className={className} aria-label="date picker">
      <DatePicker selected={selected} onChange={onChange} />
    </div>
  );
};

export default CustomDatePicker;
