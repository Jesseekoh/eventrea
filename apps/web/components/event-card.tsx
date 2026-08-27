import Link from 'next/link';
import { cn } from '@/lib/utils';

interface EventCardProps {
  id: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  location: string;
  image: string;
  category: string;
}

export function EventCard({
  id,
  title,
  slug,
  description,
  date,
  location,
  image,
  category,
}: EventCardProps) {
  return (
    <Link
      href={`/events/${slug}`}
      className="group relative overflow-hidden rounded-xl bg-card border border-white/10 hover:border-primary/50 transition-all duration-300 block"
    >
      <div className="aspect-[3/2] overflow-hidden">
        <img
          src={image || 'https://placehold.co/600x400/png?text=No+Image'}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
            {category}
          </span>
        </div>
        <h3 className="font-semibold text-lg line-clamp-1">{title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2">
          <span className="flex items-center gap-1">
            <svg
              className="w-4 h-4"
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
            {date}
          </span>
          <span className="flex items-center gap-1">
            <svg
              className="w-4 h-4"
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
            {location}
          </span>
        </div>
      </div>
    </Link>
  );
}
