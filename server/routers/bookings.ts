import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { bookings } from "../../drizzle/schema";
import { notifyOwner } from "../_core/notification";

const bookingSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  service: z.enum(["fitness-training", "pickleball-coaching", "nutrition-assessment"]),
  experienceLevel: z.enum(["beginner", "intermediate", "advanced"]),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  message: z.string().optional(),
});

export const bookingsRouter = router({
  /**
   * Submit a new booking inquiry
   * Stores the booking in the database and sends email notifications
   */
  submit: publicProcedure
    .input(bookingSchema)
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new Error("Database not available");
      }

      try {
        // Insert booking into database
        await db.insert(bookings).values({
          name: input.name,
          email: input.email,
          phone: input.phone || null,
          service: input.service,
          experienceLevel: input.experienceLevel,
          preferredDate: input.preferredDate || null,
          preferredTime: input.preferredTime || null,
          message: input.message || null,
          status: "pending",
        });

        // Format service name for email
        const serviceNames: Record<string, string> = {
          "fitness-training": "Fitness Training",
          "pickleball-coaching": "Pickleball Coaching",
          "nutrition-assessment": "Nutrition Assessment",
        };

        const serviceName = serviceNames[input.service] || input.service;

        // Send notification to owner
        await notifyOwner({
          title: `New Booking Request from ${input.name}`,
          content: `
Service: ${serviceName}
Name: ${input.name}
Email: ${input.email}
Phone: ${input.phone || "Not provided"}
Experience Level: ${input.experienceLevel}
Preferred Date: ${input.preferredDate || "Not specified"}
Preferred Time: ${input.preferredTime || "Not specified"}
Message: ${input.message || "No additional message"}
          `.trim(),
        });

        return {
          success: true,
          message: "Booking submitted successfully! We'll contact you soon.",
        };
      } catch (error) {
        console.error("Error submitting booking:", error);
        throw new Error("Failed to submit booking. Please try again.");
      }
    }),

  /**
   * Get all bookings (admin only - can be protected later)
   */
  list: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      throw new Error("Database not available");
    }

    try {
      const allBookings = await db.select().from(bookings);
      return allBookings;
    } catch (error) {
      console.error("Error fetching bookings:", error);
      throw new Error("Failed to fetch bookings");
    }
  }),

  /**
   * Get booking by ID
   */
  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new Error("Database not available");
      }

      try {
        const { eq } = await import("drizzle-orm");
        const booking = await db
          .select()
          .from(bookings)
          .where(eq(bookings.id, input.id))
          .limit(1);

        return booking.length > 0 ? booking[0] : null;
      } catch (error) {
        console.error("Error fetching booking:", error);
        throw new Error("Failed to fetch booking");
      }
    }),

  /**
   * Update booking status
   */
  updateStatus: publicProcedure
    .input(z.object({
      id: z.number(),
      status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new Error("Database not available");
      }

      try {
        const { eq } = await import("drizzle-orm");
        await db
          .update(bookings)
          .set({ status: input.status })
          .where(eq(bookings.id, input.id));

        return { success: true };
      } catch (error) {
        console.error("Error updating booking:", error);
        throw new Error("Failed to update booking");
      }
    }),

  /**
   * Delete booking
   */
  delete: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new Error("Database not available");
      }

      try {
        const { eq } = await import("drizzle-orm");
        await db
          .delete(bookings)
          .where(eq(bookings.id, input.id));

        return { success: true };
      } catch (error) {
        console.error("Error deleting booking:", error);
        throw new Error("Failed to delete booking");
      }
    }),
});
