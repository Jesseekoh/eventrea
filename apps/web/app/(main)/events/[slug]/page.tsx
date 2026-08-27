import Link from 'next/link';
import { ButtonColorful } from '@/components/ui/button-colorful';

const mockEvent = {
  id: '1',
  title: 'Summer Music Festival 2024',
  description:
    "Join us for an unforgettable night of live music featuring top artists from around the world. Experience three stages of non-stop performances, from indie rock to electronic beats. Enjoy delicious food from local vendors, art installations, and a vibrant atmosphere that will keep you dancing all night long. This year's lineup includes internationally acclaimed DJs, emerging indie bands, and surprise guest performances you won't want to miss.",
  date: 'Jul 15, 2024',
  time: '6:00 PM - 2:00 AM',
  location: 'Central Park, New York, NY',
  image:
    'https://images.unsplash.com/photo-1459749411177-287ce3276916?w=1200&h=500&fit=crop',
  category: 'music',
  price: 49.99,
  organizer: 'NYC Events Co.',
  attendees: 2340,
  lat: 40.7829,
  lng: -73.9654,
};

const recommendedEvents = [
  {
    id: '2',
    title: 'Tech Innovation Summit',
    description:
      'Explore the latest trends in AI, blockchain, and cloud computing with industry leaders.',
    date: 'Aug 3, 2024',
    location: 'Moscone Center, SF',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop',
    category: 'tech',
  },
  {
    id: '3',
    title: 'Modern Art Exhibition',
    description:
      'Discover contemporary artworks from emerging artists across the globe.',
    date: 'Jun 20, 2024',
    location: 'MoMA, New York',
    image:
      'https://images.unsplash.com/photo-1536924940846-227afb31e5a5?w=400&h=300&fit=crop',
    category: 'art',
  },
  {
    id: '5',
    title: 'Food & Wine Festival',
    description:
      'Taste exquisite dishes and wines from renowned chefs and vineyards.',
    date: 'Oct 5, 2024',
    location: 'Napa Valley, CA',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
    category: 'food',
  },
  {
    id: '9',
    title: 'Jazz Night Live',
    description: 'An evening of smooth jazz with legendary performers.',
    date: 'Jul 8, 2024',
    location: 'New Orleans, LA',
    image:
      'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=400&h=300&fit=crop',
    category: 'music',
  },
];

function EventMap({
  lat,
  lng,
  location,
}: {
  lat: number;
  lng: number;
  location: string;
}) {
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Location</h2>
      <div className="rounded-xl overflow-hidden border border-white/10 aspect-[2/1] bg-muted relative">
        <iframe
          src={`https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01}%2C${lat - 0.006}%2C${lng + 0.01}%2C${lat + 0.006}&layer=mapnik&marker=${lat}%2C${lng}`}
          className="w-full h-full border-0"
          loading="lazy"
          title="Event location map"
        />
      </div>
      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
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
      </div>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
      >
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
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
        Open in Google Maps
      </a>
    </div>
  );
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // const event = mockEvent;
  const response = await fetch(
    `${process.env.BACKEND_URL}/events/slug/${slug}`,
  );
  const event = await response.json();

  // console.log(event);

  return (
    <div>
      <div className="relative w-full h-64 sm:h-80 lg:h-96 overflow-hidden">
        <img
          src={event.image || 'https://placehold.co/600x400/png?text=No+Image'}
          alt={event.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      <div className="container mx-auto px-4 -mt-24 relative z-10">
        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          <div className="space-y-6">
            <div>
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary capitalize">
                {event?.category || 'General'}
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold mt-3">
                {event.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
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
                {event?.startDate || 'Date not specified'}
              </span>
              <span className="flex items-center gap-1.5">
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
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {event?.time || 'Time not specified'}
              </span>
              <span className="flex items-center gap-1.5">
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
                {event?.location || 'Unknown Location'}
              </span>
              <span className="flex items-center gap-1.5">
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
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                {event?.attendees?.toLocaleString() || 'N/A'} attending
              </span>
            </div>

            <div className="border-t border-white/10 pt-6">
              <h2 className="text-xl font-semibold mb-3">About this Event</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {event?.description || 'No description available.'}
              </p>
            </div>

            <div className="border-t border-white/10 pt-6">
              <EventMap
                lat={event?.lat || 6.3}
                lng={event?.lng || 3.3}
                location={event?.location || 'Unknown Location'}
              />
            </div>
          </div>

          <div className="hidden lg:block lg:sticky lg:top-24 h-fit">
            <div className="rounded-xl border border-white/10 bg-card p-6 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-bold">
                  ${event?.price || 'N/A'}
                </span>
                <span className="text-sm text-muted-foreground">
                  per ticket
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Organized by{' '}
                <span className="text-foreground font-medium">
                  {event?.organizer.firstName + ' ' + event?.organizer.lastName}
                </span>
              </p>
              <ButtonColorful label="Get your ticket now" className="w-full">
                Get Tickets
              </ButtonColorful>
              <p className="text-xs text-center text-muted-foreground">
                Limited spots available
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 pb-28 lg:pb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Recommended Events</h2>
            <Link
              href="/discover"
              className="text-sm text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {recommendedEvents.map((rec) => (
              <Link
                key={rec.id}
                href={`/events/${rec.id}`}
                className="group grid grid-cols-[5rem_1fr] gap-3 items-center rounded-lg bg-card border border-white/10 hover:border-primary/50 transition-all duration-300 p-3"
              >
                <div className="aspect-square overflow-hidden rounded-md flex-shrink-0">
                  <img
                    src={rec.image}
                    alt={rec.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex flex-col justify-center">
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary capitalize w-fit mb-1">
                    {rec.category}
                  </span>
                  <h3 className="font-semibold text-sm line-clamp-1 truncate">
                    {rec.title}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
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
                    <span>{rec.date}</span>
                    <span className="mx-1">·</span>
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
                    <span className="truncate">{rec.location}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 inset-x-0 z-[999] lg:hidden bg-background/90 backdrop-blur-md border-t border-white/10">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div>
            <span className="text-2xl font-bold">${event?.price || 'N/A'}</span>
            <span className="text-sm text-muted-foreground ml-1">
              per ticket
            </span>
          </div>
          <ButtonColorful label="Reserve your spot" className="flex-1 max-w-xs">
            Reserve a Spot
          </ButtonColorful>
        </div>
      </div>
    </div>
  );
}
