import React, { useState, useEffect } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import TextField from "@mui/material/TextField";
import dayjs from "dayjs";
import { useDoctors } from "../context/DoctorContext";

const BookingCalendar = () => {
  const { selectedDate, setSelectedDate, selectedTime, setSelectedTime, formData, setFormData } = useDoctors();
  const [date, setDate] = useState(dayjs());
  const [time, setTime] = useState(dayjs());

  useEffect(() => {
    setSelectedDate(date);
    setSelectedTime(time);
        // console.log(selectedDate, selectedTime);
  }, [date, time]);

  // Working hours
  const workStart = dayjs().hour(9).minute(0);
  const workEnd = dayjs().hour(18).minute(0);

  const getMinTime = () => {
    if (date.isSame(dayjs(), "day")) return dayjs(); // today
    return workStart; // future dates
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className="flex flex-col gap-4"> {/* ✅ Added gap */}
        {/* Date Picker */}
        <DatePicker
          label="Select Appointment Date"
          value={date}
          onChange={(newValue) => setDate(newValue)}
          minDate={dayjs()}
          renderInput={(params) => (
            <TextField {...params} fullWidth />
          )}
        />

        {/* Time Picker */}
        <TimePicker
          label="Select Appointment Time"
          value={time}
          onChange={(newValue) => setTime(newValue)}
          minTime={getMinTime()}
          maxTime={workEnd}
          renderInput={(params) => (
            <TextField {...params} fullWidth />
          )}
        />
      </div>
    </LocalizationProvider>
  );
};

export default BookingCalendar;
