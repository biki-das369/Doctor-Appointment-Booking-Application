import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BookingCalendar from "../components/BookingCalendar";
import { useDoctors } from "../context/DoctorContext";


const Booking = () => {
  const {
    doctorImage,
    doctors,
    loading,
    selectedDate,
    selectedTime,
    handleSubmit,
    formData,
    setFormData,
  } = useDoctors();
  const { id } = useParams();

  if (loading) return <p className="mt-24 text-center">Loading...</p>;

  const doctor = doctors.find((doc) => doc.id === Number(id));

  if (!doctor) return <p className="mt-24 text-center">Doctor not found</p>;

  // Update formData whenever doctor, date, or time changes
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      doctorImage: doctor.image,
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialization: doctor.specialization,
      date: selectedDate,
      time: selectedTime,
    }));
  }, [doctor, selectedDate, selectedTime, setFormData]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="mt-24 max-w-7xl mx-auto flex flex-col md:flex-row gap-8 p-4">
        {/* Left Side - Doctor Details */}
        <div className="md:w-1/3 bg-white shadow-lg rounded-xl p-5 flex flex-col items-center">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-full h-64 object-cover rounded-lg"
          />
          <h2 className="text-2xl font-semibold mt-4">{doctor.name}</h2>
          <p className="text-indigo-600 font-medium">{doctor.specialization}</p>
          <p className="mt-2 text-gray-500 text-center">{doctor.description}</p>
        </div>

        {/* Right Side - Booking Form */}
        <div className="md:w-2/3 bg-gray-50 shadow-inner rounded-xl p-6 flex flex-col">
          <h2 className="text-xl font-semibold mb-4">Book Appointment</h2>

          {/* Calendar + Time Picker */}
          <BookingCalendar />

          {/* User Info Form */}
          <form
            className="mt-6 flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault(); // prevent page reload
              handleSubmit(); // call context function
            }}
          >
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name || ""}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={formData.email || ""}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, email: e.target.value }))
              }
              className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={formData.phone || ""}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, phone: e.target.value }))
              }
              className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="mt-2 bg-indigo-600 text-white font-medium py-3 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Book Appointment
            </button>
          </form>
        </div>
      </div>

      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
};

export default Booking;
