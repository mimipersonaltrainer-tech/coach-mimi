import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { availabilitySlots } from "../../drizzle/schema";

const slotSchema = z.object({
  dayOfWeek: z.enum(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
  isAvailable: z.number().int().min(0).max(1).default(1),
});

export const availabilityRouter = router({
  /**
   * Get all availability slots
   */
  list: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      throw new Error("Database not available");
    }

    try {
      const slots = await db.select().from(availabilitySlots);
      return slots;
    } catch (error) {
      console.error("Error fetching availability slots:", error);
      throw new Error("Failed to fetch availability slots");
    }
  }),

  /**
   * Create or update availability slot
   */
  upsert: publicProcedure
    .input(slotSchema.extend({ id: z.number().optional() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new Error("Database not available");
      }

      try {
        if (input.id) {
          // Update existing slot
          const { eq } = await import("drizzle-orm");
          await db
            .update(availabilitySlots)
            .set({
              dayOfWeek: input.dayOfWeek,
              startTime: input.startTime,
              endTime: input.endTime,
              isAvailable: input.isAvailable,
            })
            .where(eq(availabilitySlots.id, input.id));
        } else {
          // Create new slot
          await db.insert(availabilitySlots).values({
            dayOfWeek: input.dayOfWeek,
            startTime: input.startTime,
            endTime: input.endTime,
            isAvailable: input.isAvailable,
          });
        }

        return { success: true };
      } catch (error) {
        console.error("Error upserting availability slot:", error);
        throw new Error("Failed to save availability slot");
      }
    }),

  /**
   * Delete availability slot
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
          .delete(availabilitySlots)
          .where(eq(availabilitySlots.id, input.id));

        return { success: true };
      } catch (error) {
        console.error("Error deleting availability slot:", error);
        throw new Error("Failed to delete availability slot");
      }
    }),

  /**
   * Get available slots for a specific day
   */
  getByDay: publicProcedure
    .input(z.object({ dayOfWeek: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new Error("Database not available");
      }

      try {
        const { eq } = await import("drizzle-orm");
        const slots = await db
          .select()
          .from(availabilitySlots)
          .where(eq(availabilitySlots.dayOfWeek, input.dayOfWeek));

        return slots;
      } catch (error) {
        console.error("Error fetching availability slots for day:", error);
        throw new Error("Failed to fetch availability slots");
      }
    }),
});
