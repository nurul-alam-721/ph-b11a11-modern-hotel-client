import React, { useContext, useEffect, useState } from "react";
import MyBookingsTable from "./MyBookingsTable";
import useMyBookingsApi from "../../APIs/useMyBookingsApi";
import { AuthContext } from "../../Provider/AuthProvider";

const MyBookings = () => {
  const { user } = useContext(AuthContext);
  const MyBookingsPromise = useMyBookingsApi();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      MyBookingsPromise(user.email)
        .then(data => {
          setBookings(data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Failed to load bookings:", err);
          setLoading(false);
        });
    }
  }, [user]);

  if (loading) return <div>Loading Your Bookings.....</div>;

  return (
    <div>
      <MyBookingsTable bookingsData={bookings} />
    </div>
  );
};

export default MyBookings;
