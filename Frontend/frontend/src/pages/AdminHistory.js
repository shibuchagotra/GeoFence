import { useEffect, useState } from "react";
import API from "../axiosConfig";

const hours = [9, 10, 11, 12, 14, 15, 16];

const convertTo12Hour = (h) => {
  const period = h < 12 || h === 24 ? "AM" : "PM";
  let h12 = h % 12;
  if (h12 === 0) h12 = 12;
  return `${h12} ${period}`;
};

function AdminMatrix() {
  const [data, setData] = useState([]);
  const [date, setDate] = useState("");

  const fetchData = async (selectedDate) => {
    try {
      const res = await API.get(`/attendance/admin/matrix?date=${selectedDate}`);
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setDate(today);
    fetchData(today);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 Admin Attendance Matrix</h2>

      <input
        type="date"
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          fetchData(e.target.value);
        }}
      />

      <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Name</th>
            {hours.map((h) => (
              <th key={h}>{convertTo12Hour(h)}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              <td>{row.name}</td>
              {hours.map((h) => (
                <td key={h}>
                  {row.hours[convertTo12Hour(h)] === "P" ? "✅" : "❌"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminMatrix;