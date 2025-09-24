'use client';

import { notFound, useParams } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { CalendarIcon, Clock, Globe, Lock, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { mockEvents } from '@/lib/mock-data';
import { BackButton } from '@/components/back-button';

const editEventFormSchema = z.object({
  name: z.string().min(3, 'Event name must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  date: z.date({ required_error: 'A date for the event is required.' }),
  time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM).'),
  location: z.string().min(3, 'Location is required.'),
  category: z.string({ required_error: 'Please select an event category.' }),
  privacy: z.enum(['public', 'private'], { required_error: 'Please select a privacy setting.' }),
});

type EditEventFormValues = z.infer<typeof editEventFormSchema>;

export default function EditEventPage() {
  const params = useParams();
  const id = params.id as string;
  const event = mockEvents.find(e => e.id === id);
  const { toast } = useToast();
  
  const form = useForm<EditEventFormValues>({
    resolver: zodResolver(editEventFormSchema),
    defaultValues: {
      name: '',
      description: '',
      time: '',
      location: '',
      category: '',
      privacy: 'public',
    },
  });

  useEffect(() => {
    if (event) {
      form.reset({
        name: event.name,
        description: event.description,
        date: new Date(event.date),
        time: event.time,
        location: event.location,
        category: event.category,
        privacy: event.privacy,
      });
    }
  }, [event, form]);
  
  if (!event) {
    notFound();
  }

  function onSubmit(data: EditEventFormValues) {
    toast({
      title: 'Event Updated Successfully!',
      description: `Your event "${data.name}" has been updated.`,
    });
    console.log(data);
  }

  return (
    <div className="container mx-auto max-w-4xl">
      <div className="mb-4">
        <BackButton />
      </div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Edit Event</h1>
        <p className="text-muted-foreground">Update the details for your event below.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Event Details</CardTitle>
              <CardDescription>Update the basic information about your event.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Event Name</FormLabel>
                    <FormControl><Input placeholder="e.g., Summer Tech Conference" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Event Description</FormLabel>
                    <FormControl><Textarea placeholder="Tell us more about your event..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an event category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="music">Music</SelectItem>
                        <SelectItem value="business">Business</SelectItem>
                        <SelectItem value="art">Art</SelectItem>
                        <SelectItem value="sports">Sports</SelectItem>
                        <SelectItem value="community">Community</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          
          <Card>
             <CardHeader>
              <CardTitle>Date, Time, and Location</CardTitle>
              <CardDescription>When and where is your event taking place?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                    <FormItem className="flex flex-col">
                        <FormLabel>Event Date</FormLabel>
                        <Popover>
                        <PopoverTrigger asChild>
                            <FormControl>
                            <Button
                                variant={"outline"}
                                className={cn(
                                "pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                                )}
                            >
                                {field.value ? (
                                format(field.value, "PPP")
                                ) : (
                                <span>Pick a date</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                            </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                            initialFocus
                            />
                        </PopoverContent>
                        </Popover>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="time"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Event Time</FormLabel>
                        <div className="relative">
                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <FormControl><Input type="time" className="pl-10" {...field} /></FormControl>
                        </div>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                </div>
                 <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Location</FormLabel>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <FormControl><Input placeholder="e.g., 123 Main St, Anytown, USA" className="pl-10" {...field} /></FormControl>
                        </div>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <CardTitle>Privacy Settings</CardTitle>
                <CardDescription>Who can see and join your event?</CardDescription>
            </CardHeader>
            <CardContent>
                <FormField
                    control={form.control}
                    name="privacy"
                    render={({ field }) => (
                    <FormItem className="space-y-3">
                        <FormControl>
                        <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value}
                            className="flex flex-col space-y-1"
                        >
                            <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 hover:bg-accent/50 transition-colors">
                                <FormControl>
                                    <RadioGroupItem value="public" />
                                </FormControl>
                                <div className="space-y-1">
                                    <FormLabel className="font-normal flex items-center gap-2"><Globe/> Public</FormLabel>
                                    <FormDescription>Anyone can see and join this event.</FormDescription>
                                </div>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 hover:bg-accent/50 transition-colors">
                                <FormControl>
                                    <RadioGroupItem value="private" />
                                </FormControl>
                                <div className="space-y-1">
                                    <FormLabel className="font-normal flex items-center gap-2"><Lock/> Private</FormLabel>
                                    <FormDescription>Only people you invite can see and join this event.</FormDescription>
                                </div>
                            </FormItem>
                        </RadioGroup>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" size="lg">Save Changes</Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
