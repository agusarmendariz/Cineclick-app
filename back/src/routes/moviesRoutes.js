const {Router} = require ("express")
const { getAllMovies } = require("../controllers/moviesController")
const { postMovie } = require("../controllers/moviesController")
const validateRequest = require("../middleware/validateRequest")

const moviesRouter = Router()

moviesRouter.get("/",getAllMovies)

moviesRouter.post("/",validateRequest, postMovie)

module.exports =  moviesRouter


