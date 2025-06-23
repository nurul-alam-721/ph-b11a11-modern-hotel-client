// MyBookingsTable.jsx
import React, { useMemo, useState } from "react";
import { useReactTable, getCoreRowModel, flexRender } from "@tanstack/react-table";
import Swal from "sweetalert2";
import { FaCalendarAlt, FaStar, FaTimes } from "react-icons/fa";
import { Helmet } from "react-helmet";
import UpdateBookingModal from "./UpdateBookingModal";
import HotelReviewModal from "./HotelReviewModal";
import axios from "axios";
import { useNavigate } from "react-router";

const MyBookingsTable = ({ bookingsData, setBookings, isLoading }) => {
  const [modalType, setModalType] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const navigate = useNavigate();

  const parseDDMMYYYY = (dateString) => {
    const [day, month, year] = dateString.split('-').map(Number);
    return new Date(year, month - 1, day);
  };

  const formatToDDMMYYYY = (date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const canCancelBooking = (bookingDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const booking = parseDDMMYYYY(bookingDate);
    booking.setHours(0, 0, 0, 0);
    const diffTime = booking.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 1;
  };

  const handleCancel = (id, bookingDate) => {
    if (!canCancelBooking(bookingDate)) {
      Swal.fire({
        icon: "error",
        title: "Cancellation Not Allowed",
        html: `
          <div style="text-align:left">
            You can only cancel bookings <b>at least 1 full day before</b> the booked date.<br/><br/>
            <b>Today:</b> <span style="font-weight:600">${formatToDDMMYYYY(new Date())}</span><br/>
            <b>Booking Date:</b> <span style="font-weight:600">${bookingDate}</span>
          </div>
        `,
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    Swal.fire({
      title: "Cancel this booking?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it!",
      cancelButtonText: "No, keep it",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`https://modern-hotel-server-seven.vercel.app/bookings/${id}`)
          .then((res) => {
            if (res.data.deletedCount) {
              setBookings((prev) => prev.filter((b) => b._id !== id));
              Swal.fire({
                title: "Cancelled!",
                text: "Your booking was cancelled.",
                icon: "success",
                confirmButtonColor: "#3085d6",
              });
            }
          })
          .catch(() => {
            Swal.fire({
              icon: "error",
              title: "Error",
              text: "Failed to cancel booking. Please try again.",
              confirmButtonColor: "#3085d6",
            });
          });
      }
    });
  };

  const handleModal = (type, booking) => {
    setSelectedBooking(booking);
    setModalType(type);
  };

  const handleUpdateSuccess = (id, newDate) => {
    setBookings((prev) =>
      prev.map((b) => (b._id === id ? { ...b, date: newDate } : b))
    );
  };

 const columns = useMemo(
  () => [
    {
      header: "Image",
      accessorKey: "image",
      cell: (info) => (
        <img
          src={info.getValue()}
          alt="hotel"
          className="w-20 h-14 object-cover rounded"
        />
      ),
    },
    {
      header: "Hotel Name",
      accessorKey: "name",
      cell: ({ row }) => {
        const booking = row.original;
        return (
          <span
            onClick={(e) => {
              e.stopPropagation(); // Prevent row click
              navigate(`/roomDetails/${booking.roomId}`);
            }}
            className="text-indigo-600 font-semibold hover:underline hover:text-indigo-800 transition duration-300 cursor-pointer"
          >
            {booking.name}
          </span>
        );
      },
    },
    {
      header: "Date",
      accessorKey: "date",
    },
    {
      header: "Price",
      accessorKey: "price",
      cell: (info) => `BDT ${info.getValue()}`,
    },
    {
      header: "Actions",
      accessorKey: "actions",
      cell: ({ row }) => {
        const booking = row.original;
        return (
          <div className="flex flex-col md:flex-row gap-1 whitespace-nowrap items-center">
            <button
              onClick={() => handleModal("update", booking)}
              className="bg-green-600 hover:bg-blue-700 text-white text-xs px-3 py-1 rounded flex items-center gap-1"
            >
              <FaCalendarAlt /> Update
            </button>
            <button
              onClick={() => handleModal("review", booking)}
              className="bg-purple-600 hover:bg-purple-700 text-white text-xs px-3 py-1 rounded flex items-center gap-1"
            >
              <FaStar className="text-yellow-300" /> Review
            </button>
            <button
              onClick={() => handleCancel(booking._id, booking.date)}
              className="bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1 rounded flex items-center gap-1"
            >
              <FaTimes /> Cancel
            </button>
          </div>
        );
      },
    },
  ],
  []
);


  const table = useReactTable({
    data: bookingsData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <Helmet>
        <title>ModernHOTEL | My-Bookings</title>
      </Helmet>
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        My Bookings
      </h1>

      {isLoading ? (
        <div className="text-black text-xl font-semibold my-16 text-center">
          Loading Your Bookings...
        </div>
      ) : bookingsData.length === 0 ? (
        <p className="text-center max-w-xl mx-auto text-gray-800 text-xl border border-slate-300 px-12 py-12 rounded-4xl">
          You have no bookings yet.
        </p>
      ) : (
        <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
          <table className="min-w-full table-auto bg-white rounded-lg overflow-hidden">
            <thead className="bg-black text-white font-semibold text-sm">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="p-3 uppercase tracking-wide">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
           <tbody>
  {table.getRowModel().rows.map((row, i) => {
    const booking = row.original;
    return (
      <tr
        key={row.id}
        onClick={() => navigate(`/roomDetails/${booking.roomId}`)}
        className={`cursor-pointer ${
          i % 2 === 0 ? "bg-gray-50" : "bg-gray-100"
        } hover:bg-indigo-50 transition`}
      >
        {row.getVisibleCells().map((cell) => (
          <td key={cell.id} className="p-4 text-gray-800 font-semibold">
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </td>
        ))}
      </tr>
    );
  })}
</tbody>

          </table>
        </div>
      )}

      {modalType === "update" && selectedBooking && (
        <UpdateBookingModal
          isOpen={true}
          onRequestClose={() => setModalType(null)}
          booking={selectedBooking}
          onUpdateSuccess={handleUpdateSuccess}
        />
      )}

      {modalType === "review" && selectedBooking && (
        <HotelReviewModal
          isOpen={true}
          onRequestClose={() => setModalType(null)}
          booking={selectedBooking}
        />
      )}
    </div>
  );
};

export default MyBookingsTable;