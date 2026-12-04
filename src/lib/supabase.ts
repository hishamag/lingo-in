import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

type CertificateRow = {
  student_name: string;
  language: string;
  level: string;
  course_name: string;
  issue_date: string;
  certificate_id: string;
  status: string;
};

const mockStore: {
  certificates: CertificateRow[];
  join_us_submissions: Record<string, unknown>[];
  cv_submissions: Record<string, unknown>[];
} = {
  certificates: [
    {
      certificate_id: 'LIN-2026-B1-00482',
      student_name: 'Agourame Hicham',
      language: 'German',
      level: 'B1',
      course_name: 'German B1 Completion',
      issue_date: '2026-03-15',
      status: 'valid',
    },
    {
      certificate_id: 'LIN-2026-A2-00317',
      student_name: 'Salma Benkirane',
      language: 'German',
      level: 'A2',
      course_name: 'German A2 Completion',
      issue_date: '2026-01-20',
      status: 'valid',
    },
    {
      certificate_id: 'LIN-2026-B2-00591',
      student_name: 'Anas Tahiri',
      language: 'German',
      level: 'B2',
      course_name: 'German B2 — Goethe & telc Prep',
      issue_date: '2026-02-28',
      status: 'valid',
    },
  ],
  join_us_submissions: [],
  cv_submissions: [],
};

function createMockSupabase(): SupabaseClient {
  console.warn('[AI Studio] Supabase env vars not configured — using in-memory mock client');

  return {
    from(table: string) {
      return {
        select() {
          let rows: Record<string, unknown>[] =
            table === 'certificates'
              ? [...mockStore.certificates]
              : table === 'join_us_submissions'
                ? [...mockStore.join_us_submissions]
                : table === 'cv_submissions'
                  ? [...mockStore.cv_submissions]
                  : [];

          const query = {
            ilike(column: string, pattern: string) {
              const target = pattern.toLowerCase();
              rows = rows.filter((row) => String(row[column] ?? '').toLowerCase() === target);
              return query;
            },
            eq(column: string, value: unknown) {
              rows = rows.filter((row) => row[column] === value);
              return query;
            },
            async maybeSingle() {
              return { data: rows[0] ?? null, error: null };
            },
            async single() {
              return { data: rows[0] ?? null, error: rows[0] ? null : { message: 'Not found' } };
            },
            then<TResult1 = { data: Record<string, unknown>[]; error: null }>(
              onfulfilled?: ((value: { data: Record<string, unknown>[]; error: null }) => TResult1 | PromiseLike<TResult1>) | null
            ) {
              return Promise.resolve({ data: rows, error: null }).then(onfulfilled);
            },
          };
          return query;
        },
        async insert(payload: Record<string, unknown> | Record<string, unknown>[]) {
          const items = Array.isArray(payload) ? payload : [payload];
          if (table === 'join_us_submissions') {
            mockStore.join_us_submissions.push(...items);
          } else if (table === 'cv_submissions') {
            mockStore.cv_submissions.push(...items);
          }
          return { data: items, error: null };
        },
      };
    },
  } as unknown as SupabaseClient;
}

export const supabase: SupabaseClient =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : createMockSupabase();
