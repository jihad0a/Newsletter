import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
const OWNER_EMAIL = Deno.env.get('OWNER_EMAIL') || 'stytab00@gmail.com'

serve(async (req) => {
  try {
    const payload = await req.json()
    const { table, record, type } = payload

    console.log(`Processing ${type} on ${table}`)

    if (type !== 'INSERT') {
      return new Response(JSON.stringify({ message: 'Ignore non-insert' }), { status: 200 })
    }

    let subject = ''
    let htmlContent = ''

    if (table === 'orders') {
      subject = `[NEW ORDER] #${record.order_number} from ${record.full_name}`
      
      htmlContent = `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #333; border: 1px solid #eee; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
          <div style="background: #000; color: #fff; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px; letter-spacing: 4px; text-transform: uppercase;">StyTab</h1>
            <p style="margin: 10px 0 0; font-size: 10px; letter-spacing: 2px; opacity: 0.7;">NEW ORDER RECEIVED</p>
          </div>
          
          <div style="padding: 30px;">
            <div style="margin-bottom: 30px;">
              <h2 style="font-size: 16px; margin: 0 0 15px; text-transform: uppercase; border-bottom: 1px solid #eee; padding-bottom: 10px;">Order Details</h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #666; font-size: 13px;">Order Number</td>
                  <td style="padding: 8px 0; text-align: right; font-weight: bold;">${record.order_number}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666; font-size: 13px;">Total Amount</td>
                  <td style="padding: 8px 0; text-align: right; font-weight: bold; color: #000; font-size: 18px;">৳${record.total}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666; font-size: 13px;">Payment Method</td>
                  <td style="padding: 8px 0; text-align: right; font-weight: bold;">${record.payment_method}</td>
                </tr>
              </table>
            </div>

            <div style="margin-bottom: 30px;">
              <h2 style="font-size: 16px; margin: 0 0 15px; text-transform: uppercase; border-bottom: 1px solid #eee; padding-bottom: 10px;">Customer Logistics</h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #666; font-size: 13px;">Name</td>
                  <td style="padding: 8px 0; text-align: right; font-weight: medium;">${record.full_name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666; font-size: 13px;">Mobile</td>
                  <td style="padding: 8px 0; text-align: right; font-weight: medium;">${record.mobile}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666; font-size: 13px;">Email</td>
                  <td style="padding: 8px 0; text-align: right; font-weight: medium;">${record.email || 'N/A'}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666; font-size: 13px;">Drop Location</td>
                  <td style="padding: 8px 0; text-align: right; font-weight: medium; line-height: 1.4;">
                    ${record.address}<br/>
                    ${record.area}, ${record.city}
                  </td>
                </tr>
              </table>
            </div>

            <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee;">
              <a href="https://supabase.com/dashboard/project/awwkypwqlskxlvaywxlp/editor" style="display: inline-block; background: #000; color: #fff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">View in Dashboard</a>
            </div>
          </div>
        </div>
      `
    } else if (table === 'contact_submissions') {
      subject = `[CONTACT] ${record.subject || 'Message from ' + record.name}`
      htmlContent = `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #333; border: 1px solid #eee; border-radius: 12px; overflow: hidden;">
          <div style="background: #f5f5f5; padding: 20px; border-bottom: 2px solid #000;">
            <p style="margin: 0; font-size: 10px; letter-spacing: 2px; color: #666; font-weight: bold;">NEW CONTACT SUBMISSION</p>
          </div>
          <div style="padding: 30px;">
            <p><strong>From:</strong> ${record.name} (${record.email})</p>
            <p><strong>Subject:</strong> ${record.subject || '(No Subject)'}</p>
            <div style="background: #fff; padding: 20px; border-radius: 8px; border: 1px solid #eee; margin-top: 20px; line-height: 1.6;">
              ${record.message.replace(/\n/g, '<br/>')}
            </div>
          </div>
        </div>
      `
    } else if (table === 'subscribers') {
      subject = `[SUBSCRIBER] ${record.email} joined the newsletter`
      htmlContent = `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 40px; text-align: center; border: 1px solid #eee; border-radius: 12px;">
          <h2 style="margin: 0 0 20px; font-size: 20px;">New Archive Subscriber</h2>
          <div style="background: #000; color: #fff; padding: 20px; display: inline-block; border-radius: 8px; font-family: monospace; font-size: 18px; letter-spacing: 1px;">
            ${record.email}
          </div>
          <p style="margin-top: 20px; color: #666; font-size: 14px;">This email has been added to your primary notification list.</p>
        </div>
      `
    }

    if (subject && htmlContent) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "StyTab Notifications <onboarding@resend.dev>",
          to: [OWNER_EMAIL],
          subject: subject,
          html: htmlContent,
        }),
      });

      const data = await res.json();
      console.log('Resend Response:', data);

      if (!res.ok) {
        throw new Error(`Resend API error: ${JSON.stringify(data)}`);
      }
    }

    return new Response(JSON.stringify({ success: true }), { 
      headers: { 'Content-Type': 'application/json' },
      status: 200 
    })
  } catch (error) {
    console.error('Function Error:', error.message)
    return new Response(JSON.stringify({ error: error.message }), { 
      headers: { 'Content-Type': 'application/json' },
      status: 500 
    })
  }
})
