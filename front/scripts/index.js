const renderApiData = require ("./renderApiData")
const axios = require ("axios")



// $.get("",(response)=>{
//     renderApiData(response)
// })
const obtenerPeliculas = async () =>{
    try {
        const movies = await axios.get("http://localhost:3000/movies")
        renderApiData(movies.data)
    } catch (error) {
        
            console.log("error en get",error);

    }
    }

    obtenerPeliculas()
