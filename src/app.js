import express from "express";
import cors from "cors";

import donorRoutes from "./routes/donor.routes.js";
import requestRoutes from "./routes/request.routes.js";
import userRoutes from "./routes/user.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import { getBloodStock, getBloodStockUnits, getMetrics, getNotifications } from "./controllers/admin.controller.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/donors", donorRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/admin", adminRoutes);

app.get("/api/metrics", getMetrics);
app.get("/api/blood-stock", getBloodStock);
app.get("/api/blood-stock/units", getBloodStockUnits);
app.get("/api/notifications", getNotifications);

export default app;
