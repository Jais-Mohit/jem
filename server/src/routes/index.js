const { Router } = require("express");
const { getHealth } = require("../controllers/health.controller");

const router = Router();

router.route("/health").get(getHealth);

module.exports = router;
