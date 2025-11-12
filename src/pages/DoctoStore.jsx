import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useDoctors } from "../context/DoctorContext";
import logo from "../assets/logo.png";
const MyBookings = () => {
  const { bookingData } = useDoctors();

  const doctors = [
    ...new Map(bookingData.map(item => [item.doctorName, item])).values()
  ]; // unique doctors

  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0] || null);

  return (
    <>
      
       <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md shadow-md">
            <div className="max-w-7xl mx-auto flex justify-between items-center px-1 py-4">
              {/* Logo */}
              <img src={logo} alt="Logo" className="w-32 sm:w-36 cursor-pointer" />
            </div>
          </nav>


      <main className="min-h-[calc(100vh-128px)] bg-gray-100 p-4 md:p-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
          My Bookings
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Doctor List */}
          <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 max-h-[70vh] overflow-y-auto">
            <h2 className="text-lg font-semibold text-gray-700 mb-3">Doctors</h2>
            {doctors.map((doc, i) => (
              <div
                key={i}
                onClick={() => setSelectedDoctor(doc)}
                className={`cursor-pointer flex items-center p-3 mb-2 rounded-lg border transition
                ${selectedDoctor?.doctorName === doc.doctorName ? "bg-indigo-100 border-indigo-300" : "bg-gray-50 border-gray-200 hover:bg-gray-100"}`}
              >
                <img
                  src={doc.doctorImage || "https://via.placeholder.com/50"}
                  className="w-12 h-12 rounded-full object-cover mr-3"
                />
                <div>
                  <p className="font-medium">{doc.doctorName}</p>
                  <p className="text-sm text-gray-500">{doc.doctorSpecialization}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Booking List */}
          <div className="md:col-span-2 bg-white shadow-md rounded-lg p-4 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700 mb-3">
              {selectedDoctor ? `Bookings for ${selectedDoctor.doctorName}` : "Select a Doctor"}
            </h2>

            {selectedDoctor ? (
              bookingData.filter(b => b.doctorName === selectedDoctor.doctorName).length > 0 ? (
                bookingData
                  .filter(b => b.doctorName === selectedDoctor.doctorName)
                  .map((booking, idx) => (
                    <div key={idx} className="p-4 mb-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <p><span className="font-medium">Date:</span> {booking.date}</p>
                      <p><span className="font-medium">Time:</span> {booking.time}</p>
                      <p><span className="font-medium">Patient:</span> {booking.name}</p>
                      <p><span className="font-medium">Phone:</span> {booking.phone}</p>
                    </div>
                  ))
              ) : (
                <p className="text-gray-500">No bookings for this doctor.</p>
              )
            ) : (
              <p className="text-gray-500">Select a doctor to view bookings.</p>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default MyBookings;
