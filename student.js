const students = [
    {
        name: "Ali",
        marks: [80, 90, 85]
    },
    {
        name: "Ahmed",
        marks: [70, 60, 75]
    },
    {
        name: "Sara",
        marks: [95, 90, 100]
    },
    {
        name: "Ayesha",
        marks: [40, 45, 35]
    }
];

// Calculate average
const averageStudents = students.map((student) => {
    const total = student.marks.reduce((sum, mark) => sum + mark, 0);
    const average = total / student.marks.length;

    return {
        ...student,
        average: average
    };
});

console.log("Students with Average:");
console.log(averageStudents);

// Top scorer
const topScorer = averageStudents.reduce((top, student) =>
    student.average > top.average ? student : top
);

console.log("Top Scorer:");
console.log(topScorer);

// Passed students
const passedStudents = averageStudents.filter((student) =>
    student.average >= 50
);

console.log("Passed Students:");
console.log(passedStudents);

// Sort by average
const sortedStudents = [...averageStudents].sort((a, b) =>
    b.average - a.average
);

console.log("Sorted by Average:");
console.log(sortedStudents);