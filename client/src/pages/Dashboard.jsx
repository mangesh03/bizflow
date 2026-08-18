import { useEffect, useState } from "react";
import { getDashboard } from "../services/api";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const data = await getDashboard();

        setDashboardData(data);
      } catch (error) {
        console.error("Dashboard error:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (error) {
    return <p className="text-red-500">Error: {error}</p>;
  }

  const user = dashboardData?.user;

  return (
    <>
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>

      <p className="text-gray-500 mt-1">
        Welcome back, {user?.name || "User"}.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <p className="text-sm text-gray-500">Total Projects</p>

          <h3 className="text-3xl font-bold mt-2">12</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <p className="text-sm text-gray-500">Active Projects</p>

          <h3 className="text-3xl font-bold mt-2">8</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <p className="text-sm text-gray-500">Pending Tasks</p>

          <h3 className="text-3xl font-bold mt-2">24</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <p className="text-sm text-gray-500">Team Members</p>

          <h3 className="text-3xl font-bold mt-2">6</h3>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm mt-6">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">Recent Activity</h3>
        </div>

        <div className="p-6">
          <p className="py-3 border-b">New project created</p>

          <p className="py-3 border-b">Task completed</p>

          <p className="py-3">New team member added</p>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
