// src/ai/flows/ai-event-recommendation.ts
'use server';

/**
 * @fileOverview AI-powered event recommendation flow.
 *
 * - recommendEvents - A function that recommends events to a user based on their profile and preferences.
 * - RecommendEventsInput - The input type for the recommendEvents function.
 * - RecommendEventsOutput - The return type for the recommendEvents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UserProfileSchema = z.object({
  interests: z
    .array(z.string())
    .describe('A list of the user interests, such as sports, music, or technology.'),
  location: z.string().describe('The user\s current location.'),
  age: z.number().describe('The user\s age.'),
});

const EventSchema = z.object({
  name: z.string().describe('The name of the event.'),
  description: z.string().describe('A brief description of the event.'),
  category: z.string().describe('The category of the event (e.g., music, sports, technology).'),
  location: z.string().describe('The location of the event.'),
  date: z.string().describe('The date of the event (YYYY-MM-DD).'),
});

const RecommendEventsInputSchema = z.object({
  userProfile: UserProfileSchema.describe('The profile of the user.'),
  events: z.array(EventSchema).describe('A list of events to consider.'),
});
export type RecommendEventsInput = z.infer<typeof RecommendEventsInputSchema>;

const RecommendationSchema = z.object({
  eventId: z.string().describe('The ID of the recommended event.'),
  relevanceScore: z
    .number()
    .describe('A score indicating the relevance of the event to the user (0-1).'),
  reason: z.string().describe('The reason why the event is recommended to the user.'),
});

const RecommendEventsOutputSchema = z.array(RecommendationSchema);
export type RecommendEventsOutput = z.infer<typeof RecommendEventsOutputSchema>;

export async function recommendEvents(input: RecommendEventsInput): Promise<RecommendEventsOutput> {
  return recommendEventsFlow(input);
}

const assessEventRelevance = ai.defineTool(
  {
    name: 'assessEventRelevance',
    description: 'Assess the relevance of an event to a user based on their profile.',
    inputSchema: z.object({
      userProfile: UserProfileSchema,
      event: EventSchema,
    }),
    outputSchema: z.object({
      relevanceScore: z
        .number()
        .describe('A score indicating the relevance of the event to the user (0-1).'),
      reason: z.string().describe('The reason why the event is relevant to the user.'),
    }),
  },
  async input => {
    // Dummy implementation for the tool, replace with actual logic
    const {
      userProfile: {interests, location, age},
      event: {category, date, description, location: eventLocation, name},
    } = input;
    let relevanceScore = 0;
    let reason = '';

    if (interests.includes(category)) {
      relevanceScore += 0.5;
      reason += `The event category matches the user\'s interests. `;
    }

    if (location === eventLocation) {
      relevanceScore += 0.3;
      reason += `The event is in the user\'s location. `;
    }

    if (age > 18 && category === 'Adult') {
      relevanceScore += 0.2;
      reason += 'The event is for adults and the user is an adult.';
    }

    relevanceScore = Math.min(relevanceScore, 1);
    return {
      relevanceScore,
      reason,
    };
  }
);

const recommendEventsPrompt = ai.definePrompt({
  name: 'recommendEventsPrompt',
  tools: [assessEventRelevance],
  input: {schema: RecommendEventsInputSchema},
  output: {schema: RecommendEventsOutputSchema},
  prompt: `Given the user profile and a list of events, recommend the most relevant events to the user.

  User Profile:
  {{json userProfile}}

  Events:
  {{#each events}}
  {{@index}}. {{json this}}
  {{/each}}

  For each event, use the 'assessEventRelevance' tool to determine its relevance to the user.

  Return a list of recommendations, including the event ID, relevance score, and the reason for the recommendation.
  Ensure that the relevance score is between 0 and 1.
  [
    {
      "eventId": "event1",
      "relevanceScore": 0.8,
      "reason": "The event matches the user\'s interests and is in their location."
    }
  ]
  `,
});

const recommendEventsFlow = ai.defineFlow(
  {
    name: 'recommendEventsFlow',
    inputSchema: RecommendEventsInputSchema,
    outputSchema: RecommendEventsOutputSchema,
  },
  async input => {
    const {events, userProfile} = input;
    const recommendations: RecommendationSchema[] = [];

    for (let i = 0; i < events.length; i++) {
      const event = events[i];
      const eventId = `event${i + 1}`;
      const {relevanceScore, reason} = await assessEventRelevance({
        userProfile,
        event,
      });

      if (relevanceScore > 0) {
        recommendations.push({
          eventId,
          relevanceScore,
          reason,
        });
      }
    }

    return recommendations;
  }
);

