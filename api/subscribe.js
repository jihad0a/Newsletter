import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

// Configuration
const OWNER_EMAIL = process.env.OWNER_EMAIL || 'stytab00@gmail.com';
const RESEND_API_KEY = process.env.RESEND_API_KEY || process.env.Resend_Key;
const resend = new Resend(RESEND_API_KEY);

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

let supabase;
function getSupabase() {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) throw new Error('Missing Supabase configuration (SUPABASE_URL + key)');
  if (!supabase) {
    supabase = createClient(supabaseUrl, supabaseKey);
  }
  return supabase;
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  if (Buffer.isBuffer(req.body)) return JSON.parse(req.body.toString('utf8'));

  const chunks = [];
  for await (const chunk of req) chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  const text = Buffer.concat(chunks).toString('utf8').trim();
  if (!text) return {};
  return JSON.parse(text);
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.end();
  if (req.method !== 'POST') return sendJson(res, 405, { success: false, error: 'Method Not Allowed' });

  try {
    const supabase = getSupabase();
    const { email } = await readJsonBody(req);

    const { error } = await supabase.from('subscribers').insert([{ email }]);
    if (error) throw error;

    // Send email notification
    try {
      if (RESEND_API_KEY) {
        await resend.emails.send({
          from: 'StyTab Newsletter <notifications@stytab.com>',
          to: [OWNER_EMAIL],
          subject: `New Subscriber: ${email}`,
          html: `<p>A new user has subscribed to the newsletter: <strong>${email}</strong></p>`,
        });
      }
    } catch (emailErr) {
      console.warn('Resend subscribe email failed:', emailErr?.message || emailErr);
    }

    return sendJson(res, 200, { success: true });
  } catch (error) {
    return sendJson(res, 500, { success: false, error: error?.message || 'Internal Server Error' });
  }
}
