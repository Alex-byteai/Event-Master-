import { Ticket, PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { EventCard } from '@/components/event-card';
import { EmptyState } from '@/components/empty-state';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockEvents, mockUsers } from '@/lib/mock-data';

export default function ManagedEventsPage() {
  const userId = mockUsers[0].id;
  const userManagedEvents = mockEvents.filter(event => event.organizer.id === userId);
  const activeEvents = userManagedEvents.filter(event => event.status === 'active');
  const pastEvents = userManagedEvents.filter(event => event.status === 'past');

  if (userManagedEvents.length === 0) {
    return (
      <div className="flex h-[calc(100vh-10rem)] w-full items-center justify-center">
        <EmptyState
          icon={Ticket}
          title="No events managed"
          description="You haven't created any events yet. Get started by creating your first one."
          action={
            <Button asChild>
              <Link href="/events/create">
                <PlusCircle className="mr-2 h-4 w-4" />
                Create Event
              </Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">My Managed Events</h1>
          <p className="text-muted-foreground">
            Oversee and manage all the events you've created.
          </p>
        </div>
        <Button asChild>
            <Link href="/events/create">
                <PlusCircle className="mr-2 h-4 w-4" />
                Create New Event
            </Link>
        </Button>
      </div>
      
      <Tabs defaultValue="active">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
        </TabsList>
        <TabsContent value="active" className="mt-6">
          {activeEvents.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {activeEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-muted-foreground">No active events found.</p>
          )}
        </TabsContent>
        <TabsContent value="past" className="mt-6">
          {pastEvents.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {pastEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-muted-foreground">No past events found.</p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
