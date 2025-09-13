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
      // Format to YYYY-MM-DDTHH:mm:ss.sssZ
      const date = new Date(dateString);
      setFormattedDate(format(date, "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"));
    }
  }, [dateString]);

  if (!formattedDate) {
    return null; // Or a loading skeleton
  }

  return <span>{formattedDate}</span>;
}
