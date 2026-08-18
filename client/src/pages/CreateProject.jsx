import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateProject() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/projects",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        name,
                        description,
                    }),
                }
            );

            const data = await response.json();

            console.log("Create project response:", data);

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to create project"
                );
            }

            setSuccess("Project created successfully!");

            setName("");
            setDescription("");

        } catch (error) {
            console.error("Create project error:", error);
            setError(error.message);
        }
    };

    return (
        <div className="max-w-2xl">

            <h1 className="text-2xl font-bold">
                Create Project
            </h1>

            <p className="text-gray-500 mt-2 mb-6">
                Create a new project.
            </p>

            {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
                    {error}
                </div>
            )}

            {success && (
                <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">
                    {success}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded-xl shadow space-y-5"
            >

                <div>
                    <label className="block mb-2 font-medium">
                        Project Name
                    </label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter project name"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Description
                    </label>

                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter project description"
                        rows="4"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                </div>

                <div className="flex gap-3">

                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                    >
                        Create Project
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/projects")}
                        className="bg-gray-200 text-gray-700 px-5 py-2 rounded-lg hover:bg-gray-300"
                    >
                        Cancel
                    </button>

                </div>

            </form>

        </div>
    );
}

export default CreateProject;