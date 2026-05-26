import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { createCar, getAllCars } from "../api/carAPI";

const initialForm = {
  plateNumber: "",
  type: "",
  model: "",
  manufacturingYear: "",
  driverPhone: "",
  mechanicName: "",
};

function Car() {
  const [form, setForm] = useState(initialForm);
  const [cars, setCars] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchCars = async () => {
    try {
      const res = await getAllCars();
      setCars(res.data);
    } catch (err) {
      console.error("Failed to fetch cars", err);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { plateNumber, type, model, manufacturingYear, driverPhone, mechanicName } = form;
    if (!plateNumber || !type || !model || !manufacturingYear || !driverPhone || !mechanicName) {
      setError("All fields are required.");
      return;
    }
    setLoading(true);
    try {
      await createCar({ ...form, manufacturingYear: Number(form.manufacturingYear) });
      setSuccess("Car saved successfully!");
      setForm(initialForm);
      fetchCars();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save car.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Navbar />
      <div className="ml-64 w-full p-8">
        <h1 className="text-3xl font-bold text-blue-900 mb-6">Car Management</h1>

        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Add New Car</h2>

          {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</div>}
          {success && <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4 text-sm">{success}</div>}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="plateNumber" value={form.plateNumber} onChange={handleChange}
              type="text" placeholder="Plate Number"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <input name="type" value={form.type} onChange={handleChange}
              type="text" placeholder="Car Type (e.g. Toyota)"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <input name="model" value={form.model} onChange={handleChange}
              type="text" placeholder="Model (e.g. Corolla)"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <input name="manufacturingYear" value={form.manufacturingYear} onChange={handleChange}
              type="number" placeholder="Manufacturing Year"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <input name="driverPhone" value={form.driverPhone} onChange={handleChange}
              type="text" placeholder="Driver Phone"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <input name="mechanicName" value={form.mechanicName} onChange={handleChange}
              type="text" placeholder="Mechanic Name"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <button type="submit" disabled={loading}
              className="bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-lg font-bold col-span-1 md:col-span-2 transition-colors disabled:opacity-60">
              {loading ? "Saving..." : "Save Car"}
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg overflow-x-auto">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Registered Cars ({cars.length})</h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="p-3 text-left">Plate</th>
                <th className="p-3 text-left">Type</th>
                <th className="p-3 text-left">Model</th>
                <th className="p-3 text-left">Year</th>
                <th className="p-3 text-left">Phone</th>
                <th className="p-3 text-left">Mechanic</th>
              </tr>
            </thead>
            <tbody>
              {cars.length === 0 ? (
                <tr><td colSpan="6" className="p-4 text-center text-gray-400">No cars registered yet.</td></tr>
              ) : (
                cars.map((car) => (
                  <tr key={car._id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="p-3">{car.plateNumber}</td>
                    <td className="p-3">{car.type}</td>
                    <td className="p-3">{car.model}</td>
                    <td className="p-3">{car.manufacturingYear}</td>
                    <td className="p-3">{car.driverPhone}</td>
                    <td className="p-3">{car.mechanicName}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Car;
