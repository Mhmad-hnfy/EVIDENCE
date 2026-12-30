/** @type {import('next').NextConfig} */
const supabaseUrl = (
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.SUPABASE_URL ||
  ""
).trim();
const supabaseAnonKey = (
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  ""
).trim();

const nextConfig = {
  env: {
    ...(!process.env.NEXT_PUBLIC_SUPABASE_URL && supabaseUrl
      ? { NEXT_PUBLIC_SUPABASE_URL: supabaseUrl }
      : {}),
    ...(!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && supabaseAnonKey
      ? { NEXT_PUBLIC_SUPABASE_ANON_KEY: supabaseAnonKey }
      : {}),
  },
};

export default nextConfig;
