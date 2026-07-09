import { useEffect } from "react";

/**
 * Calendly Booking Component
 * Embeds Calendly widget for appointment scheduling
 */

interface CalendlyBookingProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CalendlyBooking({ isOpen, onClose }: CalendlyBookingProps) {
  useEffect(() => {
    if (isOpen) {
      // Load Calendly script
      const script = document.createElement("script");
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-background rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-foreground hover:text-accent transition-colors z-10"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Calendly Embed */}
        <div
          className="calendly-inline-widget"
          data-url="https://calendly.com/mimi-personaltrainer/30min"
          style={{ minWidth: "320px", height: "650px" }}
        ></div>
      </div>
    </div>
  );
}
