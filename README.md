# Karishma Kaushal - Portfolio

A modern, responsive full stack developer portfolio built with React, Vite, TypeScript, TailwindCSS, and Supabase.

## Features

- **Modern Design**: Clean, professional UI with smooth animations and transitions
- **Responsive**: Fully responsive design that works on all devices
- **Dark/Light Mode**: Theme toggle with localStorage persistence
- **Smooth Scrolling**: Navigate seamlessly between sections
- **Contact Form**: Integrated contact form with Supabase backend
- **Project Showcase**: Detailed project cards with tech stacks
- **Skills Display**: Organized skills by category
- **Social Links**: Quick access to GitHub, LinkedIn, and email

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- TailwindCSS
- Lucide React (icons)

### Backend
- Supabase (Database & Serverless Functions)
- PostgreSQL with Row Level Security

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the local email backend (for local development)**
   ```bash
   npm install express cors axios
   node server.cjs
   ```
   This will start a local server at `http://localhost:5000` to handle contact form submissions and send emails using Resend.

4. **Environment Variables**

   The `.env` file is already configured with Supabase credentials (for production/deployment):
   ```
   VITE_SUPABASE_URL=<your-supabase-url>
   VITE_SUPABASE_ANON_KEY=<your-supabase-anon-key>
   ```

5. **Start the React development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

   > **Note:**
   > - In local development, the contact form sends requests to `http://localhost:5000/contact` (handled by `server.cjs`).
   > - For production, the contact form should point to your deployed backend (Supabase Edge Function or other server).

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
project/
├── src/
│   ├── components/        # React components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── context/          # React contexts
│   │   └── ThemeContext.tsx
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # App entry point
│   └── index.css         # Global styles
├── supabase/
│   └── functions/        # Supabase Edge Functions
│       └── contact/      # Contact form handler
└── public/               # Static assets
```

## Features Breakdown

### Hero Section
- Eye-catching introduction with gradient text
- Call-to-action buttons
- Social media links
- Resume download button

### About Section
- Professional bio
- Highlight cards for key skills
- Engaging layout with visual elements

### Skills Section
- Categorized skills (Frontend, Backend, Database, Tools)
- Color-coded categories with icons
- Hover effects and animations

### Projects Section
- Detailed project cards
- Feature lists
- Tech stack badges
- GitHub links

### Contact Section
- Working contact form
- Form validation
- Success/error messages
- Contact information display
- **Local email backend:** Uses `server.cjs` (Express) to send emails via Resend when running locally

### Footer
- Quick navigation links
- Social media connections
- Copyright information

## Dark/Light Mode

The theme toggle button in the navbar allows users to switch between dark and light modes. The preference is saved in localStorage and persists across sessions.

## Contact Form

### Local Development
The contact form sends data to the local Express server (`server.cjs`), which uses the Resend API to send emails to your inbox.

### Production/Deployment
The contact form can be configured to use Supabase Edge Functions to store messages in a PostgreSQL database and/or send emails.

### How it works (local):
1. User fills out the form (name, email, message)
2. Client-side validation ensures all fields are filled
3. Data is sent to the local Express server (`http://localhost:5000/contact`)
4. The server sends an email using Resend
5. User receives success/error feedback

### How it works (production):
1. User fills out the form (name, email, message)
2. Client-side validation ensures all fields are filled
3. Data is sent to Supabase Edge Function
4. Edge Function validates and stores message in database (and can send email)
5. User receives success/error feedback

## Customization

### Update Personal Information

Edit the content in each component file:
- **Hero.tsx**: Name, role, introduction
- **About.tsx**: Bio and highlights
- **Skills.tsx**: Skills list
- **Projects.tsx**: Project details
- **Contact.tsx**: Contact information

### Styling

The project uses TailwindCSS. Customize colors, spacing, and other styles in:
- `tailwind.config.js`: Theme configuration
- `src/index.css`: Global styles and custom animations

## Database Schema

The contact form uses the following table structure:

```sql
contact_messages (
  id: uuid (primary key)
  name: text
  email: text
  message: text
  created_at: timestamptz
  read: boolean
)
```

Row Level Security (RLS) is enabled:
- Anyone can submit messages (INSERT)
- Only authenticated users can read messages (SELECT)

## Deployment

### Deploy to Vercel

```bash
npm run build
vercel --prod
```

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Environment Variables

Make sure to set up the following environment variables in your deployment platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## License

MIT License - Feel free to use this portfolio template for your own projects!

## Contact

**Karishma Kaushal**
- Email: kaushalkarishma3010@gmail.com
- GitHub: [@kaushalkarishma](https://github.com/kaushalkarishma)
- LinkedIn: [karishma-kaushal](https://in.linkedin.com/in/karishma-kaushal-8a09952b6)

---

Made with React, TypeScript, TailwindCSS, and Supabase
