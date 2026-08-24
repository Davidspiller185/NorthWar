import { ObjectId } from "mongodb"
import { GamePlayerCollection } from "../db/dbMongo.js"
export async function repoCreateGame(playerName,round,phase,status,winner,territories) {
    try{
        const gameCreate = await GamePlayerCollection.insertOne(
            {playerName,round,phase,status,winner,territories}
            
        )
        const id = gameCreate.insertedId.toString()
        return id
    }
    catch(err){
        throw(err)
    }
}

export async function repoFindGame(id) {
    try{
        const Find = await GamePlayerCollection.findOne(
                {_id: new ObjectId(id)}
        )
        return Find
    }
    catch(err){
        throw(err)
    }
}

export async function replaceGameRepo(Find,id) {
    try{
        const newStateGame =await GamePlayerCollection.findOneAndReplace(
            {_id: new ObjectId(id)},
            Find,
            {returnDocument:"after"}
        )
        newStateGame._id = newStateGame._id.toString()
        return newStateGame
    }
    catch(err){
        throw(err)
    }
}

  