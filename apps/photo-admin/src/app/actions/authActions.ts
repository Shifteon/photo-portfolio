"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type AuthActionResult = {
  success: boolean;
  error?: string;
};

export async function signInAction(
  email: string,
  password: string,
): Promise<AuthActionResult> {
  if (!email || !password) {
    return { success: false, error: "Email and password are required." };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    return {
      success: false,
      error: error?.message ?? "Invalid email or password.",
    };
  }

  const adminUserId = process.env.ADMIN_USER_ID;
  if (adminUserId && data.user.id !== adminUserId) {
    await supabase.auth.signOut();
    return { success: false, error: "Not authorized to access admin." };
  }

  redirect("/");
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/login");
}
