 import { Ship } from "./ship.js";
 
export function GameBoard(){
 let bord = [];
 let missedQueue =[];
 let shipsQueue = [];
 
    for(let i = 0; i< 10; ++i){
        bord[i] = []
        for(let j = 0; j < 10; ++j){
            bord[i][j] = null;
        }
    }
  
function PlaceShip(ship, row, colume){
    if(bord[row][colume] === null){
         bord[row][colume] = ship;
         shipsQueue.push(ship)
    }
    else
        console.log('already occupayed!');
}

function receiveAttack(row, colume){
    console.log('receiveAttack runss...')
    if(bord[row][colume] != null){
        console.log('not null: ', bord[row][colume])
        ++bord[row][colume].hits
        bord[row][colume].hit();
    }else{
        missedQueue.push([row, colume]);
    }
}

function allShipsSunk(){
    let re =[]
    for(let ship of shipsQueue){
        let r = ship.isSunk()
        if(r)
            re.push(r)
        if(re.length === shipsQueue.length)
            return true;
        else
            return false;
    }
}

  return {bord, PlaceShip, receiveAttack, allShipsSunk};
}


