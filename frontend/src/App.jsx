import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Car from "./pages/Car";
import Services from "./pages/Services";
import ServiceRecord from "./pages/ServiceRecord";
import Payment from "./pages/Payment";
import Reports from "./pages/Reports";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/car" element={<Car />} />
        <Route path="/services" element={<Services />} />
        <Route path="/service-record" element={<ServiceRecord />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
