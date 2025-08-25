// Yaratiladigan funksiya employees setini parametr sifatida qabul qiladi. Bu setda har bir xodim haqida ma'lumotlar 
// mavjud bo'lib, ularning ismi, maoshi va departamenti keltirilgan.
// Agar employees seti bo'sh bo'lsa, funksiya hatolik xabarini qaytarishi kerak.
// Sizning vazifangiz HR va IT departamentlarida ishlaydigan xodimlarning maoshlarini hisoblashdan iborat.
// Hisoblangan maoshlar yig'indisidan keyin, qaysi departamentda maoshlar o'rtacha ko'proq bo'lsa, o'sha 
// departament haqidagi ma'lumotlarni qaytaring. Natijada faqat eng yuqori o'rtacha maoshga ega departament haqidagi ma'lumotlar bo'lishi kerak.
function bestDepartment(employeesSet) {
    if (employeesSet.size===0) {
        return "Xatolik: employees seti bo'sh!";
    }
    const deptData={
        IT: { totalSalary: 0, count: 0 },
        HR: { totalSalary: 0, count: 0 }
    }
    for (let employee of employeesSet){
        if (employee.department==="IT"||employee.department==="HR") {
            deptData[employee.department].totalSalary += employee.salary;
            deptData[employee.department].count++;
        }
    }
    const averages=[{
            department: "IT",
            average: deptData.IT.count ? Math.floor(deptData.IT.totalSalary / deptData.IT.count): 0
        },
        {
            department: "HR",
            average: deptData.HR.count ? Math.floor(deptData.HR.totalSalary / deptData.HR.count):0
        }];
    const maxAverage=Math.max(...averages.map(d => d.average));
    return averages.filter(d => d.average === maxAverage);
}
const employees = new Set([
  { name: "John", salary: 50000, department: "IT" },
  { name: "Jane", salary: 60000, department: "HR" },
  { name: "Bob", salary: 55000, department: "IT" },
  { name: "Sophie", salary: 75000, department: "HR" },
  { name: "Mike", salary: 65000, department: "IT" },
  { name: "Emily", salary: 80000, department: "HR" },
  { name: "David", salary: 70000, department: "IT" }
]);
console.log(bestDepartment(employees));
