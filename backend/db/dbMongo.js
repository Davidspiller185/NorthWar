import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URI)

const db = client.db("NortWar")

export let MapCollection = db.collection("Map")
export let GamePlayerCollection = db.collection('Game player')
export let GameComputerCollection  = db.collection("Game Computer") 


export async function ConnectMongo() {
    await client.connect()
}



