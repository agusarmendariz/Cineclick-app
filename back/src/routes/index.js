const {Router} = require("express")
const  moviesRouter  = require("../routes/moviesRoutes")

const router = Router()

router.use("/movies",moviesRouter)

module.exports = router