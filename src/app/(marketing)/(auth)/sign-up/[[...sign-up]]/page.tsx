import { SignUp } from '@clerk/nextjs';

export default function SingUpPage() {
  return (
    <main className="min-h-screen flex justify-center items-center">
      <SignUp />
    </main>
  );
}
