import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missingPrereq = course.prereq.find(
    (p) => !student.completed.includes(p)
  );
  const isEligible = !missingPrereq;
  const isFull = course.enrolled >= MAX_SEATS;

  return (
    <div className="mx-auto max-w-2xl rounded-lg border bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between border-b pb-4">
        <div>
          <span className="text-sm font-bold text-blue-600">{course.code}</span>
          <h1 className="text-2xl font-bold">{course.name}</h1>
        </div>
        {isFull ? (
          <span className="rounded bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
            FULL ({course.enrolled}/{MAX_SEATS})
          </span>
        ) : (
          <span className="rounded bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            {MAX_SEATS - course.enrolled} seats left ({course.enrolled}/{MAX_SEATS})
          </span>
        )}
      </div>

      <div className="my-5 space-y-3 text-sm">
        <p>
          <strong>Credits:</strong> {course.credits}
        </p>
        <p>
          <strong>Prerequisite:</strong>{" "}
          {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
        </p>
        <p>
          <strong>Enrolled Students:</strong> {course.enrolled} / {MAX_SEATS}
        </p>
      </div>

      {/* Eligibility Banner for Student */}
      <div className="my-5 rounded-md border p-4">
        <p className="text-xs uppercase text-gray-500">
          Eligibility for {student.name} ({student.id})
        </p>
        {isEligible ? (
          <p className="mt-1 font-semibold text-green-700">
            Eligible — All prerequisites completed.
          </p>
        ) : (
          <p className="mt-1 font-semibold text-red-600">
            Not eligible: missing {missingPrereq}
          </p>
        )}
      </div>

      <div className="flex gap-3">
        <Link
          href="/registration/courses"
          className="rounded border px-4 py-2 text-sm font-medium hover:bg-gray-100"
        >
          ← Back to Courses
        </Link>
        <Link
          href="/registration/register"
          className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Go to Register Page
        </Link>
      </div>
    </div>
  );
}