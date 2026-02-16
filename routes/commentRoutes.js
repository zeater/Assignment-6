const router = require("express").Router();
const controller = require("../controllers/commentController");

router.post("/", controller.bulkCreate);
router.patch("/:commentId", controller.updateComment);
router.post("/find-or-create", controller.findOrCreateComment);
router.get("/newest/:postId", controller.newestComments);
router.get("/details/:id", controller.commentDetails);

module.exports = router;
