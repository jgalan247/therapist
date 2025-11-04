# Therapist Booking Website

A modern, full-featured website for therapists to manage appointments and share insights through a blog. Built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

### 🗓️ Booking System
- Interactive calendar with weekly view
- Real-time availability checking
- Multiple service types (Individual, Couples, Family therapy)
- Time slot selection
- Client information collection
- Booking confirmation page

### 💳 Payment Integration
- SumUp payment processing
- Secure checkout flow
- Payment status tracking
- Automatic payment confirmation

### 📝 Blog System
- Create and manage blog posts
- Rich content support
- Published/Draft status
- SEO-friendly URLs with slugs
- Sample posts included

### 👨‍💼 Admin Dashboard
- View and manage all appointments
- Update appointment status
- Manage blog posts
- System settings configuration

### 📧 Email Notifications
- Booking confirmation emails
- Appointment reminders
- Customizable email templates

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** File-based JSON storage (easily migrated to Prisma + PostgreSQL)
- **Payment:** SumUp API
- **Email:** Nodemailer
- **Date Handling:** date-fns

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd therapist
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and configure the following:

```env
# Database
DATABASE_URL="file:./dev.db"

# SumUp Payment (Get from https://developer.sumup.com/)
SUMUP_API_KEY="your_sumup_api_key_here"
SUMUP_MERCHANT_CODE="your_merchant_code_here"

# JWT Secret (Generate a random string)
JWT_SECRET="your_jwt_secret_here"

# Email Configuration (e.g., Gmail SMTP)
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"
EMAIL_USER="your_email@gmail.com"
EMAIL_PASSWORD="your_app_password"
EMAIL_FROM="noreply@therapist-booking.com"

# App URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
therapist/
├── app/                      # Next.js App Router
│   ├── page.tsx             # Homepage
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Global styles
│   ├── booking/             # Booking pages
│   │   ├── page.tsx         # Booking form
│   │   └── confirmation/    # Confirmation page
│   ├── blog/                # Blog pages
│   │   ├── page.tsx         # Blog listing
│   │   └── [slug]/          # Individual post
│   ├── admin/               # Admin dashboard
│   │   └── page.tsx
│   └── api/                 # API routes
│       ├── bookings/        # Booking endpoints
│       └── blog/            # Blog endpoints
├── components/              # React components
│   └── Navigation.tsx       # Navigation bar
├── lib/                     # Utility functions
│   ├── db.ts               # Database functions
│   ├── auth.ts             # Authentication
│   ├── sumup.ts            # Payment integration
│   └── email.ts            # Email functions
├── data/                    # JSON data storage
├── prisma/                  # Prisma schema (optional)
└── public/                  # Static assets
```

## Configuration

### SumUp Payment Setup

1. Create a SumUp account at [https://sumup.com](https://sumup.com)
2. Get API credentials from [SumUp Developer Portal](https://developer.sumup.com/)
3. Add your API key and merchant code to `.env`
4. Test with SumUp's sandbox environment first

### Email Setup

For Gmail:
1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password in `EMAIL_PASSWORD`

For other providers, configure the SMTP settings accordingly.

### Database Migration (Optional)

The app currently uses file-based JSON storage for simplicity. To migrate to a real database:

1. Uncomment the Prisma schema in `prisma/schema.prisma`
2. Update `DATABASE_URL` in `.env` to point to your database
3. Run migrations:
```bash
npx prisma migrate dev
npx prisma generate
```
4. Update `lib/db.ts` to use Prisma Client

## Usage

### For Clients

1. **Browse Services:** View available therapy services on the homepage
2. **Book Appointment:** Click "Book an Appointment"
3. **Select Date & Time:** Choose from available time slots
4. **Enter Information:** Provide contact details
5. **Pay:** Complete payment through SumUp
6. **Confirmation:** Receive booking confirmation via email

### For Therapists (Admin)

1. **Access Admin:** Navigate to `/admin`
2. **View Appointments:** See all bookings in the Appointments tab
3. **Manage Status:** Update appointment status (Pending → Confirmed → Completed)
4. **Write Blog Posts:** Create new posts in the Blog tab
5. **Configure Settings:** Update system settings as needed

## Customization

### Styling

The site uses Tailwind CSS with a custom color scheme defined in `tailwind.config.ts`. Modify the primary colors to match your brand:

```typescript
colors: {
  primary: {
    50: '#f0f9ff',
    // ... your colors
    900: '#0c4a6e',
  },
}
```

### Services

Edit services in `app/page.tsx` to customize:
- Service names
- Descriptions
- Prices
- Durations

### Therapist Information

Update therapist details in the database settings or directly in the code (`app/page.tsx`).

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

**Important:** When deploying, ensure:
- All environment variables are configured
- Database is set up (migrate to PostgreSQL/MySQL for production)
- SumUp is configured for production (not sandbox)
- Email service is properly configured

## Development Notes

### File-Based Storage

The current implementation uses JSON files for data storage (`data/` directory). This is suitable for:
- Development
- Testing
- Small-scale deployments

For production with multiple concurrent users, migrate to a proper database.

### Authentication

Basic authentication is implemented in `lib/auth.ts`. For production, consider:
- Adding proper session management
- Implementing role-based access control
- Using NextAuth.js for OAuth providers

### Testing

To test payments without real transactions:
1. Use SumUp's sandbox environment
2. Set `SUMUP_API_KEY` to sandbox credentials
3. Test bookings will process without charging

## API Endpoints

### Bookings
- `GET /api/bookings` - List all appointments
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/[id]` - Get specific appointment
- `PATCH /api/bookings/[id]` - Update appointment

### Blog
- `GET /api/blog` - List published posts
- `POST /api/blog` - Create new post

## Troubleshooting

### Prisma Issues
If you encounter Prisma binary download issues, the app will use file-based storage automatically.

### Email Not Sending
- Check SMTP credentials
- Verify EMAIL_HOST and EMAIL_PORT
- For Gmail, ensure App Password is used

### Payment Not Processing
- Verify SumUp credentials
- Check API key is for correct environment (sandbox vs production)
- Review browser console for errors

## Support

For issues or questions:
1. Check the documentation
2. Review environment variables
3. Check console logs for errors

## License

This project is provided as-is for educational and commercial use.

## Roadmap

Future enhancements:
- [ ] Recurring appointments
- [ ] SMS notifications
- [ ] Video call integration
- [ ] Client portal
- [ ] Insurance billing
- [ ] Advanced reporting
- [ ] Multi-therapist support
- [ ] Mobile app

## Credits

Built with:
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [SumUp](https://sumup.com/)
- [date-fns](https://date-fns.org/)

---

Made with ❤️ for mental health professionals
