import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getDailyReport } from "../api/paymentAPI";

function Reports() {
  const [date, setDate] = useState(new Date().toISOString().substring(0, 10));
  const [report, setReport] = useState({ payments: [], totalAmount: 0 });
  const [loading, setLoading] = useState(false);

  const fetchReport = async () => {
    setLoading(true);
    try {
      const res = await getDailyReport(date);
      setReport(res.data);
    } catch (err) {
      console.error("Failed to fetch report", err);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchReport(); }, [date]);

  const handlePrint = () => window.print();

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Navbar />
      <div className="ml-64 w-full p-8">
        <h1 className="text-3xl font-bold text-blue-900 mb-6">Daily Reports</h1>

        <div className="bg-white p-6 rounded-2xl shadow-lg mb-6 print:hidden">
          <div className="flex items-center gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Select Date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />
            </div>
            <button onClick={handlePrint}
              className="mt-5 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold transition-colors">
              Print Report
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg overflow-x-auto">
          {/* Report Header - visible on print */}
          <div className="print:block mb-4">
            <h2 className="text-xl font-bold text-center text-blue-900 print:block hidden">
              SmartPark Garage - Daily Payment Report
            </h2>
            <p className="text-center text-gray-600 print:block hidden">
              Date: {new Date(date).toLocaleDateString("en-RW", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>

          <h2 className="text-lg font-semibold text-gray-700 mb-4 print:hidden">
            Report for {new Date(date).toLocaleDateString("en-RW", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </h2>

          {loading ? (
            <p className="text-center text-gray-400 py-8">Loading...</p>
          ) : (
            <>
              <table className="w-full border-collapse mb-4">
                <thead>
                  <tr className="bg-blue-900 text-white">
                    <th className="p-3 text-left">Payment #</th>
                    <th className="p-3 text-left">Car Plate</th>
                    <th className="p-3 text-left">Service</th>
                    <th className="p-3 text-left">Mechanic</th>
                    <th className="p-3 text-left">Amount (Rwf)</th>
                  </tr>
                </thead>
                <tbody>
                  {report.payments.length === 0 ? (
                    <tr><td colSpan="5" className="p-4 text-center text-gray-400">No payments recorded for this date.</td></tr>
                  ) : (
                    report.payments.map((p) => (
                      <tr key={p._id} className="border-b hover:bg-gray-50">
                        <td className="p-3">{p.paymentNumber}</td>
                        <td className="p-3">{p.serviceRecord?.car?.plateNumber}</td>
                        <td className="p-3">{p.serviceRecord?.service?.serviceName}</td>
                        <td className="p-3">{p.serviceRecord?.car?.mechanicName}</td>
                        <td className="p-3">{p.amountPaid.toLocaleString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
                <tfoot>
                  <tr className="bg-blue-50 font-bold">
                    <td colSpan="4" className="p-3 text-right">TOTAL:</td>
                    <td className="p-3 text-blue-900">{report.totalAmount.toLocaleString()} Rwf</td>
                  </tr>
                </tfoot>
              </table>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Reports;
