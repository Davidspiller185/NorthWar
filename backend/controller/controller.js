import { serverCreateGame,saveGame,serviceFindGame,algoritemAttack,serviceMove,serviceEndTurn } from "../service/service.js"

export async function createGame(req,res,next) {
    try{
        const {playerName} = req.body
        if(!playerName || playerName.trim() === ""){
            return res.status(400).json({error:"bad request must to send playerName"})
        }
        const game = await serverCreateGame(playerName)
        res.status(201).json(game)
    }
    catch(err){
        next(err)
    }

}

export async function getGame(req,res,next) {
    try{
        const {id} = req.params
        const Find = await serviceFindGame(id)
        if(Find){
            return res.status(200).json(Find)
        }
        res.status(404).json({error:"not found"})
    }
    catch(err){
        next(err)
    }

}

export async function reinforce(req,res,next) {
    const {id} = req.params
    const {territoryId} = req.body
    if(!territoryId){
        return res.status(400).json({error:"need to send territpryId"})
    }
    const Find = await serviceFindGame(id)
    if(!Find){
        return res.status(404).json({error:"not found the game with this id"})
    }
    if(Find.phase !== "reinforce" || Find.status !== "playing"){
        return res.status(400).json({error:"game must to be playing and phase must to be reinforce"})
    }
    const territory = Find.territories.find(teritory => teritory.id === territoryId)
    if(!territory){
        return res.status(404).json({error:"not found territoryId"})
    }
    if (territory.owner !== "player"){
        return res.status(404).json({error: "not found territory with the owner is the player"})
    }
    territory.soldiers += 3
    Find.phase = "attack"
    const newStateGame = await saveGame(Find,id)
    res.status(200).json({"game": newStateGame,
            "playerEvent": "reinforce with 3 soldiers",
            "computerEvents": []
    })



}

export async function attack(req,res,next) {
    try{
        const {id} = req.params
        const {skip} = req.body
        const Find = await serviceFindGame(id)
        if(!Find){
            return res.status(404).json({error:"not found the game with this id"})
        }
        if(skip){
            if(Find.phase !== "attack"){
                return res.status(400).json({error:"can not  skip attack if the phase is not attack"})
            }
            if(Find.status === "finished"){
                return res.status(409).json({error:"can not skip attack if status is finished is conflict"})
            }
            Find.phase = "move"
            const stateGame = saveGame(Find,id)
                return res.status(200).json({"game":stateGame,
                    "playerEvent": null,
                    "computerEvents": []
                })
        }
        const {fromId} = req.body
        const {toId} = req.body
        const {soldiers} = req.body
        if(!fromId || !toId || !soldiers){
            return res.status(400).json({error: "bad request must to send fromId, toId, soldiers"})
        }
        if(Find.phase !== "attack"){
            return res.status(400).json({error:"can not attack if the phase is not attack"})
        }
        if(Find.status === "finished"){
            return res.status(409).json({error:"can not attack if status is finished is conflict"})
        }
        const Findteritory = Find.territories.find(teritory => teritory.id === fromId)
        if(!Findteritory){
            return res.status(400).json({error:"can not attack from id that not Exist"})
        }
        if(Findteritory.owner !== "player"){
            return res.status(400).json({error:"only player can attack"})
        }
        const neighborsTeritory = Findteritory.neighbors
        const FindNeighborId = neighborsTeritory.find(neighborId => neighborId === toId)
        if(!FindNeighborId){
            return res.status(400).json({error:"can not attack if the target is not neighbor"})
        }
        const neigbor = Find.territories.find(teritory => teritory.id === toId)
        if(neigbor.owner !== "computer"){
            return res.status(400).json({error:"can not attack if the defence owner is not computer"})
        }
        if(!Number.isInteger(soldiers) || soldiers<=0) {
            return res.status(400).json({error:"soldiers must to be a number integer and positive"})
        
        }
        if(Findteritory.soldiers - soldiers < 1){
            return res.status(400).json({error:"can not attack if the teritory from have not atleast 1 soldier"})
        }
        const result = await algoritemAttack(id,Find,neigbor,soldiers)
        res.status(200).json({"game": result,
            "playerEvent": "player make attack",
            "computerEvents": []
        })
    }
    catch(err){
        next(err)
    }
}

export async function move(req,res,next) {
    try{
        const {id} = req.params
        const Find = await serviceFindGame(id)
        if(!Find){
            return res.status(404).json({error:"not found the game with this id"})
        }
        const {fromId} = req.body
        const {toId} = req.body
        const {soldiers} = req.body
        if(!fromId || !toId || !soldiers){
            return res.status(400).json({error: "bad request must to send fromId, toId, soldiers"})
        }
        if(Find.phase !== "move"){
            return res.status(400).json({error:"can not move if the phase is not move"})
        }
        if(Find.status === "finished"){
            return res.status(409).json({error:"can not move if status is finished is conflict"})
        }
        const Findteritory = Find.territories.find(teritory => teritory.id === fromId)
        if(!Findteritory){
            return res.status(400).json({error:"can not move from id that not Exist"})
        }
        if(Findteritory.owner !== "player"){
            return res.status(400).json({error:"only player can move"})
        }
        const Findneighbors = Findteritory.neighbors.find(neighborId => neighborId === toId)
        if(!Findneighbors){
            return res.status(400).json({error:"can move only to neighbor teritory"})
        }
        const teritotiMove = Find.territories.find(teritory => teritory.id === toId)
        if(!teritotiMove){
            return res.status(400).json({error:"can not move to teritoy that not existe"})
        }

        if(teritotiMove.owner !== "player"){
            return res.status(400).json({error:"can move only to teritory owner is player"})
        }
        if(!Number.isInteger(soldiers) || soldiers<=0) {
            return res.status(400).json({error:"soldiers must to be a number integer and positive"})
            
        }
        if(Findteritory.soldiers - soldiers < 1){
            return res.status(400).json({error:"can not move if the teritory from have not atleast 1 soldier"})
        }
        const result = await serviceMove(id,Find,Findteritory,teritotiMove,soldiers)
        res.status(200).json({"game": result,
            "playerEvent": "player move soldiers to his  neigbore teritory",
            "computerEvents": []
        })
    }
    catch(err){
        next(err)
    }
}

export async function endTurn(req,res,next) {
    try{
        const {id} = req.params
        const Find = await serviceFindGame(id)
        if(!Find){
            return res.status(404).json({error:"not found the game with this id"})
        }
        if(Find.phase !== "move"){
            return res.status(400).json({error:"can not end the turn if the phase is not move"})
        }
        if(Find.status === "finished"){
            return res.status(409).json({error:"can not end the turn  if the status is finished is conflict"})
        }
        const result = await serviceEndTurn(id,Find)
        res.status(200).json({"game": result,
            "playerEvent": null,
            "computerEvents": []
        })
    }
    catch(err){
        next(err)
    }
}
    
