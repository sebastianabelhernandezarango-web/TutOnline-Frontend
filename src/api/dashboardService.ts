import axios from "axios";

const BASE = "https://tutonline-app.up.railway.app/tutonline";

// Dashboard estudiante
export const getStudentDashboard = async (studentId: string) => {
  const res = await axios.get(`${BASE}/dashboard/student/${studentId}`);
  return res.data;
};

// Dashboard tutor
export const getTutorDashboard = async (tutorId: string) => {
  const res = await axios.get(`${BASE}/dashboard/tutor/${tutorId}`);
  return res.data;
};

// Tutores sugeridos
export const getSuggestedTutors = async (limit = 5) => {
  const res = await axios.get(`${BASE}/tutors-extras/suggested?limit=${limit}`);
  return res.data;
};

// Seguir a un tutor
export const followTutor = async (user_id: string, tutor_id: string) => {
  const res = await axios.post(`${BASE}/tutors-extras/follow`, { user_id, tutor_id });
  return res.data;
};
