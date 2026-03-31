import { supabase } from "../config/supabase.js";


// 📌 REGISTRO
export const registerUser = async (req, res) => {
  const { email, password, full_name, blood_type, province } = req.body;

  // cria no auth
  const { data: authData, error: authError } =
    await supabase.auth.signUp({
      email,
      password,
    });

  if (authError) return res.status(400).json(authError);

  // cria profile
  const { error: profileError } = await supabase.from("profiles").insert([
    {
      id: authData.user.id,
      email,
      full_name,
      blood_type,
      province,
    },
  ]);

  if (profileError) return res.status(400).json(profileError);

  res.json({ message: "User created", user: authData.user });
};


// 📌 LOGIN
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) return res.status(400).json(error);

  res.json(data);
};


// 📌 CRIAR PEDIDO (usuário → hospital)
export const createUserRequest = async (req, res) => {
  const user_id = req.user.id;

  const {
    patient_name,
    blood_type,
    bags_quantity,
    province,
    hospital,
    contact_phone,
  } = req.body;

  const { data, error } = await supabase
    .from("blood_requests")
    .insert([
      {
        user_id,
        patient_name,
        blood_type,
        bags_quantity,
        province,
        hospital,
        contact_phone,
        status: "pending",
        approved: false,
        is_public: false,
      },
    ])
    .select()
    .single();

  if (error) return res.status(400).json(error);

  res.json(data);
};


// 📌 VER PEDIDOS PÚBLICOS (hospital)
export const getPublicRequests = async (req, res) => {
  const { data, error } = await supabase
    .from("blood_requests")
    .select("*")
    .eq("is_public", true)
    .eq("approved", true)
    .order("created_at", { ascending: false });

  if (error) return res.status(400).json(error);

  res.json(data);
};


// 📌 VER MEUS PEDIDOS
export const getMyRequests = async (req, res) => {
  const user_id = req.user.id;

  const { data, error } = await supabase
    .from("blood_requests")
    .select("*")
    .eq("user_id", user_id);

  if (error) return res.status(400).json(error);

  res.json(data);
};
