import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { createService, getAllServices } from "../api/servicesAPI";

const initialForm = { serviceCode: "", serviceName: "", servicePrice: "" };

function Services() {
  const [form, setForm] = useState(initialForm);
  const [services, setServices] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchServices = async () => {
    try {
      const res = await getAllServices();
      setServices(res.data);
    } catch (err) {
      console.error("Failed to fetch services", err);
    }
  };

  useEffect(() => { fetchServices(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(""); setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.serviceCode || !form.serviceName || !form.servicePrice) {
      setError("All fields are required."); return;
    }
    setLoading(true);
    try {
      await createService({ ...form, servicePrice: Number(form.servicePrice) });
      setSuccess("Service saved successfully!");
      setForm(initialForm);
      fetchServices();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save service.");
    } finally { setLoading(false); }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Navbar />
      <div className="ml-64 w-full p-8">
        <h1 className="text-3xl font-bold text-blue-900 mb-6">Services</h1>

        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Add New Service</h2>

          {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</div>}
          {success && <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4 text-sm">{success}</div>}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="serviceCode" value={form.serviceCode} onChange={handleChange}
              type="text" placeholder="Service Code (e.g. SVC001)"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <input name="serviceName" value={form.serviceName} onChange={handleChange}
              type="text" placeholder="Service Name"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <input name="servicePrice" value={form.servicePrice} onChange={handleChange}
              type="number" placeholder="Service Price (Rwf)"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <button type="submit" disabled={loading}
              className="bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-lg font-bold transition-colors disabled:opacity-60">
              {loading ? "Saving..." : "Save Service"}
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg overflow-x-auto">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Service List ({services.length})</h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="p-3 text-left">Code</th>
                <th className="p-3 text-left">Service Name</th>
                <th className="p-3 text-left">Price (Rwf)</th>
              </tr>
            </thead>
            <tbody>
              {services.length === 0 ? (
                <tr><td colSpan="3" className="p-4 text-center text-gray-400">No services added yet.</td></tr>
              ) : (
                services.map((s) => (
                  <tr key={s._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{s.serviceCode}</td>
                    <td className="p-3">{s.serviceName}</td>
                    <td className="p-3">{s.servicePrice.toLocaleString()}</td>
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

export default Services;
