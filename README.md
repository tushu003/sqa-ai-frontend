This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# SQA AI Application

## Authentication Protection

The application implements standard authentication protection for protected routes:

### Protected Routes

- **Assessment Page** (`/assessment`): Requires user authentication to access

### How it Works

1. **AuthGuard Component**: Wraps protected pages and checks authentication status
2. **Automatic Redirect**: Unauthenticated users are redirected to login with return URL
3. **Token Validation**: Validates JWT tokens against the backend API
4. **Navigation Visibility**: Assessment link is always visible in navigation
5. **Smart Redirect**: When unauthenticated users click Assessment, they're redirected to login with return URL

### Implementation Details

- **AuthGuard**: Located in `app/_components/auth-guard.tsx`
- **Auth Utilities**: Located in `lib/auth.ts`
- **Protected Pages**: Assessment page is wrapped with AuthGuard
- **Login Redirect**: After successful login, users are redirected to their intended destination

### Usage

To protect a new route, simply wrap the page component with the AuthGuard:

```tsx
import AuthGuard from "@/app/_components/auth-guard";

export default function ProtectedPage() {
  return (
    <AuthGuard>
      <div>Protected content here</div>
    </AuthGuard>
  );
}
```
