const express = require("express");
const UserEntityController = require("../controllers/UserEntityController");

const router = express.Router();

router.post("/", UserEntityController.create.bind(UserEntityController));
router.get("/", UserEntityController.getAll.bind(UserEntityController));
router.get("/:id", UserEntityController.getById.bind(UserEntityController));
router.put("/:id", UserEntityController.update.bind(UserEntityController));
router.delete("/:id", UserEntityController.delete.bind(UserEntityController));

module.exports = router;
