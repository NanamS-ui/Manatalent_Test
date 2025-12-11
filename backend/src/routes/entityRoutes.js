const express = require("express");
const EntityController = require("../controllers/EntityController");

const router = express.Router();

router.post("/", EntityController.create.bind(EntityController));
router.get("/", EntityController.getAll.bind(EntityController));
router.get("/:id", EntityController.getById.bind(EntityController));
router.put("/:id", EntityController.update.bind(EntityController));
router.delete("/:id", EntityController.delete.bind(EntityController));

module.exports = router;
