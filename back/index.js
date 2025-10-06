const app = require ("./src/server")
require("dotenv").config()
const dbCon = require ("./src/config/dbCon")

const PORT = process.env.PORT || 3000

dbCon().then((res)=>{
    app.listen(PORT, ()=>{
        console.log("Server listen on port " + 3000)
    })
})
