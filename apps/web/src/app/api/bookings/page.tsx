import { getCurrentUser } from '@/lib/current-user'; 
import { redirect } from 'next/navigation';

export default async function BookingsPage() {
  const user = await getCurrentUser(); 

  if (!user) {
    redirect('/api/auth/login');
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">
        Welcome, {user.email ?? user?.name ?? 'User'}
      </h1>
      <p>You are now logged in and can see your bookings.</p>
    </div>
  );
}