const express = require("express");
const UserController = require("../controllers/UserController");

const router = express.Router();

router.post("/", UserController.create.bind(UserController));
router.get("/", UserController.getAll.bind(UserController));
router.get("/:id", UserController.getById.bind(UserController));
router.put("/:id", UserController.update.bind(UserController));
router.delete("/:id", UserController.delete.bind(UserController));

module.exports = router;
