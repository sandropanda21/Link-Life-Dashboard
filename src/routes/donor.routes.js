import express from "express";
import {
  createDonor,
  getDonors,
} from "../controllers/donor.controller.js";

const router = express.Router();

router.post("/", createDonor);
router.get("/", getDonors);

export default router;
