import { useEffect, useState } from "react";
import API from "../axiosConfig";

const hours = [9, 10, 11, 12, 14, 15, 16];

const convertTo12Hour = (h) => {
  const period = h < 12 || h === 24 ? "AM" : "PM";
  let h12 = h % 12;
  if (h12 === 0) h12 = 12;
  return `${h12} ${period}`;
};

function UserMatrix() {
  const [data, setData] = useState(null);
  const [date, setDate] = useState("");

  const fetchData = async (selectedDate) => {
    try {
      const res = await API.get(`/attendance/user/matrix?date=${selectedDate}`);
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
      <h2>📊 My Attendance</h2>

      <input
        type="date"
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          fetchData(e.target.value);
        }}
      />

      {data && (
        <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
          <thead>
            <tr>
              <th>Date</th>
              {hours.map((h) => (
                <th key={h}>{convertTo12Hour(h)}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>{data.date}</td>
              {hours.map((h) => (
                <td key={h}>
                  {data.hours[convertTo12Hour(h)] === "P" ? "✅" : "❌"}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UserMatrix;