import axios from "axios";

const MyBookingsPromise = (email, accessToken) => {
  return axios.get(`http://localhost:3000/bookings?email=${email}`, {
    headers: {
      authorization: `Bearer ${accessToken}`,
    },
  }).then((res) => res.data);
};

export default MyBookingsPromise;
