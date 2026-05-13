const { asyncHandler } = require("../utils/asyncHandler");

/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
const getHealth = asyncHandler(async (req, res) => {
    return res.success(null, "Server is running fine");
});

module.exports = { getHealth };
