'use client';

import { Mail, Check, X, Hourglass } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/empty-state';
import { mockInvitations } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import type { Invitation } from '@/lib/types';

const statusConfig = {
  pending: {
    icon: Hourglass,
    color: 'bg-yellow-500',
    text: 'Pending',
  },
  confirmed: {
    icon: Check,
    color: 'bg-green-500',
    text: 'Confirmed',
  },
  rejected: {
    icon: X,
    color: 'bg-red-500',
    text: 'Rejected',
  },
};

export default function InvitationsPage() {
  const { toast } = useToast();

  if (mockInvitations.length === 0) {
    return (
        <div className="flex h-[calc(100vh-10rem)] w-full items-center justify-center">
            <EmptyState
                icon={Mail}
                title="No invitations"
                description="Your invitation inbox is empty."
            />
        </div>
    );
  }

  const handleInvitation = (invitation: Invitation, status: 'confirmed' | 'rejected') => {
    // In a real app, you would update the state here
    toast({
        title: `Invitation ${status}`,
        description: `You have ${status} the invitation to ${invitation.event.name}.`,
    });
  }

  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Event Invitations</h1>
        <p className="text-muted-foreground">You have been invited to the following events.</p>
      </div>

      <div className="space-y-4">
        {mockInvitations.map(invitation => {
            const SvgIcon = statusConfig[invitation.status].icon;
            return (
          <Card key={invitation.id} className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{invitation.event.name}</CardTitle>
                <Badge variant={invitation.status === 'pending' ? 'default' : 'secondary'}>
                  <SvgIcon className="mr-2 h-4 w-4" />
                  {statusConfig[invitation.status].text}
                </Badge>
              </div>
              <CardDescription>
                Invited by {invitation.event.organizer.name} for {new Date(invitation.event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{invitation.event.description}</p>
            </CardContent>
            {invitation.status === 'pending' && (
              <CardFooter className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => handleInvitation(invitation, 'rejected')}>
                  <X className="mr-2 h-4 w-4" /> Reject
                </Button>
                <Button onClick={() => handleInvitation(invitation, 'confirmed')}>
                  <Check className="mr-2 h-4 w-4" /> Accept
                </Button>
              </CardFooter>
            )}
          </Card>
        )})}
      </div>
    </div>
  );
}
