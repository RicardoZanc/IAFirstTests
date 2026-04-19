import express from "express";
import 'dotenv/config'

const app = express()

app.use(express.json())

app.use(personRounter)


const PORT = 3002

app.listen(PORT, ()=>{
    console.log('Listening on: ', PORT)
})