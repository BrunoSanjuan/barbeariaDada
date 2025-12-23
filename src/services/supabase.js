import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://rlyrayxisedsdyxoixhi.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJseXJheXhpc2Vkc2R5eG9peGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY0Mjc5MzAsImV4cCI6MjA4MjAwMzkzMH0.CBmffsTvzWUqRc81ESwQiGRMVBeoGZVJrLS5opYjS_I'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
