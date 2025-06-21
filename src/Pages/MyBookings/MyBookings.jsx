
import React, { useContext, useEffect, useState } from "react";
import MyBookingsTable from "./MyBookingsTable";
import useMyBookingsApi from "../../APIs/useMyBookingsApi";
import { AuthContext } from "../../Provider/AuthProvider";

const MyBookings = () => {
  const { user } = useContext(AuthContext);
  const getMyBookings = useMyBookingsApi();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user?.email) return;
      try {
        const data = await getMyBookings();
        setBookings(data);
      } catch (err) {
        console.error("Failed to load bookings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [user, getMyBookings]);

  return (
    <div>
      <MyBookingsTable
        bookingsData={bookings}
        setBookings={setBookings}
        isLoading={loading}
      />
    </div>
  );
};

export default MyBookings;
