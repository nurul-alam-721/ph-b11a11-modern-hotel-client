    import React, { useContext } from "react";
    import registerLottie from "./../../assets/register-lottie.json";
    import { Link } from "react-router";
    import Lottie from "lottie-react";
    import GoogleLogin from "../../Shared/GoogleLogin";
    import { AuthContext } from "../../Provider/AuthProvider";

    const SignUp = () => {
        const {createUser} = useContext(AuthContext);

    const handleRegister = (e) => {
        e.preventDefault();

        e.target.email;
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        console.log(email, password);

        createUser(email, password)
        .then(result=>{
            console.log(result.user);
        })
        .catch(error=>{
            console.log(error);
        })

    };
    return (
        <div className="hero min-h-screen bg-base-200">
        <div className="hero-content flex-col lg:flex-row-reverse gap-10">
            <div className="w-full lg:w-1/2">
            <Lottie
                animationData={registerLottie}
                loop={true}
                className="w-full h-full"
            />
            </div>

            <div className="card w-full max-w-sm bg-base-100 shadow-2xl">
            <div className="card-body">
                <form onSubmit={handleRegister}>
                <h1 className="text-3xl font-bold text-center mb-4">
                    Welcome to Our Site
                </h1>
                <p className="text-xl text-center">
                    Please Register Your Account
                </p>

                <div className="form-control">
                    <label className="label">
                    <span className="label-text font-medium">Email</span>
                    </label>
                    <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="input input-bordered"
                    required
                    />
                </div>

                <div className="form-control mt-4">
                    <label className="label">
                    <span className="label-text font-medium">Password</span>
                    </label>
                    <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="input input-bordered"
                    required
                    />
                </div>

                <div className="form-control mt-4">
                    <button className="btn btn-neutral">Register</button>
                </div>
                </form>

                <GoogleLogin></GoogleLogin>
                
                <p className="text-sm text-center mt-4">
                Already have an account?{" "}
                <Link
                    to="/login"
                    className="text-blue-600 font-semibold link-hover"
                >
                    Login
                </Link>
                </p>
            </div>
            </div>
        </div>
        </div>
    );
    };

    export default SignUp;
