const express = require("express");
const {
  getUndangan,
  addUndangan,
  deleteUndangan,
} = require("../controllers/undanganController");

const router = express.Router();

router.get("/", getUndangan);
router.post("/", addUndangan);
router.delete("/:id", deleteUndangan);

module.exports = router;
