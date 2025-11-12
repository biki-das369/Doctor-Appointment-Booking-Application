import React from "react";
import { useDoctors } from "../context/DoctorContext";

const DoctorCard = ({ doctor }) => {
  const { selectedDoctor } = useDoctors();
  return (
    <div className="w-[250px] sm:w-[300px] bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 m-4 flex flex-col">
      
      {/* Doctor Image with overlay */}
      <div className="relative">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-full h-56 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40"></div>
        <span className="absolute top-3 right-3 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow">
          {doctor.specialization}
        </span>
      </div>

      {/* Doctor Info */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 hover:text-indigo-600 transition duration-300">
            {doctor.name}
          </h3>
          <p className="mt-2 text-gray-500 text-sm line-clamp-3">
            {doctor.description}
          </p>
        </div>

        {/* Action Button */}
        <div className="mt-4">
          <button className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium py-2 rounded-lg shadow-lg hover:from-purple-500 hover:to-indigo-500 transition-all duration-300"
          onClick={() => selectedDoctor(doctor.id)}>
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
