{/* รูปรถ (ตรงกลาง) + ข้อมูล (อยู่ด้านล่าง) */}
<div
  style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "16px",
    marginBottom: "25px",
  }}
>
  {/* รูปรถอยู่ตรงกลาง */}
  <img
    src={driver.carImage}
    alt={driver.driverName + " Car"}
    style={{
      display: "block",
      margin: "0 auto",
      width: "100%",
      maxWidth: "350px",
      height: "auto",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    }}
  />

  {/* ข้อมูลส่วนตัว + ฟิลด์ใหม่ (ย้ายมาอยู่ใต้รูปรถ) */}
  <div style={{ width: "100%" }}>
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

      {/* ฟิลด์เอกสาร/บัตร/พนักงาน */}
      <li><b>🆔 รหัสพนักงาน:</b> {driver.employeeId}</li>
      <li><b>🪪 วันหมดอายุบัตรประชาชน:</b> {driver.idCardExpiry}</li>
      <li><b>🚗 เลขที่ใบขับขี่:</b> {driver.licenseNumber}</li>
      <li><b>📄 ประเภทใบขับขี่:</b> {driver.licenseType}</li>
      <li><b>⏳ วันหมดอายุใบขับขี่:</b> {driver.licenseExpiry}</li>

      {/* ฟิลด์รถ */}
      <li><b>🔧 ยี่ห้อเครื่องยนต์:</b> {driver.engineBrand}</li>
      <li><b>🎨 สีรถ:</b> {driver.carColor}</li>
      <li><b>🛠️ รายละเอียดรถ:</b> {driver.carDetails}</li>
    </ul>
  </div>
</div>
