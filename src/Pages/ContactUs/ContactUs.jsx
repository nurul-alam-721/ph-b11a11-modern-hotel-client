import React, { useContext, useState } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../../Provider/AuthProvider";
import { Helmet } from "react-helmet";

const ContactUs = () => {
  const { user } = useContext(AuthContext);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Attempting to send message:", {
        name: user?.displayName,
        email: user?.email,
        message: message,
      });

      await new Promise(resolve => setTimeout(resolve, 1500));

      Swal.fire({
        icon: "success",
        title: "Message Sent Successfully!",
        text: "Thank you for reaching out to us. We will get back to you as soon as possible.",
        confirmButtonColor: "#2563EB",
      });
      setMessage("");
    } catch (error) {
      console.error("Failed to submit contact form:", error);
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: "There was an issue sending your message. Please try again later or contact us directly.",
        confirmButtonColor: "#EF4444",
      });
    }
  };

  return (
    <div className="min-h-screen py-16 px-6 md:px-12 bg-gray-50">
      <Helmet>
        <title>Contact Us | ModernHOTEL</title>
      </Helmet>

      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-lg p-10 md:p-16 border border-gray-200">
        <h2 className="text-5xl font-extrabold text-center text-gray-900 mb-12">
          <span className="text-blue-600">Connect</span> With Us
        </h2>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-gray-800 border-b-2 border-blue-500 pb-3 mb-4">Our Information</h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              Modern Hotel Headquarters
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              123 Luxury Avenue, Dhaka, Bangladesh
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              <strong>Email:</strong>{" "}
              <a href="mailto:support@modernhotel.com" className="text-blue-600 hover:underline">
                support@modernhotel.com
              </a>
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              <strong>Phone:</strong>{" "}
              <a href="tel:+8801234567890" className="text-blue-600 hover:underline">
                +880 1234 567890
              </a>
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              <strong>Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM (GMT+6)
            </p>
          </div>

          <form className="space-y-8" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                defaultValue={user?.displayName || ""}
                readOnly
                required
                className="w-full rounded-lg border border-gray-300 px-5 py-3 text-gray-900 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-300 transition duration-200 ease-in-out bg-gray-100 cursor-not-allowed"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Your Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="your.email@example.com"
                defaultValue={user?.email || ""}
                readOnly
                required
                className="w-full rounded-lg border border-gray-300 px-5 py-3 text-gray-900 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-300 transition duration-200 ease-in-out bg-gray-100 cursor-not-allowed"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Write your message here..."
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-5 py-3 text-gray-900 placeholder-gray-400 shadow-sm resize-y focus:border-blue-500 focus:ring-2 focus:ring-blue-300 transition duration-200 ease-in-out"
              ></textarea>
            </div>

            <button
              type="submit"
              className={` bg-black text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-slate-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition duration-200 ease-in-out`}> Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;