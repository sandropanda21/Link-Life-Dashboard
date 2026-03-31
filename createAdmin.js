import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY // ⚠️ usar service role
);

async function createAdmin() {
  // 1. Criar usuário no auth
  const { data: userData, error: userError } =
    await supabase.auth.admin.createUser({
      email: "telmabumba15@gmail.com",
      password: "12345678",
      email_confirm: true,
    });

  if (userError) {
    console.error("Erro ao criar user:", userError);
    return;
  }

  const userId = userData.user.id;

  // 2. Inserir profile como admin
  const { error: profileError } = await supabase.from("profiles").insert([
    {
      id: userId,
      email: "admin@hospital.com",
      full_name: "Telma Bumba",
      role: "admin",
    },
  ]);

  if (profileError) {
    console.error("Erro ao criar profile:", profileError);
    return;
  }

  console.log("✅ Admin criado com sucesso!");
}

createAdmin();
