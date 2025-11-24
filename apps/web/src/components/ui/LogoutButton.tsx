// app/components/LogoutButton.tsx
'use client';

import { authService } from '@/services/auth/auth.service';
import Button from './button';

export default function LogoutButton() {
  const handleLogout = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await authService.logout(); // call your logout service
      window.location.href = '/rooms'; // redirect to home
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  return (
    <form onSubmit={handleLogout}>
      <Button type="submit" variant="black">
        Logout
      </Button>
    </form>
  );
}
