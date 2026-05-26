import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getAllCars } from "../api/carAPI";
import { getAllServices } from "../api/servicesAPI";
import {
  createServiceRecord,
  getAllServiceRecords,
  updateServiceRecord,
  deleteServiceRecord,
} from "../api/serviceRecordAPI";

const initialForm = { recordNumber: "", serviceDate: "", car: "", service: "" };

function ServiceRecord() {
  const [form, setForm] = useState(initialForm);
  const [records, setRecords] = useState([]);
  const [cars, setCars] = useState([]);
  const [services, setServices] = useState([]);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchAll = async () => {
    try {
      const [recRes, carRes, svcRes] = await Promise.all([
        getAllServiceRecords(),
        getAllCars(),
        getAllServices(),
      ]);
      setRecords(recRes.data);
      setCars(carRes.data);
      setServices(svcRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(""); setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.recordNumber || !form.serviceDate || !form.car || !form.service) {
      setError("All fields are required."); return;
    }
    setLoading(true);
    try {
      if (editId) {
        await updateServiceRecord(editId, form);
        setSuccess("Service record updated successfully!");
        setEditId(null);
      } else {
        await createServiceRecord(form);
        setSuccess("Service record saved successfully!");
      }
      setForm(initialForm);
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || "Operation failed.");
    } finally { setLoading(false); }
  };

  const handleEdit = (record) => {
    setEditId(record._id);
    setForm({
      recordNumber: record.recordNumber,
      serviceDate: record.serviceDate?.substring(0, 10),
      car: record.car?._id || "",
      service: record.service?._id || "",
    });
    setError(""); setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      await deleteServiceRecord(id);
      setSuccess("Record deleted successfully!");
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || "Delete failed.");
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setForm(initialForm);
    setError(""); setSuccess("");
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Navbar />
      <div className="ml-64 w-full p-8">
        <h1 className="text-3xl font-bold text-blue-900 mb-6">Service Record</h1>

        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            {editId ? "Edit Service Record" : "Add Service Record"}
          </h2>

          {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</div>}
          {success && <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4 text-sm">{success}</div>}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="recordNumber" value={form.recordNumber} onChange={handleChange}
              type="text" placeholder="Record Number"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <input name="serviceDate" value={form.serviceDate} onChange={handleChange}
              type="date"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <select name="car" value={form.car} onChange={handleChange}
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400">
              <option value="">-- Select Car --</option>
              {cars.map((c) => (
                <option key={c._id} value={c._id}>{c.plateNumber} - {c.model}</option>
              ))}
            </select>

            <select name="service" value={form.service} onChange={handleChange}
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400">
              <option value="">-- Select Service --</option>
              {services.map((s) => (
                <option key={s._id} value={s._id}>{s.serviceName} ({s.servicePrice.toLocaleString()} Rwf)</option>
              ))}
            </select>

            <div className="col-span-1 md:col-span-2 flex gap-3">
              <button type="submit" disabled={loading}
                className="flex-1 bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-lg font-bold transition-colors disabled:opacity-60">
                {loading ? "Saving..." : editId ? "Update Record" : "Save Record"}
              </button>
              {editId && (
                <button type="button" onClick={handleCancel}
                  className="flex-1 bg-gray-400 hover:bg-gray-500 text-white p-3 rounded-lg font-bold transition-colors">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg overflow-x-auto">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Service Records ({records.length})</h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="p-3 text-left">Record #</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Car Plate</th>
                <th className="p-3 text-left">Service</th>
                <th className="p-3 text-left">Price (Rwf)</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr><td colSpan="6" className="p-4 text-center text-gray-400">No records yet.</td></tr>
              ) : (
                records.map((r) => (
                  <tr key={r._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{r.recordNumber}</td>
                    <td className="p-3">{new Date(r.serviceDate).toLocaleDateString()}</td>
                    <td className="p-3">{r.car?.plateNumber}</td>
                    <td className="p-3">{r.service?.serviceName}</td>
                    <td className="p-3">{r.service?.servicePrice?.toLocaleString()}</td>
                    <td className="p-3 flex gap-2">
                      <button onClick={() => handleEdit(r)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg text-sm transition-colors">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(r._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm transition-colors">
                        Delete
                      </button>
                    </td>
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

export default ServiceRecord;
