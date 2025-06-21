import React, { useContext, useState } from "react";
import loginLottie from "./../../assets/login-lottie.json";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import GoogleLogin from "../../Shared/GoogleLogin";
import { AuthContext } from "../../Provider/AuthProvider";
import Swal from "sweetalert2";
import { Eye, EyeOff } from "lucide-react";
import { Helmet } from "react-helmet";

const Login = () => {
  const { loginUser, setUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    loginUser(email, password)
      .then((result) => {
        setUser(result.user);
        Swal.fire({
          icon: "success",
          title: "Successfully Logged in to Your Account!",
          timer: 1000,
          showConfirmButton: false,
        })
        navigate(location.state?.from || "/");
        form.reset();
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: error.message,
        });
      });
  };

  return (
    <div className="hero min-h-screen bg-white">
      <Helmet>
        <title>Login | ModernHOTEL</title>
      </Helmet>
      <div className="hero-content flex-col lg:flex-row-reverse gap-10 max-w-6xl w-full px-4 py-8">
        <div className="w-full lg:w-1/2">
          <Lottie animationData={loginLottie} loop className="w-full h-full" />
        </div>

        <div className="card w-full max-w-md bg-white shadow-md border border-gray-200">
          <div className="card-body">
            <h1 className="text-3xl font-bold text-center mb-4 text-gray-900">
              Welcome to Our Site
            </h1>
            <p className="text-xl text-center text-gray-600 mb-6">
              Please Login Your Account
            </p>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block mb-1 font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  className="input w-full bg-gray-100 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-gray-400 rounded-full"
                />
              </div>

              <div className="relative">
                <label className="block mb-1 font-medium text-gray-700">Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  required
                  className="input w-full bg-gray-100 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-gray-400 rounded-full pr-10"
                />
                <span
                  className="absolute right-5 top-9 text-gray-600 cursor-pointer z-10"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </span>
              </div>

              <div className="text-center">
                <a className="text-sm text-blue-600 hover:underline cursor-pointer">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className="btn btn-neutral hover:bg-slate-700 w-full rounded-full font-semibold"
              >
                Login
              </button>
            </form>

            <GoogleLogin />

            <p className="text-sm text-center text-gray-600 mt-4">
              New to Our Site?{" "}
              <Link to="/register" className="text-blue-600 font-semibold hover:underline">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
