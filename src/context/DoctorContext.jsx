import { createContext, useContext, useState, useEffect } from "react";
import DoctorData from "../data/DoctorData.json";
import { useNavigate } from "react-router-dom";



export const DoctorContext = createContext();

export function DoctorContextProvider({ children }) {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingData, setBookingData] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [formData, setFormData] = useState({
    doctorImage: "",
    doctorId: "",
    doctorName: "",
    doctorSpecialization: "",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    setDoctors(DoctorData.doctors);
    setLoading(false);
  }, []);

  const selectedDoctor = (id) => {
    navigate(`/booking/${id}`);
  };


  //for backend
  const handleSubmit = async () => {
  if (!formData.name || !formData.email || !formData.phone) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/patients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    console.log("Booking saved:", data);
    navigate("/confirmation");

    // Reset only user info
    setFormData(prev => ({ ...prev, name: "", email: "", phone: "" }));
  } catch (err) {
    console.error("Error saving booking:", err);
  }
};


//fetching booking data from backend
useEffect(() => {
  const fetchBookingData = async () => {
    try {
      const res = await fetch("http://localhost:5000/patients");
      const data = await res.json();
      setBookingData(data);
    } catch (err) {
      console.error("Error fetching booking data:", err);
    }
  };

  fetchBookingData();
}, []);

//booking delete
const deleteBooking = async (id) => {
  try {
    await fetch(`http://localhost:5000/patients/${id}`, {
      method: "DELETE",
    });
    setBookingData((prev) => prev.filter((booking) => booking.id !== id));
  } catch (err) {
    console.error("Error deleting booking:", err);
  }
};

  return (
    <DoctorContext.Provider
      value={{
        doctors,
        loading,
        selectedDoctor,
        selectedDate,
        setSelectedDate,
        selectedTime,
        setSelectedTime,
        formData,
        setFormData,
        handleSubmit,
        bookingData,
        setBookingData,
        deleteBooking,
        }}
    >
      {children}
    </DoctorContext.Provider>
  );
}

export const useDoctors = () => useContext(DoctorContext);
