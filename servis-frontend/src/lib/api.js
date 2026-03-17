import axios from "axios";

const API_URL = "http://localhost:3001"; 

export async function getShuttles() {
  try {
    const res = await axios.get(`${API_URL}/shuttle/locations`);
    return res.data.data || [];
  } catch (err) {
    console.error("Shuttle fetch error:", err);
    return [];
  }
}

export async function toggleAttendance(userId) {
  try {
    const res = await axios.post(`${API_URL}/attendance`, { userId });
    return res.data;
  } catch (err) {
    console.error("Attendance error:", err);
    return { error: err.message };
  }
}

  
