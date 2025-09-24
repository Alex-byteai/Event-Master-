import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';
import type { Event } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface EventCardProps {
  event: Event;
  isRecommended?: boolean;
}

export function EventCard({ event, isRecommended = false }: EventCardProps) {
  const eventDate = new Date(event.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl">
      <CardHeader className="p-0 relative">
        <Image
          src={event.imageUrl}
          alt={event.name}
          width={600}
          height={400}
          className="w-full h-48 object-cover"
          data-ai-hint={event.imageHint}
        />
        {(isRecommended || event.status !== 'active') && (
          <div className="absolute top-3 right-3 flex gap-2">
            {isRecommended && <Badge variant="default" className="bg-accent text-accent-foreground">Recommended</Badge>}
            {event.status === 'past' && <Badge variant="secondary">Past</Badge>}
            {event.status === 'cancelled' && <Badge variant="destructive">Cancelled</Badge>}
          </div>
        )}
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <CardTitle className="mb-2 text-xl font-headline">
          <Link href={`/events/${event.id}`} className="hover:text-primary transition-colors">
            {event.name}
          </Link>
        </CardTitle>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{eventDate} at {event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span>{event.attendees.length} attendees</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild variant="outline" className="w-full">
          <Link href={`/events/${event.id}`}>
            View Details <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
