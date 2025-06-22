import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../Pages/Home/Home";
import SignUp from "../Pages/SignUp/SignUp";
import Login from "../Pages/Login/Login";
import Rooms from "../Pages/Rooms/Rooms";
import PrivateRoute from "./PrivateRoute";
import Profile from "../Pages/Profile/Profile";
import UpdateProfile from "../Pages/Profile/UpdateProfile";
import MyBookings from "../Pages/MyBookings/MyBookings";
import RoomDetails from "../Pages/Rooms/RoomDetails";
import ContactUs from "../Pages/ContactUs/ContactUs";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "register",
        element: <SignUp />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "rooms",
        loader: () =>
          fetch("https://modern-hotel-server-seven.vercel.app/rooms").then((res) => res.json()),
        element: <Rooms />,
      },
      {
        path: "contactUs",
        element: <ContactUs />,
      },
      {
        path: "myBookings",
        element: (
          <PrivateRoute>
            <MyBookings />
          </PrivateRoute>
        ),
      },
      {
        path: "profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "updateProfile",
        element: (
          <PrivateRoute>
            <UpdateProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "roomDetails/:id",
        loader: ({ params }) =>
          fetch(`https://modern-hotel-server-seven.vercel.app/rooms/${params.id}`).then((res) =>
            res.json()
          ),
        element: (
          <PrivateRoute>
            <RoomDetails />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
]);
