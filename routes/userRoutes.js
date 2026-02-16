const router = require("express").Router();
const controller = require("../controllers/userController");

router.post("/signup", controller.signup);
router.put("/:id", controller.createOrUpdate);
router.get("/by-email", controller.getByEmail);
router.get("/:id", controller.getById);

module.exports = router;
