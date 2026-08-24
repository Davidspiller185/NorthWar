import test from "node:test"
import assert from "node:assert"



test('defence headquarters of computer', () =>{
    const territory = [
          { "id": 4,  "name": "צידון",       
            "x": 48.80, 
            "y": 16.50, 
            "neighbors": [2, 5, 6, 7], 
            "startOwner": "computer", 
            "distanceFromComputerHQ": 1, 
            "distanceFromPlayerHQ": 5, 
            "owner": "player",
            "soldiers": 10 }
    ]
    const result =   reinforceComputer(territory)

    assert.deepEqual(result,
        { "id": 2,  
          "name": "ביירות",      
          "x": 50.80, 
          "y": 13.00, 
          "neighbors": [1, 4, 5], 
          "startOwner": "computer", 
          "headquarters": true, 
          "distanceFromComputerHQ": 0, 
          "distanceFromPlayerHQ": 6,
          "owner": "computer",
          "soldiers": 11
     }
    )
})

test('attack againts headquarters of the player', () => {
    const teritoryComputer = [
         { "id": 16, 
            "name": "עפולה",       
             "x": 53.70, 
             "y": 40.40, 
             "neighbors": [13, 14, 17, 18], 
             "startOwner": "player", 
             "distanceFromComputerHQ": 5, 
             "distanceFromPlayerHQ": 1,
            "owner": "computer",
            "soldiers": 20 }
    ]
    const teritoryPlayer = [
        { "id": 17, 
            "name": "ירושלים",      
            "x": 50.80, 
            "y": 56.60, 
            "neighbors": [16, 18, 20], 
            "startOwner": "player", 
            "headquarters": true, 
            "distanceFromComputerHQ": 6, 
            "distanceFromPlayerHQ": 0,
            "owner": "player" }
    ]

    const result = computerAttack(teritoryComputer,teritoryPlayer)

    assert.deepEqual(result.winner,
            "computer"
    )
}) 








    