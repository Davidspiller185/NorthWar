import { getMap } from "../repository/mapRepo.js";
import { repoCreateGame,repoFindGame,replaceGameRepo } from "../repository/playerRepo.js";

export async function serverCreateGame(playerName) {
    try{
        const path = "./backend/db/map.json"
        const readMap = await getMap(path)
        const territories = [...readMap]
        for(const teritory of territories){
            teritory.owner = teritory.startOwner
            if(!(teritory.headquarters)){
                teritory.soldiers = 4
            }
            else{
                teritory.soldiers = 8
            }
        }
        const round = 1
        const phase = "reinforce"
        const status = "playing"
        const winner = null
        const id = await repoCreateGame(playerName,round,phase,status,winner,territories)
        return{id,playerName,round,phase,status,winner,territories}
    }
    catch(err){
        throw(err)
    }

}

export async function serviceFindGame(id) {
    try{
        const Find = await repoFindGame(id)
        return Find
    }
    catch(err){
        throw(err)
    }
}

export async function saveGame(Find,id) {
    return await replaceGameRepo(Find,id)
}

export async function algoritemAttack(id,Find,neigbor,soldiers) {
    try{
        const attackLuck = 0.6 + Math.random() * 0.4
        const defenceLuck = 0.6 + Math.random() * 0.4
        const powerAttack = soldiers * attackLuck
        const powerDefence = neigbor.soldiers * defenceLuck
        const survivors = Math.max(1,Math.ceil(soldiers * (powerAttack - powerDefence) / powerAttack))
        if(powerAttack>powerDefence){
            neigbor.owner = "player"
            neigbor.soldiers = survivors
            if(neigbor.headquarters){
                Find.status = "finished"
                Find.phase = "reinforce"
                Find.winner = "player"
                const newStateGame = await replaceGameRepo(Find,id)
                return newStateGame
            }
            Find.phase = "move"
            Find.round += 1
            Find.winner = "player"
            const newStateGame = await replaceGameRepo(Find,id)
            return newStateGame
        }
        else{
            neigbor.soldiers = survivors
            Find.round += 1
            Find.phase = "move"
            Find.winner = "computer"
            const newStateGame = await replaceGameRepo(Find,id)
            return newStateGame


        }
    }
    catch(err){
        throw(err)
    }
}

export async function serviceMove(id,Find,Findteritory,teritotiMove,soldiers) {
    try{
        Findteritory.soldiers -= soldiers
        teritotiMove.soldiers += soldiers
        Find.round += 1
        Find.phase = "reinforce"
        const newStateGame = await replaceGameRepo(Find,id)
        return newStateGame
    }
    catch(err){
        throw(err)
    }
}

export async function serviceEndTurn(id,Find) {
    try{
        Find.round += 1
        Find.phase = "reinforce"
        const newStateGame = await replaceGameRepo(Find,id)
        return newStateGame

    }
    catch(err){
        throw(err)
    }
}
