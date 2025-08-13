import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://gynfddtjifqdsdrlespb.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd5bmZkZHRqaWZxZHNkcmxlc3BiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwMTQyNzAsImV4cCI6MjA3MDU5MDI3MH0.-7_v97i0U1uweF4mAB30D01I_mKkbufayBscwGChaqo'
export const supabase = createClient(supabaseUrl, supabaseKey)

// keep this in .env file so when pushed on github it is not public