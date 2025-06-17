import React, { useContext } from "react";
import { AuthContext } from "../../Provider/AuthProvider";
import { Cross } from "lucide-react";
import { FcOk } from "react-icons/fc";
import { Link } from "react-router";
import { Helmet } from "react-helmet";

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <Helmet>
        <title>ModernHOTEL | Profile</title>
      </Helmet>
      <div className="max-w-2xl mx-auto">
        <div className="bg-blue-50 rounded-2xl shadow-xl overflow-hidden relative">
          <div className="flex justify-center mt-8">
            <img
              src={user.photoURL}
              alt="Profile"
              className="w-40 h-40 rounded-full border-4 border-white object-cover shadow-lg"
            />
          </div>
          <div className="pt-6 pb-8 px-8">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">{user.displayName}</h1>
                <p className="text-gray-600 text-sm mt-1">
                  Email: <span className="font-medium">{user.email}</span>
                </p>
              </div>
              <button className="bg-black hover:bg-gray-700 text-white px-5 py-2 rounded-full font-medium shadow transition duration-200">
               <Link to="/updateProfile">Update Profile</Link>
              </button>
            </div>
            <div className="border-t pt-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Account Information</h2>
              <div className="space-y-4 text-sm text-gray-700">

                <div className="flex justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">User ID</p>
                    <p className="text-xs text-gray-500">Unique identifier</p>
                  </div>
                  <p className="max-w-sm text-right break-words">{user.uid}</p>
                </div>

                <div className="flex justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">Account Created</p>
                    <p className="text-xs text-gray-500">Member since</p>
                  </div>
                  <p>{new Date(user.metadata.creationTime).toLocaleDateString()}</p>
                </div>

                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">Last Sign-In</p>
                    <p className="text-xs text-gray-500">Recent activity</p>
                  </div>
                  <p>{new Date(user.metadata.lastSignInTime).toLocaleDateString()}</p>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="mt-6 pt-6 border-t flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="font-medium text-gray-700">Active Account</span>
              </div>
              <div className="text-gray-500">
                {
                    user.emailVerified === false ? <span className="text-red-600 font-bold">Not Verified</span> : <span className="text-green-500 font-semibold">Verified</span>
                }
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
