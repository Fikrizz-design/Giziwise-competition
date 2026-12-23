import { createClient } from "@supabase/supabase-js";

const URL_ = process.env.SUPABASE_URL || "https://tspejcpbghbqeodffqua.supabase.co";
const KEY_ = process.env.SUPABASE_KEY || process.env.SUPABASE_SERVICE_KEY || "sb_publishable_dP3N5wtRzfRNbSVu61Aizw_4vp7m4Se";
export const sb = () => createClient(URL_, KEY_, { auth: { persistSession: false } });
