import axios from "axios";
import { useContext, useEffect } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";

const axiosInstance = axios.create({
  baseURL: "http://localhost:3000",
});

const useAxiosSecure = () => {
  const { user, signOutUser } = useContext(AuthContext);

  useEffect(() => {
    const requestInterceptor = axiosInstance.interceptors.request.use((config) => {
      if (user?.accessToken) {
        config.headers.authorization = `Bearer ${user.accessToken}`;
      }
      return config;
    });

    const responseInterceptor = axiosInstance.interceptors.response.use(
      response => response,
      error => {
        const status = error.response?.status;
        if (status === 401 || status === 403) {
          signOutUser()
            .then(() => {
              Swal.fire({
                position: "top-end",
                icon: "error",
                title: `Logged out for error ${status}.`,
                showConfirmButton: false,
                timer: 1500,
              });
            })
            .catch(console.error);
        }
        return Promise.reject(error);
      }
    );
    return () => {
      axiosInstance.interceptors.request.eject(requestInterceptor);
      axiosInstance.interceptors.response.eject(responseInterceptor);
    };
  }, [user, signOutUser]);

  return axiosInstance;
};

export default useAxiosSecure;
