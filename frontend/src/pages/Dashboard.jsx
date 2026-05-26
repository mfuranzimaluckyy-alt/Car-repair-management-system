import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getAllCars } from "../api/carAPI";
import { getAllServices } from "../api/servicesAPI";
import { getAllPayments } from "../api/paymentAPI";

function Dashboard() {
  const [stats, setStats] = useState({ cars: 0, services: 0, totalPayments: 0 });
  const username = localStorage.getItem("username") || "User";

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [carsRes, servicesRes, paymentsRes] = await Promise.all([
          getAllCars(),
          getAllServices(),
          getAllPayments(),
        ]);
        const total = paymentsRes.data.reduce((sum, p) => sum + p.amountPaid, 0);
        setStats({
          cars: carsRes.data.length,
          services: servicesRes.data.length,
          totalPayments: total,
        });
      } catch (err) {
        console.error("Failed to fetch stats", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Navbar />
      <div className="ml-64 w-full p-8">
        <h1 className="text-4xl font-bold text-blue-900 mb-2">Dashboard</h1>
        <p className="text-gray-500 mb-8">Welcome back, <span className="font-semibold text-blue-700">{username}</span></p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-blue-500">
            <h2 className="text-lg font-semibold text-gray-600">Total Cars</h2>
            <p className="text-4xl font-bold text-blue-600 mt-3">{stats.cars}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-green-500">
            <h2 className="text-lg font-semibold text-gray-600">Services</h2>
            <p className="text-4xl font-bold text-green-600 mt-3">{stats.services}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-yellow-500">
            <h2 className="text-lg font-semibold text-gray-600">Total Payments</h2>
            <p className="text-2xl font-bold text-yellow-600 mt-3">
              {stats.totalPayments.toLocaleString()} Rwf
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
