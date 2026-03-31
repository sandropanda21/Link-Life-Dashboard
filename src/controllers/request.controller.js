import { supabase } from "../config/supabase.js";
import { sendNotificationToMatchingDonors } from "../services/notification.service.js";

// Criar pedido
export const createRequest = async (req, res) => {
  const {
    patient_name,
    blood_type,
    bags_quantity,
    province,
    hospital,
    contact_phone,
    urgency,
  } = req.body;

  const { data, error } = await supabase
    .from("blood_requests")
    .insert([
      {
        patient_name,
        blood_type,
        bags_quantity,
        province,
        hospital,
        contact_phone,
        urgency,
        status: "pending",
      },
    ])
    .select()
    .single();

  if (error) return res.status(400).json({ error });

  // 🔥 Disparar notificação
  await sendNotificationToMatchingDonors(data);

  res.json(data);
};

// Listar pedidos
export const getRequests = async (req, res) => {
  const { data, error } = await supabase
    .from("blood_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return res.status(400).json({ error });

  res.json(data);
};
