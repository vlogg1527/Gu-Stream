"use client";

import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

type TimeAgoProps = {
  dateString: string;
};

export function TimeAgo({ dateString }: TimeAgoProps) {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    if (dateString) {
      setTimeAgo(formatDistanceToNow(new Date(dateString), { addSuffix: true }));
    }
  }, [dateString]);

  if (!timeAgo) {
    return null; // Or a loading skeleton
  }

  return <span>{timeAgo}</span>;
}
