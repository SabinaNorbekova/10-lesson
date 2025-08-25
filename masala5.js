// createBookCollection obyekti yordamida kitoblar to'plamini boshqarish tizimini yarating. 
// Bu tizim quyidagi imkoniyatlarga ega bo'lishi kerak:
// Yangi kitob qo'shish
// Ma'lum bir kitobni ID orqali qidirish
// Barcha kitoblarni ko'rish
// Muallif nomi bo'yicha kitoblarni saralash
// O'qilgan kitoblarni ko'rish
// Ma'lum bir kitobni o'chirish
// Barcha kitoblarni o'chirish
const createBookCollection = {
    books: [], 
    idCounter: 1, 
  
    create(book){
      const newBook ={
        id: this.idCounter++,
        ...book,
      };
      this.books.push(newBook);
      return newBook;
    },

    findOne(id){
      return this.books.find(book => book.id === id)||null;
},
  
    findAll(){
      return [...this.books]; 
},
  
    filterByAuthor(authorName){
      return this.books.filter(book => book.author===authorName);
},

    filterByReaded() {
      return this.books.filter(book => book.read=== true);
},
  
    deleteOne(id) {
      const index = this.books.findIndex(book => book.id===id);
      if (index !==-1) {
        const deleted = this.books.splice(index, 1);
        return deleted[0];
      }
      return null;
    },
  
    deleteMany(){
      this.books = [];
      this.idCounter = 1; 
    }
};
  const b1 = createBookCollection.create({
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    read: false
});
  const b2 = createBookCollection.create({
    title: 'Harry Potter',
    author: 'J.K. Rowling',
    read: true
  });
  const b3 = createBookCollection.create({
    title: 'The Lord of the Rings',
    author: 'J.R.R. Tolkien',
    read: true
});
  console.log("Barcha kitoblar ro'yxati:", createBookCollection.findAll());
  console.log("ID 2bo'lgan kitob:", createBookCollection.findOne(2));
  console.log("Tolkien kitoblari:", createBookCollection.filterByAuthor('J.R.R. Tolkien'));
  console.log("O'qilgan kitoblar:", createBookCollection.filterByReaded());
  console.log("ID 1bo'lgan kitob o'chirildi:", createBookCollection.deleteOne(1));
  console.log("Barcha kitoblar o'chirildi:", (createBookCollection.deleteMany(), createBookCollection.findAll()));
  