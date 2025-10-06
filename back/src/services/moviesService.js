const Movie = require ("../models/Movie")


 module.exports ={
  getMovies: async ()=>{
    const movie = await Movie.find()
    return movie
  },

  createMovie: async (movie)=>{
    const newMovie = await Movie.create(movie)
    return newMovie
  }
 } 