const express = require("express")
const router = require ("./routes/index.js")
const morgan = require ("morgan")
const cors =require ("cors")

const app = express ()

// app.get('/', (req, res) => {
//     res.status(200).send('Servidor en uso');
// });
app.use(morgan("dev"))

app.use(cors({
    origin: "http://127.0.0.1:8080"
}))

app.use(express.json())

app.use(router)

module.exports = app