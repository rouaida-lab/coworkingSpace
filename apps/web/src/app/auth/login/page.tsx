import LoginForm from '@/components/auth/LoginForm';
import Link from 'next/link';

export const metadata = {
  title: 'Login | Varspace',
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg">

        <div className="card">

          <div className="card-header">
            <h1 className="text-5xl font-black tracking-tighter">
              VARSPACE
            </h1>
            <p className="mt-4 text-lg font-medium opacity-90">
              Manage your rooms with ease
            </p>
          </div>

          {/* Body */}
          <div className="card-body">
            <LoginForm />

            <div className="mt-10 text-center">
              <p className="text-gray-600 font-medium">
                Don{"'"}t have an account yet?{' '}
                <Link
                  href="/auth/register"
                  className="font-black text-primary hover:underline underline-offset-4 transition-all"
                >
                  Create one for free
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-sm font-medium text-gray-500 tracking-wide">
            © 2025 <span className="text-primary font-black">Varspace</span>. 
            Premium coworking, simplified.
          </p>
        </div>
      </div>
    </div>
  );
}
