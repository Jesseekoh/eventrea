'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface UpcomingEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  image: string;
  category: string;
  daysUntil: number;
}

const mockUpcomingEvents: UpcomingEvent[] = [
  {
    id: '1',
    title: 'Summer Music Festival 2024',
    date: 'Jul 15, 2024',
    time: '6:00 PM',
    location: 'Central Park, NY',
    image:
      'https://images.unsplash.com/photo-1459749411177-287ce3276916?w=400&h=300&fit=crop',
    category: 'music',
    daysUntil: 3,
  },
  {
    id: '2',
    title: 'Tech Innovation Summit',
    date: 'Jul 18, 2024',
    time: '9:00 AM',
    location: 'Moscone Center, SF',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop',
    category: 'tech',
    daysUntil: 6,
  },
  {
    id: '3',
    title: 'Community Yoga in the Park',
    date: 'Jul 20, 2024',
    time: '7:00 AM',
    location: 'Riverside Park',
    image:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
    category: 'health',
    daysUntil: 8,
  },
];

function UpcomingEventCard({ event }: { event: UpcomingEvent }) {
  return (
    <Link
      href={`/events/${event.id}`}
      className="group grid grid-cols-[3rem_1fr] gap-3 items-center rounded-lg bg-card border border-white/10 hover:border-primary/50 transition-all duration-300 p-3"
    >
      <div className="aspect-square overflow-hidden rounded-md flex-shrink-0">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="min-w-0 flex flex-col justify-center">
        <h3 className="font-semibold text-sm line-clamp-1 truncate">
          {event.title}
        </h3>
        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
          <svg
            className="w-3 h-3 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span>{event.date}</span>
          <span className="mx-1">·</span>
          <span>{event.time}</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
          <svg
            className="w-3 h-3 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 0111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span className="truncate">{event.location}</span>
        </div>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const [hasUpcomingEvents, setHasUpcomingEvents] = useState(true);

  if (!hasUpcomingEvents) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
          <svg
            className="w-8 h-8 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-2">No Upcoming Events</h2>
          <p className="text-muted-foreground max-w-md">
            You haven't signed up for any events yet. Discover amazing events
            happening near you!
          </p>
        </div>
        <Link href="/discover">
          <Button>Discover Events</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Your Upcoming Events</h1>
        <p className="text-muted-foreground">Events you're attending soon</p>
      </div>

      <div className="space-y-4">
        {mockUpcomingEvents.map((event) => (
          <UpcomingEventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
