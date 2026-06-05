"use client";

import { useState } from "react";

export default function BookingModal() {
  const [showModal, setShowModal] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleBooking = () => {
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      setShowModal(false);
    }, 2000);
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="w-full bg-black text-white py-3 rounded-xl"
      >
        Book Now
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-3xl w-full max-w-md">

            <h2 className="text-3xl font-semibold mb-6">
              Book Appointment
            </h2>

            {!success ? (
              <>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border rounded-xl p-3 mb-4"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border rounded-xl p-3 mb-4"
                />

                <input
                  type="date"
                  className="w-full border rounded-xl p-3 mb-4"
                />

                <input
                  type="time"
                  className="w-full border rounded-xl p-3 mb-6"
                />

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 border py-3 rounded-xl"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleBooking}
                    className="flex-1 bg-black text-white py-3 rounded-xl"
                  >
                    Confirm
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-6">
                <h3 className="text-2xl font-semibold text-green-600">
                  Booking Successful ✅
                </h3>

                <p className="mt-3 text-gray-600">
                  Appointment request sent.
                </p>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
}