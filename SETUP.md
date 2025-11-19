# Portfolio Setup Guide

## Contact Form Configuration

The contact form is integrated with **EmailJS** for sending emails directly from the client-side.

### Step 1: Create EmailJS Account
1. Visit [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account

### Step 2: Configure EmailJS
1. **Create an Email Service:**
   - Go to Email Services
   - Click "Add New Service"
   - Choose Gmail (or your preferred provider)
   - Connect your email account
   - Copy the **Service ID**

2. **Create an Email Template:**
   - Go to Email Templates
   - Click "Create New Template"
   - Use this template structure:
   ```
   Subject: New Portfolio Contact from {{from_name}}
   
   From: {{from_name}} ({{from_email}})
   
   Message:
   {{message}}
   ```
   - Copy the **Template ID**

3. **Get Your Public Key:**
   - Go to Account → General
   - Find your **Public Key**

### Step 3: Update Contact.tsx
Open `components/sections/Contact.tsx` and replace:
```typescript
service_id: 'service_xxxxxxx',    // Replace with your Service ID
template_id: 'template_xxxxxxx',  // Replace with your Template ID
user_id: 'xxxxxxxxxxxxxxx',       // Replace with your Public Key
```

### Step 4: Test the Form
1. Run the development server: `npm run dev`
2. Navigate to the Contact section
3. Submit a test message
4. Check your email inbox

## Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy (it will auto-detect Next.js configuration)
5. Your portfolio will be live at `https://your-project.vercel.app`

### Environment Variables (Optional)
For better security, you can move EmailJS credentials to environment variables:
1. Create `.env.local` file
2. Add your credentials:
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```
3. Update Contact.tsx to use `process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID`

## Development Commands

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Tech Stack
- **Framework:** Next.js 14.2 (App Router)
- **Language:** TypeScript 5.4
- **Styling:** Tailwind CSS 3.4
- **Animations:** Framer Motion 11.2
- **Icons:** Lucide React
- **Contact:** EmailJS
