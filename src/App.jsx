import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import DriverList from "./DriverList";
import DriverDetail from "./DriverDetail";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DriverList />} />
        <Route path="/driver/:id" element={<DriverDetail />} />
      </Routes>
    </Router>
  );
}
