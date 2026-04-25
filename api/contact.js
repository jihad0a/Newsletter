import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';

// Configuration
const OWNER_EMAIL = process.env.OWNER_EMAIL || 'stytab00@gmail.com';
const RESEND_API_KEY = process.env.RESEND_API_KEY || process.env.Resend_Key;
const resend = new Resend(RESEND_API_KEY);

let supabase;
function getClients() {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) throw new Error('Missing Supabase configuration');

  if (!supabase) {
    supabase = createClient(supabaseUrl, supabaseKey);
  }

  return { supabase };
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

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.end();
  if (req.method !== 'POST') return sendJson(res, 405, { success: false, error: 'Method Not Allowed' });

  try {
    const { name, email, subject, message } = await readJsonBody(req);
    const { supabase } = getClients();

    let stored = false;
    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([{ name, email, subject, message }]);

      if (error) {
        console.warn('Contact submission insert failed:', error.message);
      } else {
        stored = true;
      }
    } catch (dbError) {
      console.warn('Supabase contact insert error:', dbError?.message || dbError);
    }

    let emailSent = false;
    try {
      await resend.emails.send({
        from: 'StyTab Contact <notifications@stytab.com>',
        to: [OWNER_EMAIL],
        subject: `New Contact Message: ${subject || 'No subject'}`,
        reply_to: email,
        html: `<p><strong>From:</strong> ${name} (${email})</p><p><strong>Message:</strong></p><p>${message}</p>`,
      });
      emailSent = true;
    } catch (emailErr) {
      console.warn('Resend contact email failed:', emailErr?.message || emailErr);
    }

    if (!stored) {
      return sendJson(res, 200, { success: false, error: 'Unable to store submission in database.', emailSent, stored });
    }

    return sendJson(res, 200, { success: true, emailSent, stored });
  } catch (error) {
    return sendJson(res, 500, { success: false, error: error?.message || 'Internal Server Error' });
  }
}
