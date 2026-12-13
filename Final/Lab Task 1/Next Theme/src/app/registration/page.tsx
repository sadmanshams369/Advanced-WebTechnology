import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHomePage() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Welcome to AIUB Course Registration</h1>
        <p className="mt-1 text-sm text-gray-600">
          Review your academic profile and semester registration rules below.
        </p>

        <div className="mt-4 grid gap-4 rounded-md bg-blue-50 p-4 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase text-gray-500">Student Name</p>
            <p className="text-lg font-semibold">{student.name}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-gray-500">Student ID</p>
            <p className="text-lg font-semibold">{student.id}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs uppercase text-gray-500">Completed Courses</p>
            <div className="mt-1 flex flex-wrap gap-2">
              {student.completed.map((code) => (
                <span
                  key={code}
                  className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800"
                >
                  {code}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-lg border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold">Course Registration Rules</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-gray-700">
          <li>
            <strong>No Duplicate:</strong> You cannot register for a course you have already taken.
          </li>
          <li>
            <strong>Prerequisite Check:</strong> All prerequisites of the course must be in your completed courses.
          </li>
          <li>
            <strong>Seat Limit:</strong> Each section has a maximum of {MAX_SEATS} seats. Full sections cannot be taken.
          </li>
          <li>
            <strong>Credit Limit:</strong> Total registered credits cannot exceed {MAX_CREDITS} credits per semester.
          </li>
        </ol>

        <div className="mt-6 flex gap-3">
          <Link
            href="/registration/register"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Start Registration
          </Link>
          <Link
            href="/registration/courses"
            className="rounded-lg border px-5 py-2.5 text-sm font-semibold hover:bg-gray-100"
          >
            View Offered Courses
          </Link>
        </div>
      </div>
    </div>
  );
}