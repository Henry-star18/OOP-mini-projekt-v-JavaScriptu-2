class Book { 

    constructor (title, page)  { 
      this.page = page
      this.title = title
     }
 
    getPage = () => {
         return this.page;
    }
 
    getTitle = () => {
      return this.title;
    };
  }

  let Book1 = new Book(19, "Water fall");
  let Book2 = new Book(26, "Salty Lake");  
  
  console.log(Book1.getPage());
  console.log(Book2.getPage());
  console.log(Book1.getTitle());
  console.log(Book2.getTitle());

 