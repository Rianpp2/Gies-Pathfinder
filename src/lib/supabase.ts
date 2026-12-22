import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

/**
 * Single Supabase client.
 * Works in both Client and Server Components for reading/writing data.
 * The anon key respects Row Level Security, so your RLS policies still apply.
 *
 * If you add auth with cookies/session handling later, switch to
 * @supabase/ssr (createBrowserClient / createServerComponentClient) —
 * see https://supabase.com/docs/guides/auth/server-side/nextjs
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey)