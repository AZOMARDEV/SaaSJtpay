import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';

export default function Home() {
  const { data: session, status } = useSession();
  const loading = status === 'loading';

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8 rounded-lg border p-6 shadow-md text-center">
        <h1 className="text-2xl font-bold">Next.js Auth Demo</h1>

        {loading ? (
          <div className="space-y-4">
            <p>Loading...</p>
          </div>
        ) : session ? (
          <div className="space-y-4">
            <p>Signed in as <strong>{session.user?.email}</strong></p>
            <p>Name: <strong>{session.user?.name}</strong></p>
            <button
              onClick={() => signOut()}
              className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
            >
              Sign out
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p>You are not signed in</p>
            <Link
              href="/login"
              className="inline-block rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Sign in
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
