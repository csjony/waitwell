import { z } from "zod";

export const TicketStatus = z.enum(["waiting", "notified", "serving", "done", "no_show", "left"]);
export type TicketStatus = z.infer<typeof TicketStatus>;

/** Still in the line (counts for positions and wait times). */
export const ACTIVE: readonly TicketStatus[] = ["waiting", "notified"];
export const OPEN: readonly TicketStatus[] = ["waiting", "notified", "serving"];

export interface Service {
  id: string;
  name: string;
  minutes: number;
}

export interface Location {
  id: string;
  slug: string;
  name: string;
  timezone: string;
  services: Service[];
  staffOnDuty: number;
  open: boolean;
  /** How long a notified customer has to arrive before staff may mark a no-show. */
  arriveWithinMin: number;
}

export interface Ticket {
  id: string;
  locationId: string;
  /** Short code shown to the customer and called out by staff, e.g. "A12". */
  code: string;
  name: string;
  partySize: number;
  serviceId: string;
  /**
   * Kept only while the ticket is open, for the "you're next" text, and wiped when it closes.
   * No API returns it: staff see the last two digits. Sending is simulated through the outbox.
   */
  phone: string | null;
  smsConsent: boolean;
  status: TicketStatus;
  joinedAt: number;
  notifiedAt: number | null;
  startedAt: number | null;
  finishedAt: number | null;
  /** Ordering key: joinedAt, pushed back when the customer says they're running late. */
  queueKey: number;
  lateCount: number;
  /** SHA-256 of the customer's secret link token. */
  secretHash: string;
  /** SHA-256 of the key the customer's device made for this join. */
  idempotencyKey: string;
  version: number;
}

export interface OutboxMessage {
  id: string;
  ticketId: string;
  channel: "sms";
  to: string;
  body: string;
  createdAt: number;
}

export interface ServiceStat {
  locationId: string;
  serviceId: string;
  /** Exponentially weighted moving average of real service times, in minutes. */
  avgMinutes: number;
  samples: number;
}

export const JoinInput = z.object({
  slug: z.string().min(1).max(60),
  name: z.string().trim().min(1, "Enter a name").max(40),
  partySize: z.number().int().min(1).max(12).default(1),
  serviceId: z.string().min(1),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a phone number with country code")
    .optional(),
  smsConsent: z.boolean().default(false),
  /**
   * Made by the customer's device, new for each join and repeated when it tries again. Whoever
   * holds it gets the ticket, so it has to be as hard to guess as the ticket's own secret.
   */
  idempotencyKey: z.string().min(16).max(64),
});
export type JoinInput = z.infer<typeof JoinInput>;

export const TicketRef = z.object({ ticketId: z.string().min(1), secret: z.string().min(16) });
export const StaffAction = z.object({ ticketId: z.string().min(1), version: z.number().int() });
