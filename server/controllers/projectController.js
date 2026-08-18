const Project = require("../models/Project");

const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Check required fields
    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Project name is required",
      });
    }

    // Create project
    const project = await Project.create({
      name,
      description,
      owner: req.user.userId,
    });

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    console.error("Create project error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

const getProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            owner: req.user.userId,
            isDeleted: false,
        }).sort({
            createdAt: -1,
        });

        res.status(200).json({
            success: true,
            projects,
        });

    } catch (error) {
        console.error("Get projects error:", error);

        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

const deleteProject = async (req, res) => {
    try {
        const project = await Project.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.user.userId,
                isDeleted: false,
            },
            {
                isDeleted: true,
            },
            {
                returnDocument: "after",
            }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully",
        });

    } catch (error) {
        console.error("Delete project error:", error);

        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

const updateProject = async (req, res) => {
    try {
        const { name, description } = req.body;

        const project = await Project.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.user.userId,
            },
            {
                name,
                description,
            },
            {
                returnDocument: "after",
                runValidators: true,
            }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            project,
        });

    } catch (error) {
        console.error("Update project error:", error);

        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

const getTrashProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            owner: req.user.userId,
            isDeleted: true,
        });

        res.status(200).json({
            success: true,
            projects,
        });

    } catch (error) {
        console.error("Get trash projects error:", error);

        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

const restoreProject = async (req, res) => {
    try {
        const project = await Project.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.user.userId,
                isDeleted: true,
            },
            {
                isDeleted: false,
            },
            {
                returnDocument: "after",
            }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Deleted project not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Project restored successfully",
            project,
        });

    } catch (error) {
        console.error("Restore project error:", error);

        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

const permanentlyDeleteProject = async (req, res) => {
    try {
        const project = await Project.findOneAndDelete({
            _id: req.params.id,
            owner: req.user.userId,
            isDeleted: true,
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Deleted project not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Project permanently deleted",
        });

    } catch (error) {
        console.error("Permanent delete error:", error);

        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

module.exports = {
  createProject,
    getProjects,
    deleteProject,
    updateProject,  
    getTrashProjects,
    restoreProject,
    permanentlyDeleteProject,
};

