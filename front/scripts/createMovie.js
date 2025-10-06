const axios = require ("axios")

    
    const addMovie = async (movieData) =>{
        try {
            const result=await axios.post("http://localhost:3000/movies",movieData)
            alert("Pelicula creada con éxito",result.data)  
            document.getElementById("movieForm").reset();
        } catch (error) {
            alert("No se creo la película",error)
            console.log(error);
        }
}

    document.getElementById("movieForm").addEventListener("submit",async (event)=>{
    event.preventDefault()


    const selectedOptions = Array.from(document.getElementById("genre").selectedOptions).map((option) => option.value);

     const movie = {   
     title: document.getElementById("title").value,
     year:document.getElementById("year").value,
     director : document.getElementById("director").value,
     duration : document.getElementById("duration").value,
     rate : document.getElementById("rate").value,
     genre : selectedOptions,
    poster: document.getElementById("poster").value,
    }

        try {
            await addMovie(movie)
        } catch (error) {
            console.error(error);
        }
    
    })

    const clearButton = document.getElementById("buttonDelete");
        clearButton.addEventListener("click", () => {
        document.getElementById("movieForm").reset();
    })
   