import { createClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY?.trim();

// This app makes guest catalogue reads only. It has no auth or persisted session.
// Invalid or absent public configuration yields a screen-level error, not an
// import-time crash. A privileged key must never be placed in EXPO_PUBLIC_*.
function makeClient() {
  if (!url || !key || !key.startsWith('sb_publishable_')) return null;

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' || !parsed.hostname.endsWith('.supabase.co')) {
      return null;
    }
    return createClient(url, key, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
    });
  } catch {
    return null;
  }
}

export const supabase = makeClient();
