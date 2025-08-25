// students setidan har bir talabaning o'rtacha ballarini hisoblang va shundan so'ng eng yuqori o'rtacha 
// ballga ega bo'lgan talaba(talabalar)ni qaytaring. 
// Agar bir nechta talabalar eng yuqori o'rtacha ballga ega bo'lsa, ularning barchasi natijada qaytaring
function bestStudent(studentsSet) {
    const studentsWithAvg = []
    for (let student of studentsSet) {
        const scores = student.scores;
        const sum = scores.reduce((acc, mark) => acc + mark, 0)
        const avg = sum / scores.length; 
        studentsWithAvg.push({ name: student.name, average: avg })
    }
    const maxAverage = Math.max(...studentsWithAvg.map(s => s.average)) 
    return studentsWithAvg.filter(s => s.average === maxAverage)
}
const students = new Set([
    { name: "Alice", scores: [90, 85, 92] },
    { name: "Bob", scores: [75, 80, 85] },
    { name: "Charlie", scores: [90, 95, 85] },
    { name: "Jack", scores: [100, 100, 100] }
]);
console.log(bestStudent(students)
)
