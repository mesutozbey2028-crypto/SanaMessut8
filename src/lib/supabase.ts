// Ortam değişkenleri derleme sırasında gömülemediğinde bile uygulamanın her zaman
// doğru sunucuya bağlanabilmesi için değerler burada da tanımlıdır.
const FALLBACK_URL = 'https://mvfjncvrlwirpzkinccx.supabase.co';
const FALLBACK_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im12ZmpuY3ZybHdpcnB6a2luY2N4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzMTE4OTgsImV4cCI6MjExMTg4Nzg5OH0.G6MQv3sNVQ3kDQ4_7W1PjiP1ptj40dmLWEVwsJbbDBk';

import { createClient } from '@supabase/supabase-js';

const envUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const SUPABASE_URL = envUrl || FALLBACK_URL;
export const SUPABASE_ANON_KEY = envKey || FALLBACK_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error(
    'Veritabanı bağlantı ayarları yüklenemedi. Sayfayı tamamen yenileyin; sorun sürerse önizlemeyi kapatıp yeniden açın.',
  );
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  global: {
    fetch: async (input: RequestInfo | URL, init?: RequestInit) => {
      try {
        return await fetch(input, init);
      } catch (err) {
        const detail = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
        console.error(
          `[Supabase bağlantı hatası] ${new Date().toISOString()} url=${String(input)} sebep=${detail}`,
          err,
        );
        throw err;
      }
    },
  },
});
