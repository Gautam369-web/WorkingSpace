// Unit I — Practical 1: Pure ES6+ Utility Functions (Arrow, Destructuring, Spread, Immutability)
// Ye saare functions PURE aur IMMUTABLE hain: original array kabhi modify nahi hota!

export const addStudentImmutable = (students, newStudent) => [
  ...students,
  newStudent,
];

export const removeStudentById = (students, idToRemove) =>
  students.filter(({ id }) => id !== idToRemove);

export const boostAllMarks = (students, bonus = 5) =>
  students.map((student) => ({
    ...student,
    marks: Math.min(100, student.marks + bonus),
  }));

export const getClassStats = (students) => {
  if (students.length === 0) return { count: 0, average: 0, topScorer: "N/A" };

  const total = students.reduce((sum, { marks }) => sum + marks, 0);
  // toSorted() / [...students].sort() ensures original array mutates NEVER!
  const sorted = [...students].sort((a, b) => b.marks - a.marks);

  return {
    count: students.length,
    average: (total / students.length).toFixed(1),
    topScorer: `${sorted[0].name} (${sorted[0].marks})`,
  };
};
