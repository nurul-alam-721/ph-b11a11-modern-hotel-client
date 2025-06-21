import useAxiosSecure from "../Hooks/useAxiosSecure";
import { useContext } from "react";
import { AuthContext } from "../Provider/AuthProvider";

const useMyBookingsApi = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);

  const getMyBookings = async () => {
    try {
      const response = await axiosSecure.get(`/bookings?email=${user.email}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching bookings:", error);
      throw error;
    }
  };

  return getMyBookings;
};

export default useMyBookingsApi;
