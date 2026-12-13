"use client";

import { useState } from "react";
import {
  Course,
  initialCourses,
  student,
  MAX_CREDITS,
  MAX_SEATS,
} from "../data";

type Message = {
  text: string;
  type: "success" | "error";
} | null;

// Component 1: CourseRow (receives course and onTake handler via props)
function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (course: Course) => void;
}) {
  const isFull = course.enrolled >= MAX_SEATS;
  const seatsLeft = MAX_SEATS - course.enrolled;

  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="p-3 font-semibold">{course.code}</td>
      <td className="p-3">{course.name}</td>
      <td className="p-3">{course.credits}</td>
      <td className="p-3">
        {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
      </td>
      <td className="p-3">
        {course.enrolled} / {MAX_SEATS}
      </td>
      <td className="p-3">
        {isFull ? (
          <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700">
            FULL
          </span>
        ) : (
          <span className="text-xs font-medium text-green-700">
            {seatsLeft} seats left
          </span>
        )}
      </td>
      <td className="p-3">
        <button
          onClick={() => onTake(course)}
          className="rounded bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700"
        >
          Take
        </button>
      </td>
    </tr>
  );
}

// Component 2: RegisteredList (receives registered courses, total credits, and onDrop handler)
function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
}) {
  return (
    <div className="rounded-lg border bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between border-b pb-2">
        <h2 className="text-lg font-bold">Registered Courses</h2>
        <span className="rounded bg-blue-100 px-3 py-1 text-sm font-bold text-blue-800">
          Total credits: {totalCredits} / {MAX_CREDITS}
        </span>
      </div>

      {registered.length === 0 ? (
        <p className="text-sm text-gray-500">No courses registered yet.</p>
      ) : (
        <ul className="space-y-2">
          {registered.map((c) => (
            <li
              key={c.code}
              className="flex items-center justify-between rounded border p-3 text-sm"
            >
              <div>
                <span className="font-semibold">{c.code}</span> — {c.name}{" "}
                <span className="text-gray-500">({c.credits} cr)</span>
              </div>
              <button
                onClick={() => onDrop(c.code)}
                className="rounded bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700"
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(course: Course) {
    // Rule 1: No duplicate
    if (registered.some((r) => r.code === course.code)) {
      setMessage({
        text: `You have already taken ${course.code}.`,
        type: "error",
      });
      return;
    }

    // Rule 2: Prerequisite check
    const missingPrereq = course.prereq.find(
      (p) => !student.completed.includes(p)
    );
    if (missingPrereq) {
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missingPrereq}.`,
        type: "error",
      });
      return;
    }

    // Rule 3: Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
        type: "error",
      });
      return;
    }

    // Rule 4: Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // All rules passed -> update state immutably
    setRegistered([...registered, course]);
    setCourses(
      courses.map((c) =>
        c.code === course.code ? { ...c, enrolled: c.enrolled + 1 } : c
      )
    );
    setMessage({
      text: `${course.code} registered successfully.`,
      type: "success",
    });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c
      )
    );
    setMessage({
      text: `${code} dropped successfully.`,
      type: "success",
    });
  }

  return (
    <div className="space-y-6">
      {/* Student Summary Header */}
      <div className="rounded-lg border bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <div>
            <span className="font-bold">{student.name}</span> ({student.id})
          </div>
          <div>
            <span className="font-semibold">Completed:</span>{" "}
            {student.completed.join(", ")}
          </div>
        </div>
      </div>

      {/* Latest Message Area */}
      {message && (
        <div
          className={`rounded-lg border p-3 text-sm font-semibold ${
            message.type === "success"
              ? "border-green-300 bg-green-100 text-green-800"
              : "border-red-300 bg-red-100 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Registered Courses Panel */}
      <RegisteredList
        registered={registered}
        totalCredits={totalCredits}
        onDrop={handleDrop}
      />

      {/* Offered Courses Table */}
      <div className="rounded-lg border bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-bold">Available Courses</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b bg-gray-100">
                <th className="p-3">Code</th>
                <th className="p-3">Name</th>
                <th className="p-3">Credits</th>
                <th className="p-3">Prerequisite</th>
                <th className="p-3">Seats</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <CourseRow key={c.code} course={c} onTake={handleTake} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}