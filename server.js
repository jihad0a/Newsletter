import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const RESEND_API_KEY = process.env.RESEND_API_KEY || process.env.Resend_Key;
const resend = new Resend(RESEND_API_KEY);
const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_ANON_KEY
);

const OWNER_EMAIL = process.env.OWNER_EMAIL || 'stytab00@gmail.com';

// POST: Create Order
app.post('/api/orders', async (req, res) => {
  try {
    const { orderDetails, items } = req.body;

    // 1. Save order to Supabase
    const orderId = orderDetails?.id ?? randomUUID();
    const orderPayload = { ...orderDetails, id: orderId };

    const { error: orderError } = await supabase
      .from('orders')
      .insert([orderPayload]);

    if (orderError) throw orderError;

    // 2. Save order items
    const orderItems = items.map(item => ({
      order_id: orderId,
      product_id: item.product.id,
      product_name: item.product.name,
      product_image: item.product.images[0],
      selected_size: item.selectedSize,
      quantity: item.quantity,
      unit_price: item.product.price,
      total_price: item.product.price * item.quantity
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems);

    if (itemsError) throw itemsError;

    // 3. Send Email Notification
    const itemsHtml = items.map(item => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee; width: 60px;">
          <img src="${item.product.images[0]}" width="50" height="60" style="border-radius: 4px; object-fit: cover; background: #f5f5f5;" alt="Product" />
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.product.name} (${item.selectedSize})</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">৳${item.product.price * item.quantity}</td>
      </tr>
    `).join('');

    try {
      await resend.emails.send({
        from: 'StyTab Orders <notifications@stytab.com>',
        to: [OWNER_EMAIL, orderDetails.email].filter(Boolean),
        subject: `New Order Received - #${orderDetails.order_number}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
            <h1 style="color: #000; text-transform: uppercase; letter-spacing: 2px;">Order Confirmation</h1>
            <p>Thank you for your order, <strong>${orderDetails.full_name}</strong>!</p>
            <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <p><strong>Order Number:</strong> ${orderDetails.order_number}</p>
              <p><strong>Total Amount:</strong> ৳${orderDetails.total}</p>
              <p><strong>Shipping Address:</strong> ${orderDetails.address}, ${orderDetails.area}, ${orderDetails.city}</p>
            </div>
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr style="background: #000; color: #fff;">
                  <th style="padding: 10px; text-align: left;">Preview</th>
                  <th style="padding: 10px; text-align: left;">Item</th>
                  <th style="padding: 10px; text-align: center;">Qty</th>
                  <th style="padding: 10px; text-align: right;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
              </tbody>
            </table>
            <p style="margin-top: 30px; font-size: 12px; color: #666; text-align: center;">
              &copy; 2026 StyTab Architectural Streetwear. All rights reserved.
            </p>
          </div>
        `
      });
    } catch (emailErr) {
      console.error('Email error:', emailErr);
    }

    res.status(201).json({ success: true, orderId });
  } catch (error) {
    console.error('Order Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST: Contact Submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    const { error } = await supabase
      .from('contact_submissions')
      .insert([{ name, email, subject, message }]);

    if (error) throw error;

    try {
      await resend.emails.send({
        from: 'StyTab Contact <notifications@stytab.com>',
        to: [OWNER_EMAIL],
        subject: `New Contact Message: ${subject}`,
        reply_to: email,
        html: `<p><strong>From:</strong> ${name} (${email})</p><p><strong>Message:</strong></p><p>${message}</p>`
      });
    } catch (emailErr) {
      console.error('Email error:', emailErr);
    }

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST: Newsletter Subscribe
app.post('/api/subscribe', async (req, res) => {
  try {
    const { email } = req.body;

    const { error } = await supabase
      .from('subscribers')
      .insert([{ email }]);

    if (error) throw error;

    try {
      await resend.emails.send({
        from: 'StyTab Newsletter <notifications@stytab.com>',
        to: [OWNER_EMAIL],
        subject: `New Subscriber: ${email}`,
        html: `<p>A new user has subscribed to the newsletter: <strong>${email}</strong></p>`
      });
    } catch (emailErr) {
      console.error('Email error:', emailErr);
    }

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
