const express = require("express");
const router = express.Router();
const { categoryController } = require("../controller/category");
const { userAuth } = require("../middlewares/userAuth");
const { checkRole } = require("../middlewares/checkRole");

router.post("/add", userAuth, checkRole(["admin", "librarian"]), categoryController.addCategory);
router.get("/", categoryController.getAllCategories);
router.put("/update/:id", userAuth, checkRole(["admin", "librarian"]), categoryController.updateCategory);
router.delete("/delete/:id", userAuth, checkRole(["admin", "librarian"]), categoryController.deleteCategory);

module.exports = router;