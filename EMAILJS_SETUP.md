# EmailJS Setup — 3 Steps, 5 Minutes

## Step 1 — Create your EmailJS account
1. Go to https://www.emailjs.com
2. Click **Sign Up** → use your Gmail (zaighamm186@gmail.com)

---

## Step 2 — Add Gmail as your Email Service
1. In the dashboard → click **Email Services** → **Add New Service**
2. Choose **Gmail**
3. Click **Connect Account** → sign in with zaighamm186@gmail.com
4. Name it anything (e.g. `portfolio`)
5. Click **Create Service**
6. **Copy the Service ID** → looks like `service_xxxxxxx`

---

## Step 3 — Create an Email Template
1. Dashboard → **Email Templates** → **Create New Template**
2. Fill in the template exactly like this:

**To email:** zaighamm186@gmail.com  
**Subject:**
```
New Portfolio Message from {{name}}
```
**Body:**
```
You received a new message from your portfolio contact form.

Name:    {{name}}
Email:   {{email}}
Message:
{{message}}

---
Reply directly to: {{email}}
```
3. Click **Save**
4. **Copy the Template ID** → looks like `template_xxxxxxx`

---

## Step 4 — Get your Public Key
1. Dashboard → click your profile icon (top right) → **Account**
2. Go to the **General** tab
3. Under **API Keys** → **Copy** your Public Key → looks like `xxxxxxxxxxxx`

---

## Step 5 — Paste the 3 values into .env

Open the file: `fullstack-portfolio/.env`

Replace the placeholder values:
```
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxx
```

---

## Step 6 — Test it
1. Run `npm run dev`
2. Go to the Contact section
3. Fill the form and click **Send Message**
4. Check zaighamm186@gmail.com — you should receive the email within seconds ✅

---

## For Vercel Deployment
When deploying to Vercel, add the same 3 variables in:
**Vercel Dashboard → Your Project → Settings → Environment Variables**

| Key | Value |
|-----|-------|
| VITE_EMAILJS_SERVICE_ID | service_xxxxxxx |
| VITE_EMAILJS_TEMPLATE_ID | template_xxxxxxx |
| VITE_EMAILJS_PUBLIC_KEY | xxxxxxxxxxxx |
