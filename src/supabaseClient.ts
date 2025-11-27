import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://xmviaueumyauazgbxmnm.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhtdmlhdWV1bXlhdWF6Z2J4bW5tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMwNjU5MzgsImV4cCI6MjA3ODY0MTkzOH0.ftGI1ZagkR27dxeoy_juCBZ41B2oOVTN8w2gm6BK-3A";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
