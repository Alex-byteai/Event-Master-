'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { UserPlus, Search } from 'lucide-react';
import { mockUsers } from '@/lib/mock-data';
import { ScrollArea } from './ui/scroll-area';
import { Checkbox } from './ui/checkbox';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useToast } from '@/hooks/use-toast';

export function InviteAttendeesModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  const handleSelectUser = (userId: string) => {
    setSelectedUsers(prev => {
      const newSelection = new Set(prev);
      if (newSelection.has(userId)) {
        newSelection.delete(userId);
      } else {
        newSelection.add(userId);
      }
      return newSelection;
    });
  };

  const filteredUsers = useMemo(() => mockUsers.filter(user =>
    (user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())) &&
    user.id !== 'user-1' // Exclude current user from being invited
  ), [searchQuery]);

  const sendInvites = () => {
    if (selectedUsers.size === 0) {
        toast({
            title: "No users selected",
            description: "Please select at least one user to invite.",
            variant: "destructive"
        });
        return;
    }
    // In a real app, you would dispatch an action here.
    console.log('Inviting users:', Array.from(selectedUsers));
    toast({
        title: "Invitations Sent!",
        description: `Successfully sent invites to ${selectedUsers.size} user(s).`
    });
    setSelectedUsers(new Set());
    setSearchQuery('');
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full justify-start">
          <UserPlus className="mr-2 h-4 w-4" /> Invite Attendees
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Invite Attendees</DialogTitle>
          <DialogDescription>
            Search for users by name or email and select them to send an invitation.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 pt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <ScrollArea className="h-72 w-full rounded-md border">
            <div className="p-4 space-y-4">
              {filteredUsers.length > 0 ? (
                filteredUsers.map(user => (
                  <div key={user.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={user.avatarUrl} alt={user.name} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                    </div>
                    <Checkbox
                      checked={selectedUsers.has(user.id)}
                      onCheckedChange={() => handleSelectUser(user.id)}
                      id={`user-${user.id}`}
                      aria-label={`Select ${user.name}`}
                    />
                  </div>
                ))
              ) : (
                <p className="text-center text-sm text-muted-foreground py-10">
                  No users found matching your search.
                </p>
              )}
            </div>
          </ScrollArea>
        </div>
        <DialogFooter>
            <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
            </DialogClose>
          <Button onClick={sendInvites} disabled={selectedUsers.size === 0}>
            Send {selectedUsers.size > 0 ? `(${selectedUsers.size})` : ''} Invitation(s)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
