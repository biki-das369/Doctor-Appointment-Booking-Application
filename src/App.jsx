import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home';
import Booking from './pages/Booking';
import Confirmation from './pages/Confirmation';
import { DoctorContextProvider } from "./context/DoctorContext";
import MyBookings from './pages/MyBookings';
import DoctoStore from './pages/DoctoStore';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <DoctorContextProvider>
        <Home />
      </DoctorContextProvider>
    )
  },
  {
    path: '/booking/:id',
    element: (
      <DoctorContextProvider>
        <Booking />
      </DoctorContextProvider>
    )
  },
  {
    path: '/confirmation',
    element: (
      <DoctorContextProvider>
        <Confirmation />
      </DoctorContextProvider>
    )
  },
  {
    path: '/my-bookings',
    element: (
      <DoctorContextProvider>
        <MyBookings />
      </DoctorContextProvider>
    )
  },
  {
    path: '/docto-store',
    element: (
      <DoctorContextProvider>
        <DoctoStore />
      </DoctorContextProvider>
    )
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;

//    npx json-server --watch src/data/PatientData.json --port 5000
