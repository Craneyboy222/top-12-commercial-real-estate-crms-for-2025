import React from 'react';
import { TimePicker } from 'antd';
import 'antd/dist/antd.css';

interface TimePickerProps {
  value: moment.Moment;
  onChange: (time: moment.Moment) => void;
  className?: string;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange, className }) => {
  return (
    <div className={className} aria-label="time picker">
      <TimePicker value={value} onChange={onChange} />
    </div>
  );
};

export default CustomTimePicker;
