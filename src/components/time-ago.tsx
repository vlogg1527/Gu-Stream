"use client";

import { useState, useEffect } from 'react';
import { format } from 'date-fns';

type TimeAgoProps = {
  dateString: string;
};

export function TimeAgo({ dateString }: TimeAgoProps) {
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    if (dateString) {
      try {
        const date = new Date(dateString);
        // Check if the date is valid before formatting
        if (!isNaN(date.getTime())) {
          setFormattedDate(format(date, "yyyy-MM-dd HH:mm:ss"));
        } else {
          setFormattedDate('Invalid Date');
        }
      } catch (error) {
        console.error("Error formatting date:", error);
        setFormattedDate('Invalid Date');
      }
    }
  }, [dateString]);

  if (!formattedDate) {
    return null; // Or a loading skeleton
  }

  return <span>{formattedDate}</span>;
}
