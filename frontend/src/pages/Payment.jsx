import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { createPayment, getAllPayments } from "../api/paymentAPI";
import { getAllServiceRecords } from "../api/serviceRecordAPI";

const initialForm = { paymentNumber: "", amountPaid: "", paymentDate: "", serviceRecord: "" };

function Payment() {
  const [form, setForm] = useState(initialForm);
  const [payments, setPayments] = useState([]);
  const [serviceRecords, setServiceRecords] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      const [payRes, recRes] = await Promise.all([getAllPayments(), getAllServiceRecords()]);
      setPayments(payRes.data);
      setServiceRecords(recRes.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(""); setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.paymentNumber || !form.amountPaid || !form.paymentDate || !form.serviceRecord) {
      setError("All fields are required."); return;
    }
    setLoading(true);
    try {
      await createPayment({ ...form, amountPaid: Number(form.amountPaid) });
      setSuccess("Payment saved successfully!");
      setForm(initialForm);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save payment.");
    } finally { setLoading(false); }
  };

  const handlePrintBill = (payment) => {
    setSelectedPayment(payment);
    setTimeout(() => window.print(), 300);
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Navbar />
      <div className="ml-64 w-full p-8">
        <h1 className="text-3xl font-bold text-blue-900 mb-6">Payment</h1>

        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Record Payment</h2>

          {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</div>}
          {success && <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4 text-sm">{success}</div>}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="paymentNumber" value={form.paymentNumber} onChange={handleChange}
              type="text" placeholder="Payment Number"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <input name="amountPaid" value={form.amountPaid} onChange={handleChange}
              type="number" placeholder="Amount Paid (Rwf)"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <input name="paymentDate" value={form.paymentDate} onChange={handleChange}
              type="date"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            <select name="serviceRecord" value={form.serviceRecord} onChange={handleChange}
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400">
              <option value="">-- Select Service Record --</option>
              {serviceRecords.map((r) => (
                <option key={r._id} value={r._id}>
                  {r.recordNumber} - {r.car?.plateNumber} ({r.service?.serviceName})
                </option>
              ))}
            </select>

            <button type="submit" disabled={loading}
              className="bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-lg font-bold col-span-1 md:col-span-2 transition-colors disabled:opacity-60">
              {loading ? "Saving..." : "Save Payment"}
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg overflow-x-auto">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Payment List ({payments.length})</h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="p-3 text-left">Payment #</th>
                <th className="p-3 text-left">Car Plate</th>
                <th className="p-3 text-left">Service</th>
                <th className="p-3 text-left">Amount (Rwf)</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Bill</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr><td colSpan="6" className="p-4 text-center text-gray-400">No payments yet.</td></tr>
              ) : (
                payments.map((p) => (
                  <tr key={p._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{p.paymentNumber}</td>
                    <td className="p-3">{p.serviceRecord?.car?.plateNumber}</td>
                    <td className="p-3">{p.serviceRecord?.service?.serviceName}</td>
                    <td className="p-3">{p.amountPaid.toLocaleString()}</td>
                    <td className="p-3">{new Date(p.paymentDate).toLocaleDateString()}</td>
                    <td className="p-3">
                      <button onClick={() => handlePrintBill(p)}
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm transition-colors">
                        Print Bill
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Printable Bill - hidden on screen, visible on print */}
        {selectedPayment && (
          <div className="hidden print:block p-10 font-sans">
            <div className="border-2 border-blue-900 p-8 max-w-lg mx-auto">
              <h1 className="text-3xl font-bold text-center text-blue-900 mb-2">SmartPark Garage</h1>
              <p className="text-center text-gray-600 mb-1">Rubavu District, Western Province, Rwanda</p>
              <hr className="my-4 border-blue-900" />
              <h2 className="text-xl font-bold text-center mb-6">PAYMENT RECEIPT</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="font-semibold">Payment Number:</span>
                  <span>{selectedPayment.paymentNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Date:</span>
                  <span>{new Date(selectedPayment.paymentDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Car Plate:</span>
                  <span>{selectedPayment.serviceRecord?.car?.plateNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Car Model:</span>
                  <span>{selectedPayment.serviceRecord?.car?.model}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Driver Phone:</span>
                  <span>{selectedPayment.serviceRecord?.car?.driverPhone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Mechanic:</span>
                  <span>{selectedPayment.serviceRecord?.car?.mechanicName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Service:</span>
                  <span>{selectedPayment.serviceRecord?.service?.serviceName}</span>
                </div>
                <hr className="border-blue-900 my-3" />
                <div className="flex justify-between text-lg font-bold">
                  <span>TOTAL AMOUNT PAID:</span>
                  <span>{selectedPayment.amountPaid.toLocaleString()} Rwf</span>
                </div>
              </div>

              <p className="text-center text-gray-500 text-xs mt-8">Thank you for choosing SmartPark Garage</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Payment;
