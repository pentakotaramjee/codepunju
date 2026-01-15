# CodePunju Deployment Guide

This guide covers the deployment process for the CodePunju business website.

## Prerequisites

- Node.js 18+ installed
- Git repository set up
- Vercel account (recommended) or alternative hosting

## Environment Variables

Create a `.env.local` file in the project root with the following variables:

```env
# Database (for production, use a cloud database like Neon, Supabase, or PlanetScale)
DATABASE_URL="postgresql://username:password@localhost:5432/codepunju"

# Email service (for lead notifications)
RESEND_API_KEY="your_resend_api_key"
EMAIL_FROM="noreply@codepunju.cloud"

# Google Analytics (optional)
GA_TRACKING_ID="GA-XXXXXXXXXX"

# NextAuth (if implementing authentication)
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="https://codepunju.cloud"
```

## Database Setup

1. Choose a PostgreSQL database provider:
   - Neon (https://neon.tech) - Free tier available
   - Supabase (https://supabase.com) - Free tier available
   - PlanetScale (https://planetscale.com) - Free tier available

2. Update the `DATABASE_URL` in your environment variables

3. Run database migrations:
   ```bash
   npx prisma migrate deploy
   ```

4. Generate Prisma client:
   ```bash
   npx prisma generate
   ```

## Email Setup

For lead notifications, set up an email service:

1. Create account at Resend (https://resend.com) - Free tier available
2. Get your API key
3. Update the email environment variables
4. The contact form will automatically send notifications

## Deployment Options

### Option 1: Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch
4. Custom domain: codepunju.cloud

### Option 2: Other Platforms

#### Netlify
```bash
npm run build
# Deploy the .next folder
```

#### AWS Amplify
- Connect repository
- Set build settings:
  - Build command: `npm run build`
  - Build output: `.next`

#### Manual Server
```bash
npm run build
npm start
```

## Domain Setup

1. Purchase domain from a registrar (Namecheap, GoDaddy, etc.)
2. Point DNS to your hosting provider
3. For Vercel: Add domain in project settings

## SSL Certificate

Most hosting providers (including Vercel) provide automatic SSL certificates. No additional setup required.

## Performance Optimization

The application is built with performance in mind:

- Next.js App Router for optimal loading
- Image optimization with Next.js Image component
- Tailwind CSS for minimal CSS bundle
- Server-side rendering for better SEO

## Monitoring

### Vercel Analytics
- Automatically enabled on Vercel
- Monitor performance and user metrics

### Google Analytics
- Add GA_TRACKING_ID to environment variables
- Analytics script will be loaded automatically

### Error Monitoring
Consider adding Sentry or similar for error tracking in production.

## Backup Strategy

### Database
- Most cloud providers offer automatic backups
- Set up regular manual backups if needed

### Code
- All code is version controlled on Git
- Automatic deployments ensure consistency

### Assets
- Static assets are served via CDN
- Consider backup strategy for user-uploaded content (if any)

## Maintenance

### Regular Updates
- Keep dependencies updated: `npm audit fix`
- Update Next.js and other packages regularly
- Monitor for security vulnerabilities

### Content Updates
- Blog posts can be added via database or CMS integration
- Static content updates require code changes and redeployment

### Performance Monitoring
- Use Vercel Analytics to monitor Core Web Vitals
- Set up alerts for performance degradation

## Troubleshooting

### Build Issues
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check Node.js version compatibility

### Database Issues
- Verify DATABASE_URL format
- Check database connectivity
- Run migrations: `npx prisma migrate deploy`

### Email Issues
- Verify API key validity
- Check email service quotas
- Monitor email delivery logs

## Support

For deployment issues or questions:
- Check Vercel documentation
- Review Next.js deployment guides
- Contact the development team

## Security Checklist

- [ ] Environment variables not committed to Git
- [ ] Database credentials secure
- [ ] SSL certificate active
- [ ] Regular security updates
- [ ] Firewall configured (if applicable)
- [ ] Backup strategy in place
- [ ] Monitoring and alerting set up

## Performance Checklist

- [ ] Images optimized
- [ ] Bundle size reasonable
- [ ] Core Web Vitals passing
- [ ] SEO meta tags present
- [ ] Sitemap submitted to search engines
- [ ] Robots.txt configured
- [ ] CDN enabled for static assets