import { supabase } from "../config/supabase.js";

export const getMetrics = async (req, res) => {
  const metrics = {
    totalDonors: 156,
    totalRequests: 89,
    pendingRequests: 12,
    completedRequests: 67,
    activeDonors: 45,
    bloodStockLevel: "good",
  };
  res.json(metrics);
};

export const getBloodStock = async (req, res) => {
  const { data, error } = await supabase
    .from("blood_stock")
    .select("*");

  if (error) return res.status(400).json({ error });

  res.json(data || []);
};

export const getBloodStockUnits = async (req, res) => {
  const { data, error } = await supabase
    .from("blood_units")
    .select("*");

  if (error) return res.status(400).json({ error });

  res.json(data || []);
};

export const getNotifications = async (req, res) => {
  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) return res.status(400).json({ error });

  res.json(data || []);
};

export const getAdminRequests = async (req, res) => {
  const { status } = req.query;
  
  let query = supabase
    .from("blood_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (status) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;

  if (error) return res.status(400).json({ error });

  res.json(data || []);
};

export const updateRequestStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const { data, error } = await supabase
    .from("blood_requests")
    .update({ status })
    .eq("id", id)
    .select()
    .single();

  if (error) return res.status(400).json({ error });

  res.json(data);
};

export const getRequestsHistory = async (req, res) => {
  const { data, error } = await supabase
    .from("blood_requests")
    .select("*")
    .in("status", ["completed", "cancelled"])
    .order("created_at", { ascending: false });

  if (error) return res.status(400).json({ error });

  res.json(data || []);
};

export const getAdminUsers = async (req, res) => {
  const { data, error } = await supabase
    .from("users")
    .select("*");

  if (error) return res.status(400).json({ error });

  res.json(data || []);
};

export const updateAdminUser = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const { data, error } = await supabase
    .from("users")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) return res.status(400).json({ error });

  res.json(data);
};

export const getAlertPreferences = async (req, res) => {
  const { data, error } = await supabase
    .from("settings")
    .select("*")
    .eq("key", "alert_preferences")
    .single();

  if (error) return res.status(400).json({ error: error.message });

  res.json(data || { key: "alert_preferences", value: {} });
};

export const updateAlertPreferences = async (req, res) => {
  const { value } = req.body;

  const { data, error } = await supabase
    .from("settings")
    .upsert({ key: "alert_preferences", value })
    .select()
    .single();

  if (error) return res.status(400).json({ error });

  res.json(data);
};
