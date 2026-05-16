import "react-native-url-polyfill";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://tgdtsbgzlkmhlnsibygl.supabase.co";
const supabaseKey = "sb_publishable_-f08Ipr168G_qOHSyx_4aw_BbUmF09Z";

export const supabase = createClient(supabaseUrl, supabaseKey);