# HeadacheRecovery Platform - Supabase Setup Instructions

## 🚀 Database Setup

### Step 1: Run the Database Schema

1. Open your Supabase project dashboard
2. Go to the SQL Editor
3. Copy and paste the contents of `database_schema.sql` into a new query
4. Execute the query to create all tables, types, and policies

### Step 2: Configure Authentication

1. In your Supabase dashboard, go to **Authentication > Settings**
2. Enable **Email confirmation** (recommended)
3. Set your **Site URL** to your domain (e.g., `https://headacherecovery.com`)
4. Configure **Email templates** for a branded experience

### Step 3: Set Environment Variables

Create a `.env.local` file in your project root:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Step 4: Deploy Edge Functions

The following edge functions are included:

1. **create-user-profile** - Creates user profiles after registration
2. **check-program-eligibility** - Verifies if users can access the program

Deploy them using the Supabase CLI:
```bash
supabase functions deploy create-user-profile
supabase functions deploy check-program-eligibility
```

## 📊 Database Schema Overview

### Core Tables:

1. **user_profiles** - Extended user information
   - Links to `auth.users`
   - Stores role (general/diagnosed/admin)
   - Tracks headache diagnosis information

2. **journal_entries** - Headache journal data
   - Daily headache tracking
   - Pain levels, triggers, symptoms
   - Medication tracking

3. **program_enrollments** - Program access and progress
   - Enrollment status tracking
   - Progress percentage
   - Start/completion dates

4. **program_progress** - Detailed module progress
   - Individual module completion
   - Progress notes

5. **payments** - Payment transaction records
   - Stripe integration ready
   - Multiple product types supported

### User Roles:

- **general**: Regular users (Journal access only)
- **diagnosed**: Users with headache diagnosis (Program access)
- **admin**: Administrative access

## 🔐 Security Features

- **Row Level Security (RLS)** enabled on all tables
- Users can only access their own data
- Secure authentication flow
- Type-safe database operations

## 🔄 Integration Benefits

This unified schema supports:

✅ **Single source of truth** for all user data  
✅ **Shared authentication** across Journal and Program  
✅ **Seamless data flow** from Journal to Program  
✅ **Centralized payment processing**  
✅ **Unified CRM capabilities**  
✅ **Cost reduction** (one Supabase instance)

## 📱 Multi-Project Architecture

- **HeadacheRecovery.com** - Marketing site with authentication
- **Journal App** - PWA for daily tracking
- **Program App** - Structured recovery program
- **Shared Backend** - Single Supabase instance

## 🛠️ Next Steps

1. Run the database schema
2. Configure authentication settings
3. Set up environment variables
4. Deploy edge functions
5. Test the integration with your existing projects

This foundation will support your multi-project ecosystem while minimizing costs and complexity!