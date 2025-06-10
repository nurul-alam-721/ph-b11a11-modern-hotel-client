import {
  createBrowserRouter,
} from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../Pages/Home/Home";
import SignUp from "../Pages/SignUp/SignUp";
import Login from "../Pages/Login/Login";
import Rooms from "../Pages/Rooms/Rooms";
import PrivateRoute from "./PrivateRoute";
import Profile from "../Pages/Profile/Profile";
import UpdateProfile from "../Pages/Profile/UpdateProfile";
import MyBookings from "../Pages/Rooms/MyBookings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
        {
            index: true, Component: Home
        },
        {
            path: 'register', Component: SignUp
        },
        {
            path: 'login', Component: Login
        },
        {
            path: 'rooms',
            loader: ()=>fetch('http://localhost:3000/rooms').then(res=>res.json()),
            Component: Rooms
        },
        {
            path: 'myBookings',
            element: <PrivateRoute><MyBookings></MyBookings></PrivateRoute>
        },
        {
            path: 'profile', element:<PrivateRoute><Profile></Profile></PrivateRoute>
        },
        {
            path: 'updateProfile', element:<PrivateRoute><UpdateProfile></UpdateProfile></PrivateRoute>
        }

    ]
  },
]);