import { useEffect, useState } from "react";
import DashboardStudent from "../components/dashboardStudent";
import DashboardTutor from "../components/dashboardTutor";
import { getStudentDashboard, getTutorDashboard } from "../api/dashboardService";
import type { User } from "../context/ModalLogin";
import type { DashboardStudentData } from "../components/dashboardStudent";
import type { DashboardTutorData } from "../components/dashboardTutor";

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [data, setData] = useState<DashboardStudentData | DashboardTutorData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res =
          user.role === "STUDENT"
            ? await getStudentDashboard(user.email)
            : await getTutorDashboard(user.email);

        setData(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [user]);

  if (loading || !data) return <div>Cargando dashboard...</div>;

  return user.role === "STUDENT" ? (
    <DashboardStudent user={user} dashboardData={data as DashboardStudentData} />
  ) : (
    <DashboardTutor user={user} dashboardData={data as DashboardTutorData} />
  );
};

export default Dashboard;
