

'use client';

import Image from 'next/image';
import { notFound, useParams, useRouter } from 'next/navigation';
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Edit,
  Trash2,
  Globe,
  Lock,
} from 'lucide-react';
import { mockEvents, mockUsers } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InviteAttendeesModal } from '@/components/invite-attendees-modal';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { BackButton } from '@/components/back-button';

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const event = mockEvents.find(e => e.id === id);
  const currentUser = mockUsers[0];
  const { toast } = useToast();

  if (!event) {
    notFound();
  }

  const isOrganizer = event.organizer.id === currentUser.id;
  // By creating the date as UTC, we avoid timezone-related hydration errors.
  const eventDate = new Date(`${event.date}T00:00:00Z`).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

  const handleConfirmAttendance = () => {
    toast({
      title: 'Attendance Confirmed!',
      description: `You are now attending ${event.name}.`,
    });
  };

  const handleCancelEvent = () => {
    toast({
      title: 'Event Cancelled',
      description: `The event "${event.name}" has been cancelled.`,
      variant: 'destructive',
    });
  };
  
  const handleEditEvent = () => {
    router.push(`/events/${event.id}/edit`);
  };

  return (
    <div className="container mx-auto max-w-5xl">
      <div className="mb-4">
        <BackButton />
      </div>
      <div className="relative mb-8 h-64 w-full overflow-hidden rounded-lg md:h-96">
        <Image
          src={event.imageUrl}
          alt={event.name}
          fill
          className="object-cover"
          data-ai-hint={event.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6">
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl font-headline">
            {event.name}
          </h1>
          <Badge variant="secondary" className="mt-2 text-sm">
            {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>About this event</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{event.description}</p>
            </CardContent>
          </Card>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Attendees ({event.attendees.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                {event.attendees.map(attendee => (
                  <div key={attendee.id} className="flex flex-col items-center gap-2">
                    <Avatar>
                      <AvatarImage src={attendee.avatarUrl} alt={attendee.name} />
                      <AvatarFallback>{attendee.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground">{attendee.name}</span>
                  </div>
                ))}
                {event.attendees.length === 0 && (
                    <p className="text-sm text-muted-foreground">No attendees have confirmed yet.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start gap-4">
                <Calendar className="h-5 w-5 mt-1 text-primary" />
                <div>
                  <h3 className="font-semibold">Date</h3>
                  <p className="text-muted-foreground">{eventDate}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 mt-1 text-primary" />
                <div>
                  <h3 className="font-semibold">Time</h3>
                  <p className="text-muted-foreground">{event.time}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 mt-1 text-primary" />
                <div>
                  <h3 className="font-semibold">Location</h3>
                  <p className="text-muted-foreground">{event.location}</p>
                </div>
              </div>
               <div className="flex items-start gap-4">
                {event.privacy === 'public' ? <Globe className="h-5 w-5 mt-1 text-primary" /> : <Lock className="h-5 w-5 mt-1 text-primary" />}
                <div>
                  <h3 className="font-semibold">Privacy</h3>
                  <p className="text-muted-foreground">{event.privacy === 'public' ? 'Public Event' : 'Private Event'}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                <Avatar>
                    <AvatarImage src={event.organizer.avatarUrl} alt={event.organizer.name} />
                    <AvatarFallback>{event.organizer.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <h3 className="font-semibold">Organizer</h3>
                    <p className="text-sm text-muted-foreground">{event.organizer.name}</p>
                </div>
            </CardHeader>
          </Card>

          {isOrganizer ? (
            <div className="space-y-2">
              <h3 className="font-semibold px-1">Organizer Tools</h3>
              <InviteAttendeesModal />
              <Button variant="outline" className="w-full justify-start" onClick={handleEditEvent}>
                <Edit className="mr-2 h-4 w-4" /> Edit Event
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" className="w-full justify-start">
                    <Trash2 className="mr-2 h-4 w-4" /> Cancel Event
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently cancel your event
                      and notify all attendees.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Go Back</AlertDialogCancel>
                    <AlertDialogAction onClick={handleCancelEvent}>
                      Yes, Cancel Event
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          ) : (
             <Button className="w-full" size="lg" onClick={handleConfirmAttendance}>Confirm Attendance</Button>
          )}
        </div>
      </div>
    </div>
  );
}

