import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';

// Configuration
const OWNER_EMAIL = process.env.OWNER_EMAIL || 'stytab00@gmail.com';
const RESEND_API_KEY = process.env.RESEND_API_KEY || process.env.Resend_Key;
const resend = new Resend(RESEND_API_KEY);

let supabase;

function getClients() {
  const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase configuration');
  }

  if (!supabase) {
    supabase = createClient(supabaseUrl, supabaseKey);
  }

  return { supabase };
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const text = Buffer.concat(chunks).toString('utf8').trim();
  return text ? JSON.parse(text) : {};
}

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.end();
  if (req.method !== 'POST') return sendJson(res, 405, { success: false, error: 'Method Not Allowed' });

  try {
    const { supabase } = getClients();
    const body = await readJsonBody(req);
    const { orderDetails, items } = body;

    if (!orderDetails || !items || items.length === 0) {
      return sendJson(res, 400, { success: false, error: 'Missing order details or items' });
    }

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert([orderDetails])
      .select()
      .single();

    if (orderError) {
      console.error('Supabase Order Insert Error:', orderError);
      return sendJson(res, 403, { success: false, error: `Database Error: ${orderError.message}. Check RLS policies.` });
    }

    const orderItems = items.map((item) => ({
      order_id: order.id,
      product_id: item.product.id,
      product_name: item.product.name,
      product_image: item.product.images?.[0],
      selected_size: item.selectedSize,
      quantity: item.quantity,
      unit_price: item.product.price,
      total_price: item.product.price * item.quantity,
    }));

    const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
    if (itemsError) {
      console.error('Supabase Order Items Error:', itemsError);
    }

    const itemsHtml = items.map(item => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #eee; width: 60px;">
          <img src="${item.product.images?.[0]}" width="50" height="60" style="border-radius: 4px; object-fit: cover; background: #f5f5f5;" alt="Product" />
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #eee;">
          <div style="font-weight: bold;">${item.product.name}</div>
          <div style="font-size: 11px; color: #666; text-transform: uppercase;">Size: ${item.selectedSize}</div>
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
        <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: right; font-weight: bold;">৳${(item.product.price * item.quantity).toFixed(2)}</td>
      </tr>
    `).join('');

    try {
      // Note: Using notifications@stytab.com as the from address. 
      // Ensure stytab.com is verified in Resend.
      await resend.emails.send({
        from: 'StyTab Orders <notifications@stytab.com>',
        to: [OWNER_EMAIL, orderDetails.email].filter(Boolean),
        subject: `ORDER CONFIRMED - #${orderDetails.order_number}`,
        html: `
          <div style="font-family: 'Helvetica', sans-serif; max-width: 600px; margin: 0 auto; background: #fff; color: #000; border: 1px solid #eee; border-radius: 8px; overflow: hidden;">
            <div style="padding: 40px 20px; text-align: center; background: #000; color: #fff;">
              <h1 style="margin: 0; font-size: 24px; letter-spacing: 4px; text-transform: uppercase;">StyTab</h1>
              <p style="margin: 10px 0 0; font-size: 10px; letter-spacing: 2px; opacity: 0.6;">ARCHITECTURAL STREETWEAR</p>
            </div>
            
            <div style="padding: 40px 20px;">
              <h2 style="font-size: 18px; text-transform: uppercase; margin-bottom: 20px; border-bottom: 2px solid #000; padding-bottom: 10px;">Order Confirmation</h2>
              <p>Salutations <strong>${orderDetails.full_name}</strong>,</p>
              <p>Your archive extraction has been confirmed. Logistics are now being prepared for your location.</p>
              
              <div style="background: #f5f5f5; padding: 20px; margin: 30px 0; border-radius: 4px;">
                <p style="margin: 0 0 10px; font-size: 12px;"><strong>Order ID:</strong> ${orderDetails.order_number}</p>
                <p style="margin: 0 0 10px; font-size: 12px;"><strong>Destination:</strong> ${orderDetails.address}, ${orderDetails.city}</p>
                <p style="margin: 0; font-size: 12px;"><strong>Payment:</strong> Cash on Delivery (COD)</p>
              </div>

              <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <thead>
                  <tr style="font-size: 10px; text-transform: uppercase; letter-spacing: 1px; color: #999;">
                    <th style="padding: 12px; text-align: left; border-bottom: 1px solid #eee;">Item</th>
                    <th style="padding: 12px; border-bottom: 1px solid #eee;"></th>
                    <th style="padding: 12px; text-align: center; border-bottom: 1px solid #eee;">Qty</th>
                    <th style="padding: 12px; text-align: right; border-bottom: 1px solid #eee;">Price</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsHtml}
                </tbody>
                <tfoot>
                  <tr>
                    <td colspan="2" style="padding: 20px 12px 10px; text-align: right; font-size: 12px; text-transform: uppercase; color: #999;">Subtotal</td>
                    <td style="padding: 20px 12px 10px; text-align: right; font-weight: bold;">৳${orderDetails.subtotal?.toFixed(2) ?? '0.00'}</td>
                  </tr>
                  <tr>
                    <td colspan="2" style="padding: 0 12px 10px; text-align: right; font-size: 12px; text-transform: uppercase; color: #999;">Shipping</td>
                    <td style="padding: 0 12px 10px; text-align: right; font-weight: bold;">৳${orderDetails.delivery_charge?.toFixed(2) ?? '0.00'}</td>
                  </tr>
                  <tr style="font-size: 18px;">
                    <td colspan="2" style="padding: 10px 12px; text-align: right; font-weight: 900; text-transform: uppercase; color: #F59E0B;">Total</td>
                    <td style="padding: 10px 12px; text-align: right; font-weight: 900; color: #F59E0B;">৳${orderDetails.total?.toFixed(2) ?? '0.00'}</td>
                  </tr>
                </tfoot>
              </table>
              
              <p style="font-size: 11px; line-height: 1.6; color: #666; text-align: center; margin-top: 50px;">
                StyTab Editorial HQ<br/>
                All items are subject to editorial review before shipment.<br/>
                &copy; 2026 StyTab. All rights reserved.
              </p>
            </div>
          </div>
        `,
      });
    } catch (emailErr) {
      console.error('❌ Resend order email failed:', emailErr.message || emailErr);
    }

    return sendJson(res, 201, { success: true, orderId: order.id });
  } catch (error) {
    console.error('Fatal Order Error:', error);
    return sendJson(res, 500, { success: false, error: error?.message || 'Internal Server Error' });
  }
}
