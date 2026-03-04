import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const message = await storage.createContactMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.post(api.admissions.create.path, async (req, res) => {
    try {
      const input = api.admissions.create.input.parse(req.body);
      const inquiry = await storage.createAdmissionsInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.events.list.path, async (req, res) => {
    const allEvents = await storage.getEvents();
    res.json(allEvents);
  });

  app.get(api.events.get.path, async (req, res) => {
    const event = await storage.getEvent(Number(req.params.id));
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json(event);
  });
  
  // Seed Database with some example events if empty
  try {
    const existingEvents = await storage.getEvents();
    if (existingEvents.length === 0) {
      await storage.createEvent({
        title: "Annual Sports Meet 2024",
        date: "2024-11-15",
        description: "Join us for our spectacular Annual Sports Meet featuring track, field, and team sports.",
        imageUrl: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5",
        location: "Main Campus Sports Ground",
      });
      
      await storage.createEvent({
        title: "Science & Innovation Fair",
        date: "2024-12-05",
        description: "Students showcase their innovative science projects and technological creations.",
        imageUrl: "https://images.unsplash.com/photo-1564069114553-7215e1ff1890",
        location: "Science Block",
      });
      
      await storage.createEvent({
        title: "International Cultural Festival",
        date: "2025-01-20",
        description: "Celebrating diversity with food, music, and performances from around the world.",
        imageUrl: "https://images.unsplash.com/photo-1511632765486-a01980e01a18",
        location: "School Auditorium",
      });
    }
  } catch (error) {
    console.error("Error seeding events:", error);
  }

  return httpServer;
}
