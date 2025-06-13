import React, { useContext, useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import axios from "axios";
import { AuthContext } from "../../Provider/AuthProvider";
import Swal from "sweetalert2";
import UpdateBookingModal from "./UpdateBookingModal";
import HotelReviewModal from "./HotelReviewModal";
import { FaCalendarAlt, FaStar, FaTimes } from "react-icons/fa";

const MyBookings = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalType, setModalType] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/bookings?email=${user.email}`)
      .then((res) => setBookings(res.data))
      .catch(() => Swal.fire("Error", "Failed to fetch bookings", "error"))
      .finally(() => setLoading(false));
  }, [user]);

  const handleCancel = (id) => {
    Swal.fire({
      title: "Cancel this booking?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`http://localhost:3000/bookings/${id}`).then((res) => {
          if (res.data.deletedCount) {
            setBookings((prev) => prev.filter((b) => b._id !== id));
            Swal.fire(
              "Cancelled!",
              "Your booking has been cancelled.",
              "success"
            );
          }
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
      },
      {
        header: "Date",
        accessorKey: "date",
      },
      {
        header: "Price",
        accessorKey: "price",
        cell: (info) => `$${info.getValue()}`,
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
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1 rounded flex items-center gap-1"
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
                onClick={() => handleCancel(booking._id)}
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
    data: bookings,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (loading)
    return (
      <div className="text-center text-green-600 my-20 text-xl">
        Loading your bookings.....
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        My Bookings
      </h1>

      {bookings.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          You have no bookings yet.
        </p>
      ) : (
        <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
          <table
            className="min-w-full table-auto bg-white rounded-lg overflow-hidden"
            style={{ tableLayout: "auto" }}
          >
            <thead className="bg-black text-white font-semibold text-sm">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    const isActions = header.id.includes("actions");
                    return (
                      <th
                        key={header.id}
                        className={`p-3 uppercase tracking-wide ${
                          isActions
                            ? "text-center whitespace-nowrap"
                            : "text-left"
                        }`}
                        style={{
                          userSelect: "none",
                          width: isActions ? "1%" : undefined,
                          whiteSpace: isActions ? "nowrap" : undefined,
                        }}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>

            <tbody>
              {table.getRowModel().rows.map((row, i) => (
                <tr
                  key={row.id}
                  className={`transition-colors duration-300 ${
                    i % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-indigo-50 cursor-pointer`}
                >
                  {row.getVisibleCells().map((cell) => {
                    const isActions = cell.column.id === "actions";
                    return (
                      <td
                        key={cell.id}
                        className={`p-4 text-gray-700 border-b border-gray-200 rounded-sm ${
                          isActions ? "whitespace-nowrap" : ""
                        }`}
                        style={{
                          width: isActions ? "1%" : undefined,
                          whiteSpace: isActions ? "nowrap" : undefined,
                        }}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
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

export default MyBookings;
