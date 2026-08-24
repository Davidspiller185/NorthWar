import "dotenv/config"
import express from "express"
import { getMap } from "./backend/repository/mapRepo.js"
import { ConnectMongo } from "./backend/db/dbMongo.js"
import router from "./backend/router/router.js"
import cors from 'cors'

const app = express()

await ConnectMongo()

const path = "./backend/db/map.json"

await getMap(path)

app.use(cors())

app.use(express.json())

app.use(router)

app.use((req,res,next) =>{
    const err = new Error("not found endpoint")
    err.status = 400
    next(err)
})

app.use((err,req,res) => {
    res.status(err.status || 500).json({error:err.mesages})
})

app.listen(3001, () => console.log("server listen on port 3001"))

