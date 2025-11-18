import api from "./api";

export const getAllTutors = async () => {
  const { data } = await api.get("/tutors");
  return data;
};

export const searchTutors = async (filters: any) => {
  const { data } = await api.get("/tutors/search", {
    params: filters,
  });
  return data;
};
