import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../types/supabase";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;

export const getSupabaseClient = (): SupabaseClient => {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    throw new Error("Missing Supabase URL or Key");
  }
  return createClient<Database>(SUPABASE_URL, SUPABASE_KEY);
};
