"use client"; // useState, useEffect, onClick

import { useState, useEffect } from "react";

// Step 1: Header component
function Header() {
  return <h1 className="text-3xl font-bold">Course Manager ⚛️</h1>;
}

// Step 2 & 3: CourseCard component with Props & Conditional Rendering (&&)
function CourseCard({ name, students }: { name: string; students: number }) {
  return (
    <div className="my-2 rounded-lg border p-3">
      <h3 className="font-semibold">{name}</h3>
      <p>
        {students} students{" "}
        {students >= 40 && <span>🔥 Popular</span>}
      </p>
    </div>
  );
}

// Step 4, 5, 6, 7 & 8: CourseList (list + add + show/hide + useEffect)
function CourseList() {
  const [course, setCourse] = useState([
    { id: 1, name: "Web Technologies", students: 40 },
    { id: 2, name: "Data Structures", students: 35 },
    { id: 3, name: "Machine Learning", students: 0 },
  ]);

  const [newName, setName] = useState("");
  const [show, setShow] = useState(true);

  // Step 8: Show course count in browser tab title
  useEffect(() => {
    document.title = "Courses: " + course.length;
  }, [course.length]);

  // Step 6: Add new course (do not add if empty)
  function addCourse() {
    if (newName.trim() === "") return;
    setCourse([...course, { id: Date.now(), name: newName.trim(), students: 0 }]);
    setName("");
  }

  return (
    <div>
      <p className="my-2 text-lg font-medium">Total courses: {course.length}</p>

      <div className="mb-4">
        <input
          value={newName}
          onChange={(e) => setName(e.target.value)}
          placeholder="New course name"
          className="mr-2 rounded border px-3 py-1"
        />
        <button onClick={addCourse} className="mr-2 rounded border px-3 py-1">
          Add
        </button>
        <button
          onClick={() => setShow(!show)}
          className="mr-2 rounded border px-3 py-1"
        >
          {show ? "Hide" : "Show"}
        </button>
      </div>

      {show &&
        course.map((c) => (
          <CourseCard key={c.id} name={c.name} students={c.students} />
        ))}
    </div>
  );
}

// Main Page
export default function CourseManagerPage() {
  return (
    <main className="mx-auto max-w-xl p-10">
      <Header />
      <CourseList />
    </main>
  );
}