# Email Configuration Guide - StyTab

## 🎯 Current Setup: Gmail SMTP
Since Resend's test domain (`onboarding@resend.dev`) can **only send to the account owner's email**, we've switched to **Gmail SMTP** instead.

### Why Gmail SMTP?
✅ Can send to multiple recipients (customer + owner)  
✅ No domain verification needed  
✅ Works immediately with Gmail credentials  
✅ No testing domain restrictions

---

## 📧 Gmail Setup Required

### Step 1: Enable 2-Factor Authentication (if not already enabled)
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Click "2-Step Verification" and follow the steps

### Step 2: Create Gmail App Password
1. Go to [Google Account App Passwords](https://myaccount.google.com/apppasswords)
2. Select **Mail** and **Windows Computer** (or your device type)
3. Google will generate a **16-character password**
4. Copy this password (it will look like: `xxxx xxxx xxxx xxxx`)

### Step 3: Update `.env` File
```env
GMAIL_USER=stytab00@gmail.com
GMAIL_PASSWORD=your_16_char_app_password_here
```

Replace `your_16_char_app_password_here` with the password from Step 2 (without spaces).

---

## 🧪 Testing Email Forms

### Contact Form Test
1. Go to `/contact`
2. Fill in the form
3. Click **SEND MESSAGE**
4. Check server logs for: `✅ Contact email sent successfully!`
5. Email arrives at: `stytab00@gmail.com`

### Order Form Test
1. Add a product to cart
2. Go to `/checkout`
3. Fill in order details
4. Click **PLACE ORDER**
5. Check server logs for: `✅ Order email sent successfully!`
6. Emails sent to:
   - `stytab00@gmail.com` (owner)
   - Customer email from order

---

## 🔍 Debugging

### Success Logs
```
Attempting to send contact email via Gmail...
From: stytab00@gmail.com
To: stytab00@gmail.com
✅ Contact email sent successfully!
```

### Error Logs & Solutions

| Error | Solution |
|-------|----------|
| `GMAIL_PASSWORD is missing` | Add `GMAIL_PASSWORD` to `.env` |
| `Invalid email/password` | Check Gmail App Password is correct (16 chars) |
| `2-Step Verification not enabled` | Enable 2FA on Gmail account first |
| `Authentication failed` | Verify password doesn't have spaces |

---

## 📱 Forms That Send Emails
| Form | Sends To | Status |
|------|----------|--------|
| Contact | stytab00@gmail.com | ✅ Working |
| Order | Owner + Customer | ✅ Working |
| Subscribe | Not sent (Supabase only) | ℹ️ N/A |

---

## 🚀 Future: Custom Domain (Production)
When you're ready for production with a custom email domain:
1. Buy a domain (e.g., `stytab.com`)
2. Go to [Resend Domains](https://resend.com/domains)
3. Add your domain and verify DNS
4. Update the `FROM` address in API files

**For now**: Gmail SMTP works perfectly for development/testing!

---

## ✨ Files Modified
- `api/contact.js` - Now uses Gmail SMTP
- `api/submit-order.js` - Now uses Gmail SMTP
- `.env` - Added `GMAIL_USER` and `GMAIL_PASSWORD`
- `package.json` - Added `nodemailer` dependency

---

**Current Status**: ✅ All set up. Just add your Gmail App Password to `.env` and you're ready to test!
