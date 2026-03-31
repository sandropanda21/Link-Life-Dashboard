import { supabase } from "../config/supabase.js";

// Criar doador
export const createDonor = async (req, res) => {
  const { full_name, phone, blood_type, province } = req.body;

  const { data, error } = await supabase
    .from("profiles")
    .insert([
      {
        full_name,
        phone,
        blood_type,
        province,
      },
    ])
    .select();

  if (error) return res.status(400).json({ error });

  res.json(data);
};

// Listar doadores
export const getDonors = async (req, res) => {
  const { blood_type, province } = req.query;

  let query = supabase.from("profiles").select("*");

  if (blood_type) query = query.eq("blood_type", blood_type);
  if (province) query = query.eq("province", province);

  const { data, error } = await query;

  if (error) return res.status(400).json({ error });

  res.json(data);
};
