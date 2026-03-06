import AuthForm from '@/components/auth-form';
import Logo from '@/components/logo';

export default function AuthPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="w-full max-w-md space-y-8">
        <div className="flex justify-center">
          <Logo />
        </div>
        <AuthForm />
      </div>
    </main>
  );
}
