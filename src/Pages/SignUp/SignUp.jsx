import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import registerLottie from "./../../assets/register-lottie.json";
import GoogleLogin from "../../Shared/GoogleLogin";
import { AuthContext } from "../../Provider/AuthProvider";
import { updateProfile } from "firebase/auth";
import Swal from "sweetalert2";
import { Eye, EyeOff } from "lucide-react";
import { Helmet } from "react-helmet";

const SignUp = () => {
  const { createUser } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;
    const photo = form.photo.value;

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

    if (!passwordRegex.test(password)) {
      setPasswordError(
        "Password must contain at least 1 uppercase letter, 1 lowercase letter and be at least 6 characters long."
      );
      return;
    }

    if (password !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    setPasswordError("");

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
            navigate("/login");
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
      <Helmet>
        <title>Sign Up | ModernHOTEL</title>
      </Helmet>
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

             
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a Password"
                  required
                  className="input w-full bg-gray-100 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-gray-400 rounded-full pr-10"
                />
                <span
                  className="absolute right-5 top-3 text-gray-600 cursor-pointer z-10"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </span>
              </div>

           
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  required
                  className="input w-full bg-gray-100 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-gray-400 rounded-full pr-10"
                />
                <span
                  className="absolute right-5 top-3 text-gray-600 cursor-pointer z-10"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </span>
              </div>

              {passwordError && (
                <p className="text-red-600 text-sm mt-1">{passwordError}</p>
              )}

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
