import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function OfferedCoursesPage() {
  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Offered Courses</h1>
          <p className="text-sm text-gray-600">
            Click on any course code to view full details and eligibility.
          </p>
        </div>
        <span className="rounded bg-gray-100 px-3 py-1 text-sm font-medium">
          Total: {initialCourses.length} Courses
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-100">
              <th className="p-3">Code</th>
              <th className="p-3">Course Name</th>
              <th className="p-3">Credits</th>
              <th className="p-3">Prerequisite</th>
              <th className="p-3">Seats</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((c) => {
              const isFull = c.enrolled >= MAX_SEATS;
              const seatsLeft = MAX_SEATS - c.enrolled;

              return (
                <tr key={c.code} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-semibold text-blue-600">
                    <Link
                      href={`/registration/courses/${c.code.replace(" ", "-")}`}
                      className="underline hover:text-blue-800"
                    >
                      {c.code}
                    </Link>
                  </td>
                  <td className="p-3 font-medium">{c.name}</td>
                  <td className="p-3">{c.credits}</td>
                  <td className="p-3">
                    {c.prereq.length > 0 ? c.prereq.join(", ") : "None"}
                  </td>
                  <td className="p-3">
                    {c.enrolled} / {MAX_SEATS}
                  </td>
                  <td className="p-3">
                    {isFull ? (
                      <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700">
                        FULL
                      </span>
                    ) : (
                      <span className="rounded bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                        {seatsLeft} seats left
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}