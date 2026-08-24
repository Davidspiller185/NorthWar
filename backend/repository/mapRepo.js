import fs from 'fs/promises'
import { MapCollection } from "../db/dbMongo.js";
export  async function getMap(path){
    try{
        const Map = await fs.readFile(path,'utf-8')
        const mapObject =   await JSON.parse(Map)
        let Find = await MapCollection.find().toArray()
        
        if(Find.length){
            return Find
        }
        if(!Find.length){
            await MapCollection.insertMany(
            mapObject
            
            )
        }
        Find = await MapCollection.find().toArray()
        return Find
        
    }
    catch(err){
        throw(err)
    }
}


  