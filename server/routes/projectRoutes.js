const express = require("express");

const router = express.Router();

const {
    createProject,
    getProjects,
    deleteProject,
    updateProject,
    getTrashProjects,
    restoreProject,
    permanentlyDeleteProject,
} = require("../controllers/projectController");

const authMiddleware = require("../middleware/authMiddleware");

router.post(
    "/",
    authMiddleware,
    createProject
);
router.get(
    "/",
    authMiddleware,
    getProjects
);

// Soft delete
router.delete(
    "/:id",
    authMiddleware,
    deleteProject
);

// Permanent delete
router.delete(
    "/:id/permanent",
    authMiddleware,
    permanentlyDeleteProject
);

router.put(
    "/:id",
    authMiddleware,
    updateProject
);

router.get(
    "/trash",
    authMiddleware,
    getTrashProjects
);

router.put(
    "/:id/restore",
    authMiddleware,
    restoreProject
);

module.exports = router;