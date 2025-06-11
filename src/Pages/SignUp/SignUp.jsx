import React, { useContext } from "react";
import { Link } from "react-router-dom";
import Lottie from "lottie-react";
import registerLottie from "./../../assets/register-lottie.json";
import GoogleLogin from "../../Shared/GoogleLogin";
import { AuthContext } from "../../Provider/AuthProvider";
import { updateProfile } from "firebase/auth";
import Swal from "sweetalert2";

const SignUp = () => {
  const { createUser } = useContext(AuthContext);

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const photo = form.photo.value;

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateProfile(user, {
          displayName: name,
          photoURL: photo,
        })
          .then(() => {
            form.reset();
            Swal.fire({
              icon: "success",
              title: "Account Registration Successful!",
              text: "Welcome to ModernHotel!",
              timer: 1500,
              showConfirmButton: false,
            });
          })
          .catch((error) => {
            Swal.fire({
              icon: "error",
              title: "Profile Update Failed",
              text: error.message,
            });
          });
      })
      .catch((err) => {
        Swal.fire({
          icon: "error",
          title: "Registration Failed",
          text: err.message,
        });
      });
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-8">
      <div className="flex flex-col lg:flex-row-reverse gap-10 max-w-6xl w-full">
        <div className="w-full lg:w-1/2">
          <Lottie animationData={registerLottie} loop className="w-full h-full" />
        </div>

        <div className="card w-full max-w-md bg-white shadow-md border border-gray-200">
          <div className="card-body">
            <h2 className="text-3xl font-bold text-center text-gray-900">Create an Account</h2>
            <p className="text-center text-gray-600 mb-4">
              Join to book rooms, manage bookings, and more.
            </p>

            <form onSubmit={handleRegister} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                className="input w-full bg-gray-100 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-gray-400 rounded-full"
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                className="input w-full bg-gray-100 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-gray-400 rounded-full"
              />
              <input
                type="url"
                name="photo"
                placeholder="Photo URL"
                required
                className="input w-full bg-gray-100 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-gray-400 rounded-full"
              />
              <input
                type="password"
                name="password"
                placeholder="Create a Password"
                required
                className="input w-full bg-gray-100 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-gray-400 rounded-full"
              />
              <button
                type="submit"
                className="btn btn-neutral hover:bg-slate-700 w-full rounded-full font-semibold"
              >
                Register
              </button>
            </form>

            <GoogleLogin />

            <p className="text-sm text-center text-gray-600 mt-2">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 hover:underline font-medium">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
