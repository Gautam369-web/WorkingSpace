import { useState } from "react";
import {
  addStudentImmutable,
  boostAllMarks,
  getClassStats,
  removeStudentById,
} from "./utils/jsRefresherUtils";

const INITIAL_STUDENTS = [
  { id: 1, name: "Aarav", marks: 78 },
  { id: 2, name: "Priya", marks: 88 },
  { id: 3, name: "Kabir", marks: 65 },
];

export default function JsRefresherLab() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [nameInput, setNameInput] = useState("");
  const [refDemo, setRefDemo] = useState(null);

  const stats = getClassStats(students);

  function handleAddStudent(e) {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;

    const newEntry = {
      id: Date.now(),
      name: trimmed,
      marks: 75,
    };
    setStudents((prev) => addStudentImmutable(prev, newEntry));
    setNameInput("");
  }

  function handleReferentialCheck() {
    const objA = { topic: "React" };
    const objB = { topic: "React" };
    const shallow = { ...objA };
    setRefDemo({
      sameLiteralCompare: objA === objB,
      sameReferenceCompare: objA === objA,
      spreadCreatesNewRef: objA !== shallow,
    });
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
      <div>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          Unit I • Practical 1
        </span>
        <h2 className="mt-2 text-xl font-bold text-slate-900">
          ES6+ JavaScript & Immutability Playground
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Yahan har button <strong>immutable array methods</strong> (
          <code className="font-mono text-xs">...spread</code>,{" "}
          <code className="font-mono text-xs">.map()</code>,{" "}
          <code className="font-mono text-xs">.filter()</code>,{" "}
          <code className="font-mono text-xs">.reduce()</code>) use karta hai
          bina original state mutate kiye!
        </p>
      </div>

      {/* Derived Stats using reduce & sort */}
      <div className="grid grid-cols-3 gap-3 rounded-xl bg-slate-50 p-4 text-center">
        <div>
          <p className="text-xs text-slate-500">Students</p>
          <p className="text-lg font-bold text-slate-900">{stats.count}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Avg Marks</p>
          <p className="text-lg font-bold text-blue-600">{stats.average}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Top Scorer</p>
          <p className="text-sm font-bold text-emerald-700">{stats.topScorer}</p>
        </div>
      </div>

      {/* Add Student Form */}
      <form onSubmit={handleAddStudent} className="flex flex-wrap gap-2">
        <input
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          placeholder="Add student name..."
          className="flex-1 min-w-[200px] rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Add (+Spread)
        </button>
        <button
          type="button"
          onClick={() => setStudents((prev) => boostAllMarks(prev, 5))}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          +5 Bonus (.map)
        </button>
        <button
          type="button"
          onClick={() => setStudents(INITIAL_STUDENTS)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Reset
        </button>
      </form>

      {/* Immutable List Render using .map() and unique key */}
      <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">
        {students.map(({ id, name, marks }) => (
          <li key={id} className="flex items-center justify-between px-4 py-2.5 text-sm">
            <span>
              <strong>{name}</strong> —{" "}
              <span className="font-mono text-blue-700">{marks} marks</span>
            </span>
            <button
              type="button"
              onClick={() => setStudents((prev) => removeStudentById(prev, id))}
              className="rounded px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
            >
              Remove (.filter)
            </button>
          </li>
        ))}
      </ul>

      {/* Referential Equality Mini Check */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-amber-900">
            Referential Equality Test (=== vs Spread Copy)
          </p>
          <button
            type="button"
            onClick={handleReferentialCheck}
            className="rounded-md bg-amber-600 px-3 py-1 text-xs font-semibold text-white hover:bg-amber-700"
          >
            Run Comparison
          </button>
        </div>
        {refDemo && (
          <ul className="text-xs font-mono text-amber-950 space-y-1">
            <li>{`{ topic: "React" } === { topic: "React" }`} → {String(refDemo.sameLiteralCompare)}</li>
            <li>{`objA === objA`} → {String(refDemo.sameReferenceCompare)}</li>
            <li>{`objA !== { ...objA } (new reference for React!)`} → {String(refDemo.spreadCreatesNewRef)}</li>
          </ul>
        )}
      </div>
    </section>
  );
}
