import React, { use } from "react";
import loginLottie from "./../../assets/login-lottie.json";
import { Link, useLocation, useNavigate } from "react-router";
import Lottie from "lottie-react";
import GoogleLogin from "../../Shared/GoogleLogin";
import { AuthContext } from "../../Provider/AuthProvider";

const Login = () => {
    const {loginUser, setUser} = use(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogin = (e) =>{
        e.preventDefault();

        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        loginUser(email, password)
        .then(result=>{
            setUser(result.user);
            console.log(result.user);
            navigate(location.state || '/');
            form.reset();
        })
        .catch(error=>{
            console.log(error);
        })
    }
  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content flex-col lg:flex-row-reverse gap-10">
        
        <div className="w-full lg:w-1/2">
          <Lottie animationData={loginLottie} loop={true} className="w-full h-full" />
        </div>

        <div className="card w-full max-w-sm bg-base-100 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleLogin}>
              <h1 className="text-3xl font-bold text-center mb-4">
                Welcome to Our Site
              </h1>
              <p className="text-xl text-center">
                Please Login Your Account
              </p>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Email</span>
                </label>
                <input type="email" name="email" placeholder="Email" className="input input-bordered" required />
              </div>

              <div className="form-control mt-4">
                <label className="label">
                  <span className="label-text font-medium">Password</span>
                </label>
                <input name="password" type="password" placeholder="Password" className="input input-bordered" required />
              </div>

              <label className="label mt-2">
                <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
              </label>

              <div className="form-control mt-4">
                <button className="btn btn-neutral">Login</button>
              </div>
            </form>

              <GoogleLogin></GoogleLogin>

            <p className="text-sm text-center mt-4">
              New to Our Site?{" "}
              <Link to="/register" className="text-blue-600 font-semibold link-hover">Register</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
