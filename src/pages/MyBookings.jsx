import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useDoctors } from "../context/DoctorContext";

const MyBookings = () => {
  const { bookingData , deleteBooking } = useDoctors(); // all bookings stored here

  return (
    <>
      <Navbar />

      <main className="min-h-[calc(100vh-100px)] bg-gray-100 p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center mt-24">
          My Bookings
        </h1>

        {bookingData && bookingData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookingData.map((booking, index) => (
              <div
                key={index}
                className="bg-white shadow-md hover:shadow-xl rounded-2xl p-6 border border-gray-200 transition transform hover:-translate-y-1"
              >
                {/* Doctor Info */}
                <div className="flex items-center mb-4">
                  <img
                    src={booking.doctorImage || "src/assets/icon.png"}
                    alt={booking.doctorName}
                    className="w-14 h-14 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800">
                      {booking.doctorName}
                    </h2>
                    <p className="text-gray-500 text-sm">
                      {booking.doctorSpecialization}
                    </p>
                  </div>
                </div>

                {/* Appointment Details */}
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-1 text-sm mb-4">
                  <p><span className="font-medium">Date:</span> {booking.date}</p>
                  <p><span className="font-medium">Time:</span> {booking.time}</p>
                  <p><span className="font-medium">Patient:</span> {booking.name}</p>
                  <p><span className="font-medium">Email:</span> {booking.email}</p>
                  <p><span className="font-medium">Phone:</span> {booking.phone}</p>
                </div>

                {/* Status / Actions */}
                <div className="flex justify-between items-center">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium
                    ${booking.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                    {booking.status || "Confirmed"}
                  </span>

                  <div className="flex gap-2">
                    <button
                      className="bg-indigo-600 text-white px-3 py-1 rounded-md text-sm hover:bg-indigo-700 transition"
                      onClick={() => alert("Edit booking functionality")}
                    >
                      Print
                    </button>
                    <button
                      className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600 transition"
                      onClick={() => deleteBooking(booking.id)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-20 text-lg">
            You have no bookings yet.
          </p>
        )}
      </main>

      <Footer />
    </>
  );
};

export default MyBookings;
