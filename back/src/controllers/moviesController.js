const {getMovies, createMovie} = require("../services/moviesService");


const getAllMovies=async(req,res)=>{
    try {
        const moviesData = await getMovies();
        
        return moviesData ? res.status(200).json(moviesData) : res.status(400).json("pelicula not found")
    } catch (error) {
        return res.status(500).json(error)
    }
}
 const postMovie = async (req,res)=>{
    try {
        const{title,year,director,duration,genre,rate,poster} = req.body;
    const newMovie = await createMovie({title,year,director,duration,genre,rate,poster})
    return res.status(201).json({
        message:"Película creada con éxito",
        newMovie})
    } catch (error) {
        return res.status(500).json(error.message)
    }
    
 }


module.exports={
    getAllMovies,
    postMovie
}