# Magic SDK Setup Guide

This guide walks you through setting up Magic SDK for passwordless authentication in EmberDocs.

## What is Magic SDK?

Magic SDK provides passwordless authentication via "magic links" - users enter their email and receive a secure link to sign in. No passwords required.

## Prerequisites

- A Magic.link account (free tier available)
- Access to your EmberDocs deployment environment variables

## Step 1: Create a Magic.link Account

1. Visit [https://magic.link/](https://magic.link/)
2. Click "Get Started" or "Sign Up"
3. Create an account using your email address
4. Verify your email address

## Step 2: Create a New Application

1. Log in to the [Magic Dashboard](https://dashboard.magic.link/)
2. Click "Create New App" or "Add Application"
3. Fill in the application details:
   - **App Name**: EmberDocs (or your preferred name)
   - **Environment**: Choose "Production" for live sites, "Test" for development
4. Click "Create App"

## Step 3: Get Your API Keys

After creating your app, you'll see two keys:

1. **Publishable Key** (starts with `pk_live_` or `pk_test_`)
   - This is safe to expose in client-side code
   - Used in `NEXT_PUBLIC_MAGIC_PUBLISHABLE_KEY`

2. **Secret Key** (starts with `sk_live_` or `sk_test_`)
   - **Never expose this in client-side code**
   - Used in `MAGIC_SECRET_KEY` (server-side only)

## Step 4: Configure Environment Variables

Add the following to your `.env.local` file (for local development) or your deployment platform's environment variables (for production):

```bash
# Magic SDK Keys
NEXT_PUBLIC_MAGIC_PUBLISHABLE_KEY=pk_live_YOUR_PUBLISHABLE_KEY_HERE
MAGIC_SECRET_KEY=sk_live_YOUR_SECRET_KEY_HERE

# Enable editing feature
NEXT_PUBLIC_EMBERDOCS_ENABLE_EDITING=true

# Allowed editor emails (comma-separated)
EMBERDOCS_ALLOWED_EDITORS=editor1@example.com,editor2@example.com
```

### Important Notes:

- **Publishable Key**: Must have `NEXT_PUBLIC_` prefix to be available in client-side code
- **Secret Key**: Never use `NEXT_PUBLIC_` prefix - keep it server-side only
- **Email Allowlist**: Only emails in this list can authenticate. Separate multiple emails with commas (no spaces)

## Step 5: Test Your Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to any documentation page
3. Click "Login to Edit" button
4. Enter an email address that's in your `EMBERDOCS_ALLOWED_EDITORS` list
5. Check your email for the magic link
6. Click the link to authenticate
7. You should now see "Edit Metadata" button and be able to edit frontmatter

## Troubleshooting

### "Magic SDK not configured" Error

- Verify `NEXT_PUBLIC_MAGIC_PUBLISHABLE_KEY` is set correctly
- Make sure the key starts with `pk_live_` or `pk_test_`
- Restart your development server after adding environment variables

### "Email not authorized" Error

- Check that the email is in your `EMBERDOCS_ALLOWED_EDITORS` list
- Verify there are no extra spaces in the email list
- Emails are case-insensitive, but must match exactly

### Magic Link Not Received

- Check your spam/junk folder
- Verify the email address is correct
- Check Magic Dashboard for any delivery issues
- Ensure your Magic account is in good standing

### Authentication Works But Can't Save

- Verify `MAGIC_SECRET_KEY` is set correctly (server-side)
- Check that the key starts with `sk_live_` or `sk_test_`
- Ensure `NEXT_PUBLIC_EMBERDOCS_ENABLE_EDITING=true` is set
- Check server logs for authentication errors

## Security Best Practices

1. **Never commit secrets**: Keep `MAGIC_SECRET_KEY` out of version control
2. **Use environment-specific keys**: Use test keys for development, production keys for live sites
3. **Limit email allowlist**: Only add emails that need editing access
4. **Rotate keys periodically**: Update your keys if they're compromised
5. **Monitor usage**: Check Magic Dashboard for unusual activity

## Production Deployment

When deploying to production:

1. Use production Magic keys (`pk_live_` and `sk_live_`)
2. Set environment variables in your hosting platform (Vercel, Netlify, etc.)
3. Ensure `NEXT_PUBLIC_EMBERDOCS_ENABLE_EDITING=true` is set
4. Configure `EMBERDOCS_ALLOWED_EDITORS` with production email addresses
5. Test authentication flow in production before going live

## Magic SDK Pricing

- **Free Tier**: Up to 1,000 MAU (Monthly Active Users)
- **Paid Plans**: Available for higher usage
- See [Magic Pricing](https://magic.link/pricing) for current rates

## Additional Resources

- [Magic SDK Documentation](https://magic.link/docs)
- [Magic Dashboard](https://dashboard.magic.link/)
- [Magic Support](https://magic.link/support)

