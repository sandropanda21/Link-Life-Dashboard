import express from "express";
import {
  getMetrics,
  getBloodStock,
  getBloodStockUnits,
  getNotifications,
  getAdminRequests,
  updateRequestStatus,
  getRequestsHistory,
  getAdminUsers,
  updateAdminUser,
  getAlertPreferences,
  updateAlertPreferences,
} from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/metrics", getMetrics);
router.get("/blood-stock", getBloodStock);
router.get("/blood-stock/units", getBloodStockUnits);
router.get("/notifications", getNotifications);
router.get("/requests", getAdminRequests);
router.patch("/requests/:id/status", updateRequestStatus);
router.get("/requests/history", getRequestsHistory);
router.get("/users", getAdminUsers);
router.put("/users/:id", updateAdminUser);
router.get("/settings/alert-preferences", getAlertPreferences);
router.put("/settings/alert-preferences", updateAlertPreferences);

export default router;
