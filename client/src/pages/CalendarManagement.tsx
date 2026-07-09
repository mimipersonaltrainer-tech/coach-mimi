import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Plus, Trash2, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

/**
 * Calendar Management Page
 * Manage availability slots for booking system
 */

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function CalendarManagement() {
  const [, setLocation] = useLocation();
  const { data: slots = [], isLoading, refetch } = trpc.availability.list.useQuery();
  const [editingSlot, setEditingSlot] = useState<any>(null);
  const [formData, setFormData] = useState({
    dayOfWeek: "Monday",
    startTime: "09:00",
    endTime: "17:00",
    isAvailable: 1,
  });

  const upsertSlot = trpc.availability.upsert.useMutation();
  const deleteSlot = trpc.availability.delete.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await upsertSlot.mutateAsync({
        dayOfWeek: formData.dayOfWeek as "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday",
        startTime: formData.startTime,
        endTime: formData.endTime,
        isAvailable: formData.isAvailable,
        id: editingSlot?.id,
      });
      setFormData({
        dayOfWeek: "Monday",
        startTime: "09:00",
        endTime: "17:00",
        isAvailable: 1,
      });
      setEditingSlot(null);
      refetch();
    } catch (error) {
      console.error("Error saving slot:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this availability slot?")) {
      try {
        await deleteSlot.mutateAsync({ id });
        refetch();
      } catch (error) {
        console.error("Error deleting slot:", error);
      }
    }
  };

  const handleEdit = (slot: any) => {
    setEditingSlot(slot);
    setFormData({
      dayOfWeek: slot.dayOfWeek,
      startTime: slot.startTime,
      endTime: slot.endTime,
      isAvailable: slot.isAvailable,
    });
  };

  const groupedSlots = DAYS_OF_WEEK.reduce((acc, day) => {
    acc[day] = slots.filter((s) => s.dayOfWeek === day);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <nav className="bg-card border-b border-border py-6">
        <div className="container flex items-center gap-4">
          <button
            onClick={() => setLocation("/admin")}
            className="p-2 hover:bg-background rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-foreground" />
          </button>
          <h1 className="text-3xl font-bold text-accent">Calendar Management</h1>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-12">
        {/* Add/Edit Form */}
        <Card className="bg-card border-border p-8 mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">
            {editingSlot ? "Edit Availability Slot" : "Add Availability Slot"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Day of Week
                </label>
                <select
                  value={formData.dayOfWeek}
                  onChange={(e) =>
                    setFormData({ ...formData, dayOfWeek: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent transition-colors"
                >
                  {DAYS_OF_WEEK.map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Status
                </label>
                <select
                  value={formData.isAvailable}
                  onChange={(e) =>
                    setFormData({ ...formData, isAvailable: parseInt(e.target.value) })
                  }
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent transition-colors"
                >
                  <option value={1}>Available</option>
                  <option value={0}>Unavailable</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Start Time
                </label>
                <input
                  type="time"
                  value={formData.startTime}
                  onChange={(e) =>
                    setFormData({ ...formData, startTime: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  End Time
                </label>
                <input
                  type="time"
                  value={formData.endTime}
                  onChange={(e) =>
                    setFormData({ ...formData, endTime: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                type="submit"
                className="btn-premium flex-1"
                disabled={upsertSlot.isPending}
              >
                {upsertSlot.isPending
                  ? "Saving..."
                  : editingSlot
                  ? "Update Slot"
                  : "Add Slot"}
              </Button>
              {editingSlot && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setEditingSlot(null);
                    setFormData({
                      dayOfWeek: "Monday",
                      startTime: "09:00",
                      endTime: "17:00",
                      isAvailable: 1,
                    });
                  }}
                >
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </Card>

        {/* Availability Schedule */}
        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-white">Weekly Schedule</h2>
          {isLoading ? (
            <p className="text-muted-foreground">Loading schedule...</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {DAYS_OF_WEEK.map((day) => (
                <Card key={day} className="bg-card border-border p-6">
                  <h3 className="text-lg font-bold text-accent mb-4">{day}</h3>
                  {groupedSlots[day].length === 0 ? (
                    <p className="text-muted-foreground text-sm">No slots scheduled</p>
                  ) : (
                    <div className="space-y-3">
                      {groupedSlots[day].map((slot) => (
                        <div
                          key={slot.id}
                          className="flex items-center justify-between p-3 bg-background rounded-lg border border-border"
                        >
                          <div>
                            <p className="font-bold text-foreground">
                              {slot.startTime} - {slot.endTime}
                            </p>
                            <p
                              className={`text-xs font-bold uppercase ${
                                slot.isAvailable
                                  ? "text-green-500"
                                  : "text-red-500"
                              }`}
                            >
                              {slot.isAvailable ? "Available" : "Unavailable"}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(slot)}
                              className="p-2 hover:bg-accent/20 rounded-lg transition-colors"
                            >
                              <Plus className="w-4 h-4 text-accent" />
                            </button>
                            <button
                              onClick={() => handleDelete(slot.id)}
                              className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
