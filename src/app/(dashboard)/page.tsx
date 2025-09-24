import { recommendEvents, RecommendEventsInput } from '@/ai/flows/ai-event-recommendation';
import { EventCard } from '@/components/event-card';
import { mockEvents, mockUsers } from '@/lib/mock-data';
import type { Event } from '@/lib/types';

export default async function DashboardPage() {
  const publicEvents = mockEvents.filter(e => e.privacy === 'public');
  const currentUser = mockUsers[0]; // Mock current user

  const aiInput: RecommendEventsInput = {
    userProfile: {
      interests: ['technology', 'music'],
      location: 'San Francisco, CA',
      age: 30,
    },
    // Map mock events to the format expected by the AI flow
    events: publicEvents.map(e => ({
      name: e.name,
      description: e.description,
      category: e.category,
      location: e.location,
      date: e.date,
    })),
  };

  const recommendations = await recommendEvents(aiInput);
  
  // Create a set of recommended event names for quick lookup
  const recommendedEventNames = new Set(
    recommendations.map(rec => {
        // Find the original event name from the input based on the index in the recommendation
        const eventIndex = parseInt(rec.eventId.replace('event', '')) - 1;
        return aiInput.events[eventIndex]?.name;
    }).filter(Boolean)
  );
  
  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Public Events
        </h1>
        <p className="text-muted-foreground">
          Discover events happening around you.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {publicEvents.map((event: Event) => (
          <EventCard
            key={event.id}
            event={event}
            isRecommended={recommendedEventNames.has(event.name)}
          />
        ))}
      </div>
    </div>
  );
}
