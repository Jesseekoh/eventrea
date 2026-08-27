import { EventCard } from "@/components/event-card";

const nearbyEvents = [
  {
    id: "n1",
    title: "Local Farmers Market",
    description: "Fresh produce and handmade goods from local vendors.",
    date: "Jun 18, 2024",
    location: "Downtown Plaza, 0.3 mi",
    image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&h=300&fit=crop",
    category: "food",
  },
  {
    id: "n2",
    title: "Community Yoga in the Park",
    description: "Free outdoor yoga session for all skill levels.",
    date: "Jun 19, 2024",
    location: "Riverside Park, 0.5 mi",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
    category: "health",
  },
  {
    id: "n3",
    title: "Open Mic Night",
    description: "Perform or watch local talent at this weekly open mic.",
    date: "Jun 20, 2024",
    location: "The Blue Note, 0.8 mi",
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=400&h=300&fit=crop",
    category: "music",
  },
  {
    id: "n4",
    title: "Street Art Walking Tour",
    description: "Guided tour through the city's vibrant mural district.",
    date: "Jun 21, 2024",
    location: "Arts District, 1.2 mi",
    image: "https://images.unsplash.com/photo-1536924940846-227afb31e5a5?w=400&h=300&fit=crop",
    category: "art",
  },
];

export function NearbyEvents() {
  return (
    <div className="w-full py-12">
      <div className="flex items-center gap-2 mb-6">
        <svg
          className="w-5 h-5 text-primary"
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
        <h2 className="text-2xl font-bold">Nearby Events</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {nearbyEvents.map((event) => (
          <EventCard key={event.id} {...event} />
        ))}
      </div>
    </div>
  );
}