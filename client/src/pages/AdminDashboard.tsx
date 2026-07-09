import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { CheckCircle, Clock, Trash2, LogOut, Calendar } from "lucide-react";
import { useLocation } from "wouter";

/**
 * Admin Dashboard
 * Manage all booking inquiries and update their status
 */

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [selectedStatus, setSelectedStatus] = useState<"all" | "pending" | "confirmed" | "completed" | "cancelled">("all");

  // Fetch all bookings
  const { data: bookings = [], isLoading, refetch } = trpc.bookings.list.useQuery();

  // Filter bookings by status
  const filteredBookings = selectedStatus === "all" 
    ? bookings 
    : bookings.filter((b) => b.status === selectedStatus);

  // Handle logout
  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  // Check if user is authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="bg-card border-border p-8 max-w-md">
          <h1 className="text-2xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-foreground/70 mb-6">You need to be logged in to access the admin dashboard.</p>
          <Button 
            onClick={() => setLocation("/")}
            className="btn-premium w-full"
          >
            Back to Home
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <nav className="bg-card border-b border-border py-6">
        <div className="container flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-accent">ADMIN DASHBOARD</h1>
            <p className="text-muted-foreground text-sm mt-1">Welcome, {user.name || user.email}</p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => setLocation("/admin/calendar")}
              className="btn-premium"
            >
              Manage Calendar
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-12">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-card border-border p-6">
            <p className="text-muted-foreground text-sm mb-2">Total Bookings</p>
            <p className="text-4xl font-bold text-accent">{bookings.length}</p>
          </Card>
          <Card className="bg-card border-border p-6">
            <p className="text-muted-foreground text-sm mb-2">Pending</p>
            <p className="text-4xl font-bold text-yellow-500">
              {bookings.filter((b) => b.status === "pending").length}
            </p>
          </Card>
          <Card className="bg-card border-border p-6">
            <p className="text-muted-foreground text-sm mb-2">Confirmed</p>
            <p className="text-4xl font-bold text-green-500">
              {bookings.filter((b) => b.status === "confirmed").length}
            </p>
          </Card>
          <Card className="bg-card border-border p-6">
            <p className="text-muted-foreground text-sm mb-2">Completed</p>
            <p className="text-4xl font-bold text-blue-500">
              {bookings.filter((b) => b.status === "completed").length}
            </p>
          </Card>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 mb-8">
          {(["all", "pending", "confirmed", "completed", "cancelled"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-2 rounded font-bold uppercase text-sm transition-all ${
                selectedStatus === status
                  ? "bg-accent text-accent-foreground"
                  : "bg-card border border-border text-foreground hover:border-accent"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Bookings Table */}
        <Card className="bg-card border-border overflow-hidden">
          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground">Loading bookings...</div>
          ) : filteredBookings.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">No bookings found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-background border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-accent">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-accent">Email</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-accent">Service</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-accent">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-accent">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-accent">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((booking) => (
                    <BookingRow
                      key={booking.id}
                      booking={booking}
                      onUpdate={() => refetch()}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

/**
 * Booking Row Component
 */
function BookingRow({ booking, onUpdate }: { booking: any; onUpdate: () => void }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const updateBooking = trpc.bookings.updateStatus.useMutation();
  const deleteBooking = trpc.bookings.delete.useMutation();

  const handleStatusChange = async (newStatus: string) => {
    try {
      await updateBooking.mutateAsync({
        id: booking.id,
        status: newStatus as "pending" | "confirmed" | "completed" | "cancelled",
      });
      onUpdate();
    } catch (error) {
      console.error("Error updating booking:", error);
    }
  };

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this booking?")) {
      try {
        await deleteBooking.mutateAsync({ id: booking.id });
        onUpdate();
      } catch (error) {
        console.error("Error deleting booking:", error);
      }
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-yellow-500";
      case "confirmed":
        return "text-green-500";
      case "completed":
        return "text-blue-500";
      case "cancelled":
        return "text-red-500";
      default:
        return "text-foreground";
    }
  };

  return (
    <>
      <tr className="border-b border-border hover:bg-background/50 transition-colors">
        <td className="px-6 py-4 text-sm text-foreground">{booking.name}</td>
        <td className="px-6 py-4 text-sm text-foreground/70">{booking.email}</td>
        <td className="px-6 py-4 text-sm text-foreground/70">
          {booking.service.replace("-", " ").toUpperCase()}
        </td>
        <td className="px-6 py-4 text-sm text-foreground/70">
          {booking.preferredDate || "—"}
        </td>
        <td className={`px-6 py-4 text-sm font-bold ${getStatusColor(booking.status)}`}>
          {booking.status.toUpperCase()}
        </td>
        <td className="px-6 py-4 text-sm">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-accent hover:text-accent/80 transition-colors font-bold"
          >
            {isExpanded ? "Hide" : "View"}
          </button>
        </td>
      </tr>

      {isExpanded && (
        <tr className="bg-background/50 border-b border-border">
          <td colSpan={6} className="px-6 py-6">
            <div className="space-y-6">
              {/* Booking Details */}
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold">Phone</p>
                    <p className="text-foreground">{booking.phone || "Not provided"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold">Experience Level</p>
                    <p className="text-foreground">{booking.experienceLevel}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold">Preferred Time</p>
                    <p className="text-foreground">{booking.preferredTime || "Not specified"}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold">Message</p>
                    <p className="text-foreground">{booking.message || "No message"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold">Submitted</p>
                    <p className="text-foreground">
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status Update */}
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground uppercase font-bold mb-3">Update Status</p>
                <div className="flex flex-wrap gap-2">
                  {(["pending", "confirmed", "completed", "cancelled"] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusChange(status)}
                      disabled={updateBooking.isPending}
                      className={`px-3 py-2 rounded text-sm font-bold uppercase transition-all ${
                        booking.status === status
                          ? "bg-accent text-accent-foreground"
                          : "bg-card border border-border text-foreground hover:border-accent"
                      } disabled:opacity-50`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Delete Button */}
              <div className="pt-4 border-t border-border">
                <button
                  onClick={handleDelete}
                  disabled={deleteBooking.isPending}
                  className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors font-bold text-sm disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Booking
                </button>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
