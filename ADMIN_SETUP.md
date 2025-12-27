# Admin Panel & Email Notifications Setup

## Admin Panel Access

### Login Credentials
- **URL:** `https://your-domain.com/admin/login`
- **Demo Email:** `admin@svisraelhub.com`
- **Demo Password:** `admin123`

⚠️ **Important:** Change these credentials in production!

### Features
The admin panel allows you to:
1. **Manage Companies** - Add, edit, and delete company listings
2. **Manage Jobs** - Post and manage job openings
3. **Manage Events** - Create and update community events
4. **View Community Members** - See all signups with their details

## Email Notifications

### Current Setup
Community signups are currently logged to the console. To receive actual email notifications, you need to configure an email service.

### Recommended Email Services

#### Option 1: Resend (Recommended for ease of use)
1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Add to Vercel environment variables:
   ```
   RESEND_API_KEY=your_api_key_here
   ```
4. Uncomment the Resend code in `api/send-notification.ts`
5. Install package: `pnpm add resend`

#### Option 2: SendGrid
1. Sign up at [sendgrid.com](https://sendgrid.com)
2. Get your API key
3. Add to Vercel environment variables:
   ```
   SENDGRID_API_KEY=your_api_key_here
   ```
4. Uncomment the SendGrid code in `api/send-notification.ts`
5. Install package: `pnpm add @sendgrid/mail`

#### Option 3: AWS SES
1. Set up AWS SES in your AWS account
2. Add credentials to Vercel environment variables
3. Implement AWS SES in `api/send-notification.ts`

### Email Configuration Steps

1. **Choose your email service provider** (Resend recommended)

2. **Update environment variables in Vercel:**
   - Go to your Vercel project dashboard
   - Navigate to Settings → Environment Variables
   - Add your API key

3. **Update the admin email:**
   - Open `src/pages/Community.tsx`
   - Change line 66: `to: "your-admin-email@example.com"`

4. **Deploy:**
   ```bash
   npx vercel --prod
   ```

## Data Storage

Currently, data is stored in:
- **localStorage** (temporary, for demo purposes)
- **In-memory state** (resets on page refresh)

### For Production:
Integrate a database like:
- **Supabase** (PostgreSQL, easy setup)
- **Firebase** (NoSQL, real-time)
- **MongoDB Atlas** (NoSQL)
- **Prisma + PostgreSQL** (for full control)

## Security Notes

1. **Change default admin credentials** in `AdminLogin.tsx`
2. **Implement proper authentication** (JWT, OAuth, etc.)
3. **Add authorization middleware** to protect admin routes
4. **Use environment variables** for sensitive data
5. **Enable CORS properly** in production
6. **Add rate limiting** to prevent spam

## Testing the Admin Panel

1. Navigate to `/admin/login`
2. Use the demo credentials to login
3. Try adding a company, job, or event
4. Go to `/community` and submit a signup
5. Check the admin panel's Members tab to see the new signup

## Local Development

The dev server is running on: `http://localhost:8080`

Access the admin panel at: `http://localhost:8080/admin/login`

## Email Notification Flow

```
User Submits Community Form
    ↓
Data saved to localStorage
    ↓
API call to /api/send-notification
    ↓
Email sent to admin
    ↓
Admin receives notification with member details
```

## Next Steps

1. ✅ Admin panel created
2. ✅ Email notification structure ready
3. ⏳ Configure email service (Resend/SendGrid)
4. ⏳ Add database integration
5. ⏳ Implement proper authentication
6. ⏳ Add file upload for company logos
7. ⏳ Create email templates

## Support

For issues or questions, contact: [your-email@example.com]

