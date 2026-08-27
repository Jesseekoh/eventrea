import { EventCard } from '@/components/event-card';
import { CategoryFilter } from '@/components/category-filter';
import { TrendingCitiesCarousel } from '@/components/trending-cities-carousel';
import { SearchBar } from '@/components/search-bar';
import { NearbyEvents } from '@/components/nearby-events';
import EventsList from '@/components/events-list';

const resp = await fetch(`${process.env.BACKEND_URL}/events`);
const data = await resp.json();

const events = data.data;

export default async function DiscoverPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Discover Events</h1>
        <p className="text-muted-foreground">
          Find amazing events happening around you
        </p>
      </div>

      <SearchBar />

      <CategoryFilter />
      <EventsList events={events} />

      {/* <NearbyEvents /> */}

      <TrendingCitiesCarousel />
    </div>
  );
}
