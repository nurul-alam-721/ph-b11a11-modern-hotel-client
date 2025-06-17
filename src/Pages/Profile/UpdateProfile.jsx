import React, { useContext } from "react";
import { AuthContext } from "../../Provider/AuthProvider";
import { updateProfile } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet";

const UpdateProfile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;

    updateProfile(user, {
      displayName: name,
      photoURL: photo,
    })
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Profile Updated!",
          timer: 1500,
          showConfirmButton: false,
        });
        navigate("/profile");
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Update Failed",
          text: error.message,
        });
      });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <Helmet>
        <title>ModernHOTEL | Update-Profile</title>
      </Helmet>
      <div className="bg-blue-50 p-8 rounded-lg shadow-lg w-full max-w-md border">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Update Profile</h2>
          <p className="text-gray-600 mt-2">Modify your account information</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Display Name
            </label>
            <input
              type="text"
              name="name"
              defaultValue={user.displayName}
              className="w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-1 focus:ring-gray-500 focus:border-gray-500 outline-none text-gray-900"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Photo URL
            </label>
            <input
              type="url"
              name="photo"
              defaultValue={user.photoURL}
              className="w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-1 focus:ring-gray-500 focus:border-gray-500 outline-none text-gray-900"
              placeholder="Enter photo URL"
              required
            />
          </div>

          <div className="pt-4 space-y-2">
            <button
              type="submit"
              className="w-full bg-black hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-full"
            >
              Save Changes
            </button>

            <button
              type="button"
              className="w-full border border-gray-300 text-gray-700 hover:bg-gray-100 font-semibold py-3 px-4 rounded-full"
            >
              <Link to={"/profile"}>Back to Profile</Link>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProfile;
