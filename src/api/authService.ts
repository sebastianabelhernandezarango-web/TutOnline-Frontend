// src/services/authService.ts
import axios, { AxiosError } from "axios";

const BASE_URL = "https://tutonline-app.up.railway.app/tutonline/auth";

export interface RegisterForm {
  name: string;
  lastname?: string;
  email: string;
  password: string;
  role: "STUDENT" | "TUTOR";
  phone?: string;
  especialidades?: string[];
  bio?: string;
  precio_hora?: number;
  ubicacion?: string;
  experiencia_anios?: number;
  disponibilidad?: unknown; // Podría ser un array de objetos calendario
  tipo_clase?: "VIRTUAL" | "PRESENCIAL" | "AMBOS";
}

export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterResponse {
  message: string;
  user_id: string;
}

export interface LoginResponse {
  token: string;
  user: {
    name: string;
    email: string;
    role: "STUDENT" | "TUTOR";
    [key: string]: unknown; // permite propiedades extra
  };
}

// Registro de usuario
export const registerUser = async (formData: RegisterForm): Promise<RegisterResponse> => {
  try {
    const response = await axios.post<RegisterResponse>(`${BASE_URL}/register`, formData);
    return response.data;
  } catch (error: unknown) {
    if (error instanceof AxiosError && error.response) {
      const data = error.response.data as { error?: string };
      throw new Error(data.error ?? "Error en el registro");
    }
    throw new Error("Error desconocido en el registro");
  }
};

// Login de usuario
export const loginUser = async (formData: LoginForm): Promise<LoginResponse> => {
  try {
    const response = await axios.post<LoginResponse>(`${BASE_URL}/login`, formData);
    return response.data;
  } catch (error: unknown) {
    if (error instanceof AxiosError && error.response) {
      const data = error.response.data as { error?: string };
      throw new Error(data.error ?? "Error en login");
    }
    throw new Error("Error desconocido en login");
  }
};
