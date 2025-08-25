// Funksiyani E'lon Qilish: afterNYears nomli funksiya yaratishingiz kerak. Bu funksiya ikkita argument qabul qiladi:
// people: Bu argument odamlar va ularning hozirgi yoshlarini o'z ichiga olgan obyekt.
// n: Necha yil o'tishi kerakligini ko'rsatuvchi son.
// Yoshni Hisoblash: Funksiya har bir odamning yoshini n yil o'tgach qancha bo'lishini hisoblashi kerak. 
// Agar n manfiy son bo'lsa, uning mutlaq qiymati ishlatiladi.
// Natijani Qaytarish: Funksiya yangilangan yoshlarni o'z ichiga olgan yangi obyektni qaytarishi kerak.
function afterNYears(people, n) {
    const years=Math.abs(n)
    const peopleMap=new Map(Object.entries(people))
    const updatedMap=new Map()
    for (let [name, age] of peopleMap){
      updatedMap.set(name, age + years)
}
    return Object.fromEntries(updatedMap)
}
  console.log(afterNYears({
    "Joel": 32,
    "Fred": 44,
    "Reginald": 65,
    "Susan": 33,
    "Julian": 13
}, 1));  
console.log(afterNYears({
    "Baby": 2,
    "Child": 8,
    "Teenager": 15,
    "Adult": 25,
    "Elderly": 71
  }, 19));
  
  console.log(afterNYears({
    "Genie": 1000,
    "Joe": 40
  }, 5));

  