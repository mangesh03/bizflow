import { useEffect, useState } from "react";

function Trash() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTrashProjects = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/projects/trash", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      console.log("Trash response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to load trash");
      }

      setProjects(data.projects);
    } catch (error) {
      console.error("Trash error:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async (projectId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/projects/${projectId}/restore`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      console.log("Restore response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to restore project");
      }

      // Remove restored project from Trash UI
      setProjects((currentProjects) =>
        currentProjects.filter((project) => project._id !== projectId),
      );
    } catch (error) {
      console.error("Restore project error:", error);
      setError(error.message);
    }
  };

  const handlePermanentDelete = async (projectId) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this project?",
    );

    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/projects/${projectId}/permanent`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      console.log("Permanent delete response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to permanently delete project");
      }

      setProjects((currentProjects) =>
        currentProjects.filter((project) => project._id !== projectId),
      );
    } catch (error) {
      console.error("Permanent delete error:", error);
      setError(error.message);
    }
  };

  useEffect(() => {
    fetchTrashProjects();
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Trash</h1>

        <p className="text-gray-500 mt-1">Deleted projects are stored here.</p>
      </div>

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
          {error}
        </div>
      )}

      {loading && <p className="text-gray-500">Loading trash...</p>}

      {!loading && !error && projects.length === 0 && (
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Trash is empty.</p>
        </div>
      )}

      {!loading && !error && projects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project._id} className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-lg font-semibold">{project.name}</h2>

              <p className="text-gray-500 mt-2">
                {project.description || "No description"}
              </p>

              <div className="mt-4  flex gap-3">
                <button
                  onClick={() => handleRestore(project._id)}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  Restore
                </button>

                <button
                  onClick={() => handlePermanentDelete(project._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Delete Permanently
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Trash;
