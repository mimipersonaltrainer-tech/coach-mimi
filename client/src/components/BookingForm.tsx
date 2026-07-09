import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X, CheckCircle, AlertCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";

/**
 * Booking Form Component
 * Design: Modern Athletic Minimalism
 * - Captures client information
 * - Service selection
 * - Date/time preference
 * - Success confirmation
 */

interface BookingFormProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export function BookingForm({ isOpen, onClose, defaultService }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: defaultService || "fitness-training",
    preferredDate: "",
    preferredTime: "",
    experience: "beginner",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const submitBooking = trpc.bookings.submit.useMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await submitBooking.mutateAsync({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        service: formData.service as "fitness-training" | "pickleball-coaching" | "nutrition-assessment",
        experienceLevel: formData.experience as "beginner" | "intermediate" | "advanced",
        preferredDate: formData.preferredDate || undefined,
        preferredTime: formData.preferredTime || undefined,
        message: formData.message || undefined,
      });

      setSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: defaultService || "fitness-training",
          preferredDate: "",
          preferredTime: "",
          experience: "beginner",
          message: "",
        });
        onClose();
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit booking. Please try again.");
      console.error("Booking submission error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="bg-card border-border w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">Book Your Session</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-background rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-foreground" />
            </button>
          </div>

          {submitted ? (
            // Success Message
            <div className="text-center space-y-6 py-12">
              <div className="flex justify-center">
                <CheckCircle className="w-16 h-16 text-accent" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Booking Submitted!</h3>
                <p className="text-foreground/70">
                  Thank you for your interest! I'll contact you soon to confirm your session details.
                </p>
              </div>
            </div>
          ) : error ? (
            // Error Message
            <div className="text-center space-y-6 py-12">
              <div className="flex justify-center">
                <AlertCircle className="w-16 h-16 text-red-500" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Oops!</h3>
                <p className="text-foreground/70 mb-6">{error}</p>
                <Button
                  onClick={() => setError(null)}
                  className="btn-premium"
                >
                  Try Again
                </Button>
              </div>
            </div>
          ) : (
            // Form
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-accent uppercase tracking-wider">
                  Personal Information
                </h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              {/* Service Selection */}
              <div className="space-y-4 pt-4 border-t border-border">
                <h3 className="text-lg font-bold text-accent uppercase tracking-wider">
                  Service Selection
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Service Type *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent transition-colors"
                  >
                    <option value="fitness-training">Fitness Training</option>
                    <option value="pickleball-coaching">Pickleball Coaching</option>
                    <option value="nutrition-assessment">Nutrition Assessment</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Experience Level *
                  </label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent transition-colors"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
              </div>

              {/* Scheduling */}
              <div className="space-y-4 pt-4 border-t border-border">
                <h3 className="text-lg font-bold text-accent uppercase tracking-wider">
                  Preferred Schedule
                </h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Preferred Time
                    </label>
                    <input
                      type="time"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Message */}
              <div className="space-y-4 pt-4 border-t border-border">
                <h3 className="text-lg font-bold text-accent uppercase tracking-wider">
                  Additional Information
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="Tell me about your fitness goals or any questions you have..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-6 border-t border-border">
                <Button
                  type="button"
                  onClick={onClose}
                  variant="outline"
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="btn-premium flex-1"
                  disabled={isLoading}
                >
                  {isLoading ? "Submitting..." : "Submit Booking Request"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </Card>
    </div>
  );
}
