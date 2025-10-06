class Movie{

    constructor({title,year,director, duration,genre,rate,poster}){
        
if(!title || !poster || !director) throw new Error("Debe ingresar Titulo, poster y director")

this.title=title;
this.year=year ;
this.director=director;
this.duration=duration ;
this.genre=genre ;
this.poster=poster;
this.rate=rate 
   }
}