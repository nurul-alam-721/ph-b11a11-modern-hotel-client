import {
  createBrowserRouter,
} from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../Pages/Home/Home";
import SignUp from "../Pages/SignUp/SignUp";
import Login from "../Pages/Login/Login";
import Rooms from "../Pages/Rooms/Rooms";
import MyRooms from "../Pages/Rooms/MyRooms";
import PrivateRoute from "./PrivateRoute";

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
            path: 'rooms', Component: Rooms
        },
        {
            path: 'myRooms',
            element: <PrivateRoute><MyRooms></MyRooms></PrivateRoute>
        }

    ]
  },
]);