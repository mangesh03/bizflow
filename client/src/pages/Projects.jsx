import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

     // Edit states
    const [editingProject, setEditingProject] = useState(null);
    const [editName, setEditName] = useState("");
    const [editDescription, setEditDescription] = useState("");


    const navigate = useNavigate();

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(
                    "http://localhost:5000/api/projects",
                    {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                console.log("Projects response:", data);

                if (!response.ok) {
                    throw new Error(
                        data.message || "Failed to load projects"
                    );
                }

                setProjects(data.projects);

            } catch (error) {
                console.error("Get projects error:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    // Delete project handler
    const handleDelete = async (projectId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://localhost:5000/api/projects/${projectId}`,
                {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            console.log("Delete response:", data);

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to delete project"
                );
            }

            // Remove deleted project from React state
            setProjects((currentProjects) =>
                currentProjects.filter(
                    (project) => project._id !== projectId
                )
            );

        } catch (error) {
            console.error("Delete project error:", error);
            setError(error.message);
        }
    };

    // edit project handler
    const handleEdit = (project) => {

        setEditingProject(project);

        setEditName(project.name);

        setEditDescription(
            project.description || ""
        );
    };

    //Update project handler
    const handleUpdate = async (e) => {

        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://localhost:5000/api/projects/${editingProject._id}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },

                    body: JSON.stringify({
                        name: editName,
                        description: editDescription,
                    }),
                }
            );

            const data = await response.json();

            console.log("Update response:", data);

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to update project"
                );
            }

            // Update project inside React state
            setProjects((currentProjects) =>
                currentProjects.map((project) =>
                    project._id === editingProject._id
                        ? data.project
                        : project
                )
            );

            // Close edit form
            setEditingProject(null);

            setEditName("");
            setEditDescription("");

        } catch (error) {
            console.error("Update project error:", error);
            setError(error.message);
        }
    };


    return (
        <div>

            {/* Header */}
            <div className="flex justify-between items-center mb-6">

                <div>
                    <h1 className="text-2xl font-bold">
                        Projects
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage your projects here.
                    </p>
                </div>

                <button
                    onClick={() => navigate("/projects/create")}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    + Create Project
                </button>

            </div>


            {/* Loading */}
            {loading && (
                <p className="text-gray-500">
                    Loading projects...
                </p>
            )}


            {/* Error */}
            {error && (
                <div className="bg-red-100 text-red-700 p-4 rounded-lg">
                    {error}
                </div>
            )}

            {/* Edit form */}
            {editingProject && (

                <div className="bg-white p-6 rounded-xl shadow mb-6">

                    <h2 className="text-xl font-semibold mb-4">
                        Edit Project
                    </h2>

                    <form onSubmit={handleUpdate}>

                        <div className="mb-4">

                            <label className="block mb-2 font-medium">
                                Project Name
                            </label>

                            <input
                                type="text"
                                value={editName}
                                onChange={(e) =>
                                    setEditName(e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            />

                        </div>


                        <div className="mb-4">

                            <label className="block mb-2 font-medium">
                                Description
                            </label>

                            <textarea
                                value={editDescription}
                                onChange={(e) =>
                                    setEditDescription(e.target.value)
                                }
                                rows="4"
                                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                            />

                        </div>


                        <div className="flex gap-3">

                            <button
                                type="submit"
                                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                            >
                                Update Project
                            </button>

                            <button
                                type="button"
                                onClick={() => setEditingProject(null)}
                                className="bg-gray-200 text-gray-700 px-5 py-2 rounded-lg hover:bg-gray-300"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            )}



            {/* LOADING */}
            {loading && (
                <p className="text-gray-500">
                    Loading projects...
                </p>
            )}

            {/* No projects */}
            {!loading && !error && projects.length === 0 && (
                <div className="bg-white p-6 rounded-xl shadow">
                    <p className="text-gray-500">
                        No projects found.
                    </p>
                </div>
            )}


            

            {/* PROJECT LIST */}
            {!loading &&
                !error &&
                projects.length > 0 && (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {projects.map((project) => (

                            <div
                                key={project._id}
                                className="bg-white p-6 rounded-xl shadow"
                            >

                                <h2 className="text-lg font-semibold">
                                    {project.name}
                                </h2>

                                <p className="text-gray-500 mt-2">
                                    {project.description ||
                                        "No description"}
                                </p>


                                {/* BUTTONS */}

                                <div className="flex gap-3 mt-5">

                                    <button
                                        onClick={() =>
                                            handleEdit(project)
                                        }
                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                                    >
                                        Edit
                                    </button>


                                    <button
                                        onClick={() =>
                                            handleDelete(project._id)
                                        }
                                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>
                )
            }

        </div>
    );
}

export default Projects;