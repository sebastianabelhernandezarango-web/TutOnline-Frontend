import axios from "axios";
const BASE = "https://tutonline-app.up.railway.app/tutonline/tutonline";

export const getChatHistory = async (reservationId: string) => {
  const res = await axios.get(`${BASE}/chat/${reservationId}/history`);
  return res.data;
};
