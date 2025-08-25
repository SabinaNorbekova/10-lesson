// Masala, O'g'irlangan Buyumlar Ro'yxatidan Biror Narsani Olib Tashlash
// Vazifa Tavsifi:
// Sizning turmush o'rtog'ingiz sizga ro'yxatdagi buyumlardan biri o'g'irlanmaganini, 
// balki Transilvaniyadagi qasringizda ekanligini aytadi. O'g'irlangan buyumlar obyekti va bir buyum nomi berilganida, 
// ushbu buyumsiz ro'yxatning nusxasini qaytaring.
function removeEntry(obj, str){
    let newObj ={}
    for (let key in obj){
        if(key!=str){
            newObj[key]= obj[key]
        }
    }
    return newObj
}
console.log(removeEntry({ piano: 300, tv: 100, skate: 50 }, "skate")) 
console.log(removeEntry({ mirror: 500, painting: 1 }, "mirror"))