import React from "react";
import { Link } from "react-router-dom";
import { drivers } from "./data";  // ✅ ต้องเป็น named import
import "./DriverList.css";

function DriverList() {
  return (
    
    <div className="driver-list-container">
      <h1 className="driver-list-title">🚗 Driver Data</h1>
      <div className="driver-cards">
        {drivers.map((driver) => (
          <div key={driver.id} className="driver-card">
            <img src={driver.photoUrl} alt={driver.driverName} className="driver-photo" />
            <h2>{driver.driverName}</h2>
            <p>{driver.carPlate}</p>
            <Link to={`/driver/${driver.id}`} className="detail-button">
              ดูรายละเอียด
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DriverList;
