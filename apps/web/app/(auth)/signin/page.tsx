import type { Metadata } from 'next';
import { AuthForm } from './login-form';

export const metadata: Metadata = {
  title: 'Sign In — Eventrea',
  description:
    'Sign in or create your Eventrea account to discover and manage events.',
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  console.log(callbackUrl);
  return <AuthForm callbackUrl={callbackUrl} />;
}
