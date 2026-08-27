'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export const isAuthenticated = async () => {
  return !!(await cookies()).get('Authentication');
};

export async function signIn(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const callbackUrl = (formData.get('callbackUrl') as string) || '/home';

  try {
    const response = await fetch(`${process.env.BACKEND_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json();
      return {
        success: false,
        error: error.message || 'Invalid credentials',
      };
    }
    const data = await response.json();
    const cookieStore = await cookies();
    cookieStore.set('Authentication', data.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 15 * 60,
    });

    cookieStore.set('Refresh', data.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });
  } catch (error) {
    console.error('Sign in error:', error);
    return {
      success: false,
      error: 'An unexpected error occurred',
    };
  }

  redirect(callbackUrl);
}

export async function signOut() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('Authentication')?.value;

  const response = await fetch(`${process.env.BACKEND_URL}/auth/logout`, {
    method: 'POST',
    body: JSON.stringify({}),
    headers: {
      'Content-Type': 'application/json',
      Cookie: `Authentication=${accessToken}`,
    },
  });

  cookieStore.delete('Authentication');
  cookieStore.delete('Refresh');
  redirect('/signin');
}
