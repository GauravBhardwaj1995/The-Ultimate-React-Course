import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ciieulcmsnmkbylchqmn.supabase.co";

const supabaseKey = "sb_publishable_BTefi0p3rVEx34DNB9XEmw_0PRthZ6h";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
