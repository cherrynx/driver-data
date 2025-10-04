import React from "react";
import { useParams, Link } from "react-router-dom";
import { drivers } from "./data";

function DriverDetail() {
  const { id } = useParams();
  const driver = drivers.find((d) => d.id === parseInt(id, 10));

  if (!driver) {
    return (
      <h2 style={{ textAlign: "center", color: "red" }}>
        ไม่พบข้อมูลคนขับ
      </h2>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "20px auto",
        padding: "20px",
        backgroundColor: "#fff3f3",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      }}
    >
      {/* แถวบน: ปุ่มย้อนกลับ + โลโก้ */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        {/* ปุ่มย้อนกลับ */}
        <Link
          to="/"
          style={{
            padding: "10px 18px",
            backgroundColor: "#ed3338",
            color: "#fff",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
        ย้อนกลับ
        </Link>

        {/* โลโก้ */}
        <img
          src="/images/logo.jpg"
          alt="Company Logo"
          style={{ height: "60px", objectFit: "contain" }}
        />
      </div>

      {/* รูปโปรไฟล์ */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <img
          src={driver.photoUrl}
          alt={driver.driverName}
          style={{
            width: "180px",
            height: "180px",
            objectFit: "cover",
            borderRadius: "50%",
            border: "4px solid #ed3338",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          }}
        />
        <h2 style={{ marginTop: "15px", color: "#ed3338" }}>
          {driver.driverName}
        </h2>
        <p style={{ color: "#555", fontSize: "18px" }}>
          🚘 {driver.carPlate} - {driver.carModel}
        </p>
      </div>

      {/* รูปรถ + ข้อมูลส่วนตัว (ข้างกัน) */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "20px",
          marginBottom: "25px",
        }}
      >
        {/* รูปรถ */}
        <div style={{ flex: "1", textAlign: "center" }}>
          <img
            src={driver.carImage}
            alt={driver.driverName + " Car"}
            style={{
              width: "100%",
              maxWidth: "350px",
              height: "auto",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            }}
          />
        </div>

        {/* ข้อมูลส่วนตัว */}
        <div style={{ flex: "1" }}>
          <h3 style={{ color: "#ed3338", marginBottom: "8px" }}>
            📌 ข้อมูลส่วนตัว
          </h3>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              color: "#333",
              lineHeight: "1.8",
            }}
          >
            <li><b>📞 เบอร์โทร:</b> {driver.phoneNumber}</li>
            <li><b>🩸 กรุ๊ปเลือด:</b> {driver.bloodType}</li>
            <li><b>⚕️ โรคประจำตัว:</b> {driver.chronicDiseases}</li>
            <li><b>🚫 แพ้ยา/อาหาร:</b> {driver.allergies}</li>
            <li><b>🏠 ที่อยู่ปัจจุบัน:</b> {driver.addressCurrent}</li>
            <li><b>🗺️ ภูมิลำเนา:</b> {driver.addressId}</li>

            {/* --------- ฟิลด์ใหม่ --------- */}
            <li><b>🆔 รหัสพนักงาน:</b> {driver.employeeId}</li>
            <li><b>🪪 วันหมดอายุบัตรประชาชน:</b> {driver.idCardExpiry}</li>
            <li><b>🚗 เลขที่ใบขับขี่:</b> {driver.licenseNumber}</li>
            <li><b>📄 ประเภทใบขับขี่:</b> {driver.licenseType}</li>
            <li><b>⏳ วันหมดอายุใบขับขี่:</b> {driver.licenseExpiry}</li>
            <li><b>🔧 ยี่ห้อเครื่องยนต์:</b> {driver.engineBrand}</li>
            <li><b>🎨 สีรถ:</b> {driver.carColor}</li>
            <li><b>🛠️ รายละเอียดรถ:</b> {driver.carDetails}</li>
          </ul>
        </div>
      </div>

      {/* เอกสาร */}
      <div style={{ marginBottom: "20px" }}>
        <h3 style={{ color: "#ed3338", marginBottom: "10px" }}>📑 เอกสาร</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <a href={driver.licenseImage} target="_blank" rel="noopener noreferrer" style={docBtn}>ใบขับขี่</a>
          <a href={driver.idCardImage} target="_blank" rel="noopener noreferrer" style={docBtn}>บัตรประชาชน</a>
          <a href={driver.insurancePdf} target="_blank" rel="noopener noreferrer" style={docBtn}>ประกัน</a>
          <a href={driver.taxPdf} target="_blank" rel="noopener noreferrer" style={docBtn}>ภาษี</a>
          <a href={driver.actPdf} target="_blank" rel="noopener noreferrer" style={docBtn}>พ.ร.บ</a>
        </div>
      </div>
    </div>
  );
}

const docBtn = {
  padding: "10px 15px",
  backgroundColor: "#ed3338",
  color: "#fff",
  borderRadius: "8px",
  textDecoration: "none",
  fontWeight: "bold",
  textAlign: "center",
  flex: "1 1 calc(33% - 10px)",
};

export default DriverDetail;
