// Maslala Eng Ko'p Tarqalgan Tillarni Topish:
// Mamlakatlar ma'lumotlaridan foydalanib, eng ko'p tarqalgan tillarni topish uchun maxsus funksiya yarating. 
// Bu funksiya ikkita parametr qabul qiladi: birinchi parametr sifatida mamlakatlar to'plami (Set), ikkinchisi sifatida son qiymati, ya'ni topish kerak bo'lgan
function mostSpokenLanguages(countriesSet, n) {
    if (countriesSet.size === 0) {
        return "Xatolik: Set bo'sh!"
    }
    let languagesArr = [...countriesSet].map(obj => {
        const [[lang, count]] = Object.entries(obj)
        return { lang, count }
    });
    languagesArr.sort((a, b) => b.count - a.count)
    let topLanguages = languagesArr.slice(0, n).map(item => ({ [item.lang]: item.count }))
    return topLanguages
}
let countries = new Set([
     { Russian: 9 },
     { English: 91 },
     { French: 45 },
     { Spanish: 24 },
     { Portuguese: 9 },
     { Dutch: 8 },
     { German: 7 },
     { Arabic: 25 },
     { Chinese: 5 },
     { Swahili: 4 },
     { Serbian: 4 }
]);
console.log(mostSpokenLanguages(countries, 3));
