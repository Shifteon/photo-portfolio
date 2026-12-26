import { createSupabaseServerClient } from "./supabase/server";

export async function requireAdmin() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("Unauthorized");
  }

  const adminUserId = process.env.ADMIN_USER_ID;
  if (adminUserId && user.id !== adminUserId) {
    throw new Error("Forbidden");
  }

  return user;
}
