const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const helpController = require("../controllers/helpController")

router.get("/help/info", helpController.getHelp);

router.get("/", userController.getAll);
router.get("/:id", userController.getOne);
router.post("/", userController.create);
router.put("/:id", userController.update);
router.patch("/:id", userController.patch);
router.delete("/:id", userController.delete);

module.exports = router;