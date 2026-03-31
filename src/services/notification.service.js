import { supabase } from "../config/supabase.js";

export const sendNotificationToMatchingDonors = async (request) => {
  const { blood_type, province } = request;

  // Buscar doadores compatíveis
  const { data: donors, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("blood_type", blood_type)
    .eq("province", province);

  if (error) {
    console.error("Erro ao buscar doadores:", error);
    return;
  }

  console.log(`🔔 Notificar ${donors.length} doadores`);

  // Aqui futuramente:
  // 👉 Firebase Cloud Messaging (FCM)
  // 👉 Expo Notifications
  // 👉 OneSignal

  donors.forEach((donor) => {
    console.log(`Notificação enviada para: ${donor.full_name}`);
  });
};
