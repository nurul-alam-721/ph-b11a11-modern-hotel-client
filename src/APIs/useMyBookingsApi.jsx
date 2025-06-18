import React from "react";
import useAxiosSecure from "../Hooks/useAxiosSecure";

const useMyBookingsApi = () => {
  const axiosSecure = useAxiosSecure();
  const MyBookingsPromise = (email) => {
    return axiosSecure.get(`/bookings?email=${email}`).then((res) => res.data);
  };

  return MyBookingsPromise;
};

export default useMyBookingsApi;
