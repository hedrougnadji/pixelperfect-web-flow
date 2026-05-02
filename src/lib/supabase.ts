import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://pzqcrigymyimpussoicu.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB6cWNyaWd5bXlpbXB1c3NvaWN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc3MjY5NTYsImV4cCI6MjA5MzMwMjk1Nn0.pyzBUSYDJ9PCXFcOIFBYRsA1CO1aVZfLLRam0qsrZ_g";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
