export type UserRole = "STUDENT" | "TUTOR";

export interface User {
  name: string;
  id: string;
  email: string;
  role: UserRole;
  [key: string]: unknown;
}
