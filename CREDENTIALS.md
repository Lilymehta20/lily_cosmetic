# Luméa Beauty — Credentials & Configuration

> **Security note:** These are **demo credentials** for development and presentation only. Replace all values before going to production.

---

## Admin Dashboard (Demo)

| Field | Value |
|-------|-------|
| **URL** | `/admin` (not implemented — connect your backend) |
| **Email** | `admin@lumeabeauty.com` |
| **Password** | `LumeaAdmin2026!` |
| **Role** | Super Admin |

## Customer Test Account

| Field | Value |
|-------|-------|
| **Email** | `customer@demo.com` |
| **Password** | `DemoUser123!` |

---

## API Keys (Placeholder — Replace for Production)

### Email / Newsletter (e.g. Mailchimp, SendGrid)

```env
SENDGRID_API_KEY=SG.xxxxxxxxxxxxxxxxxxxxxxxx
NEWSLETTER_LIST_ID=abc123def456
CONTACT_TO_EMAIL=hello@lumeabeauty.com
```

### Payment Gateway (Stripe Test Mode)

```env
STRIPE_PUBLISHABLE_KEY=pk_test_51xxxxxxxxxxxxxxxxxxxxxxxx
STRIPE_SECRET_KEY=sk_test_51xxxxxxxxxxxxxxxxxxxxxxxx
```

### Test Card (Stripe)

| Field | Value |
|-------|-------|
| **Card Number** | `4242 4242 4242 4242` |
| **Expiry** | Any future date (e.g. `12/34`) |
| **CVC** | Any 3 digits (e.g. `123`) |
| **ZIP** | Any 5 digits |

### Analytics (Google Analytics 4)

```env
GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### Image CDN (Optional)

```env
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=xxxxxxxxxxxxxxxxxxxx
```

---

## Deployment Tokens

Store these in your environment or CI secrets — **never commit real tokens to git**.

| Platform | Variable | How to obtain |
|----------|----------|---------------|
| **Netlify** | `NETLIFY_AUTH_TOKEN` | [Netlify User Settings → Applications](https://app.netlify.com/user/applications) |
| **Vercel** | `VERCEL_TOKEN` | [Vercel Account → Tokens](https://vercel.com/account/tokens) |
| **GitHub** | `GITHUB_TOKEN` | GitHub → Settings → Developer settings → PAT |

---

## Contact & Business Info (Site Content)

| Field | Value |
|-------|-------|
| **Brand** | Luméa Beauty |
| **Email** | hello@lumeabeauty.com |
| **Phone** | +33 1 23 45 67 89 |
| **Address** | 42 Rue de la Beauté, 75001 Paris, France |
| **Hours** | Mon–Fri, 9am–6pm CET |

---

## Social Media (Placeholder Links)

| Platform | Handle |
|----------|--------|
| Instagram | @lumeabeauty |
| Facebook | /lumeabeauty |
| Pinterest | /lumeabeauty |
| TikTok | @lumeabeauty |

---

## Local Storage Keys (Used by Site)

| Key | Purpose |
|-----|---------|
| `lumea_cart` | Shopping cart JSON |
| `lumea_wishlist` | Wishlist product IDs |

Clear in browser DevTools → Application → Local Storage to reset.

---

## Environment File Template

Create `.env` in project root (add `.env` to `.gitignore`):

```env
# Copy this file to .env and fill in real values
ADMIN_EMAIL=admin@lumeabeauty.com
ADMIN_PASSWORD=LumeaAdmin2026!
STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
SENDGRID_API_KEY=your_sendgrid_key
NETLIFY_AUTH_TOKEN=your_netlify_token
VERCEL_TOKEN=your_vercel_token
```
