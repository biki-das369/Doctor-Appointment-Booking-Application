import React from "react";
import { useNavigate } from "react-router-dom";
import { useDoctors } from "../context/DoctorContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Confirmation = () => {
  const navigate = useNavigate();
  const { formData } = useDoctors();

  return (
    <>
      <Navbar />

      <main className="min-h-[calc(100vh-150px)] flex flex-col justify-center items-center bg-gray-100  mt-12">
        <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full text-center border border-gray-200">
          
          {/* Success Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-green-100 text-green-600 flex items-center justify-center rounded-full text-3xl">
              ✅
            </div>
          </div>

          <h1 className="text-2xl font-bold text-gray-800">Booking Confirmed!</h1>
          <p className="mt-2 text-gray-600">
            Your appointment has been successfully scheduled.
          </p>

          {/* Appointment Details */}
          <div className="mt-6 p-5 bg-gray-50 rounded-lg text-left border border-gray-200 space-y-1">
            <p className="text-sm"><span className="font-medium">Doctor:</span> {formData.doctorName}</p>
            <p className="text-sm"><span className="font-medium">Specialization:</span> {formData.doctorSpecialization}</p>
            <p className="text-sm"><span className="font-medium">Date:</span> {formData.date}</p>
            <p className="text-sm"><span className="font-medium">Time:</span> {formData.time}</p>
            <p className="text-sm"><span className="font-medium">Patient:</span> {formData.name}</p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button
              onClick={() => navigate("/")}
              className="flex-1 bg-indigo-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
            >
              Go to Home
            </button>

            <button
              onClick={() => navigate("/bookings")}
              className="flex-1 bg-gray-200 text-gray-800 px-4 py-3 rounded-lg font-medium hover:bg-gray-300 transition"
            >
              View Bookings
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Confirmation;
