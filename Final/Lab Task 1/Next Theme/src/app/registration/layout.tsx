import Link from "next/link";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="border-b bg-white px-6 py-4 shadow-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <span className="text-lg font-bold text-blue-700">
            AIUB Portal
          </span>
          <div className="flex gap-4 text-sm font-medium">
            <Link href="/registration" className="rounded px-3 py-1.5 hover:bg-blue-50 hover:text-blue-700">
              Home
            </Link>
            <Link href="/registration/courses" className="rounded px-3 py-1.5 hover:bg-blue-50 hover:text-blue-700">
              Courses
            </Link>
            <Link href="/registration/courses/CSC-2106" className="rounded px-3 py-1.5 hover:bg-blue-50 hover:text-blue-700">
              Course Detail
            </Link>
            <Link href="/registration/register" className="rounded bg-blue-600 px-3 py-1.5 text-white hover:bg-blue-700">
              Register
            </Link>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-5xl p-6">{children}</main>
    </div>
  );
}