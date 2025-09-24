import { CalendarCheck } from 'lucide-react';
import Link from 'next/link';
import { EventCard } from '@/components/event-card';
import { EmptyState } from '@/components/empty-state';
import { Button } from '@/components/ui/button';
import { mockEvents, mockUsers } from '@/lib/mock-data';

export default function AttendingEventsPage() {
  const userId = mockUsers[0].id;
  const attendingEvents = mockEvents.filter(event => 
    event.attendees.some(attendee => attendee.id === userId) && event.status === 'active'
  );

  if (attendingEvents.length === 0) {
    return (
      <div className="flex h-[calc(100vh-10rem)] w-full items-center justify-center">
        <EmptyState
          icon={CalendarCheck}
          title="No upcoming events"
          description="You haven't confirmed your attendance to any events yet."
          action={
            <Button asChild variant="outline">
              <Link href="/">Explore Events</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Events You're Attending</h1>
        <p className="text-muted-foreground">Here are the upcoming events on your calendar.</p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {attendingEvents.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
