import { db } from "./db";
import {
  contactMessages,
  admissionsInquiries,
  events,
  type InsertContactMessage,
  type ContactMessage,
  type InsertAdmissionsInquiry,
  type AdmissionsInquiry,
  type InsertEvent,
  type Event
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  createAdmissionsInquiry(inquiry: InsertAdmissionsInquiry): Promise<AdmissionsInquiry>;
  getEvents(): Promise<Event[]>;
  getEvent(id: number): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
}

export class DatabaseStorage implements IStorage {
  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [newMessage] = await db.insert(contactMessages).values(message).returning();
    return newMessage;
  }

  async createAdmissionsInquiry(inquiry: InsertAdmissionsInquiry): Promise<AdmissionsInquiry> {
    const [newInquiry] = await db.insert(admissionsInquiries).values(inquiry).returning();
    return newInquiry;
  }

  async getEvents(): Promise<Event[]> {
    return await db.select().from(events);
  }

  async getEvent(id: number): Promise<Event | undefined> {
    const [event] = await db.select().from(events).where(eq(events.id, id));
    return event;
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const [newEvent] = await db.insert(events).values(event).returning();
    return newEvent;
  }
}

export const storage = new DatabaseStorage();
