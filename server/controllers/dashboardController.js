const getDashboard = async (req, res) => {
    try {
        res.json({
            success: true,
            message: "Dashboard data loaded successfully",
            user: req.user,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

module.exports = {
    getDashboard,
};