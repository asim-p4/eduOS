import React, { useState, useRef, useEffect } from 'react';
import { DayPicker } from 'react-day-picker';
import { Calendar as CalendarIcon } from 'lucide-react';
import 'react-day-picker/dist/style.css';

interface DatePickerProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  className?: string;
}

// Parses string like "16 / 08 / 2026" or "16/08/2026" or "2026-08-16" into Date
const parseDateString = (dateStr?: string): Date | undefined => {
  if (!dateStr) return undefined;
  const cleaned = dateStr.replace(/\s+/g, '');
  if (cleaned.includes('/')) {
    const parts = cleaned.split('/');
    if (parts.length === 3) {
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const year = parseInt(parts[2], 10);
      const d = new Date(year, month, day);
      if (!isNaN(d.getTime())) return d;
    }
  }
  const timestamp = Date.parse(dateStr);
  return isNaN(timestamp) ? undefined : new Date(timestamp);
};

// Formats Date object into "DD / MM / YYYY"
const formatDateToString = (date?: Date): string => {
  if (!date) return '';
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day} / ${month} / ${year}`;
};

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  placeholder = 'DD / MM / YYYY',
  disabled = false,
  error = false,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedDate = parseDateString(value);

  // Close popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelectDate = (date?: Date) => {
    if (date) {
      onChange(formatDateToString(date));
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between px-3.5 py-2 text-sm bg-card border rounded-xl text-left transition-colors outline-none focus:outline-none cursor-pointer ${
          error
            ? 'border-red-500 focus:border-red-500 bg-red-50/10'
            : isOpen
            ? 'border-brand ring-1 ring-brand/20'
            : 'border-divider hover:border-brand/60'
        } ${disabled ? 'opacity-50 cursor-not-allowed bg-app/50' : ''}`}
      >
        <span className={value ? 'text-content-body font-medium' : 'text-content-subtle'}>
          {value || placeholder}
        </span>
        <CalendarIcon className="w-4 h-4 text-content-subtle shrink-0" />
      </button>

      {/* Floating Popover Calendar */}
      {isOpen && (
        <div className="absolute left-0 top-full mt-1.5 z-50 bg-card border border-divider rounded-2xl p-3 shadow-xl">
          <DayPicker
            mode="single"
            selected={selectedDate}
            onSelect={handleSelectDate}
            className="m-0 text-sm font-sans"
            classNames={{
              selected: 'bg-brand text-white font-bold rounded-xl hover:bg-brand-hover',
              today: 'font-normal text-inherit',
              chevron: 'fill-content-main w-4 h-4',
            }}
          />
        </div>
      )}
    </div>
  );
};
