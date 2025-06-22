import useAxiosSecure from "../Hooks/useAxiosSecure";
import { useContext } from "react";
import { AuthContext } from "../Provider/AuthProvider";

const useMyBookingsApi = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);

  const getMyBookings = async () => {
  const data = await axiosSecure.get(`/bookings?email=${user.email}`);
      return data;
    }

  return getMyBookings;
};

export default useMyBookingsApi;
