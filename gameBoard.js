 import { Ship } from "./ship.js";
  export let shipsQueue = [];
 
export function GameBoard(){

 let bord = [];
 let missedQueue =[];
 
    for(let i = 0; i< 10; ++i){
        bord[i] = []
        for(let j = 0; j < 10; ++j){
            bord[i][j] = null;
        }
    }
  
function PlaceShip(ship, row, colume, direction){

    if(bord[row][colume] === null){
        for(let i = 0; i < ship.details().length; i++){
        if(direction === 'horizontal'){
            bord[row][colume + i] = ship;
        }else{
            bord[row + i][colume] = ship;
        }
        shipsQueue.push(ship);
    }
  }
}

function receiveAttack(row, colume){

    const target = bord[row][colume];
    if(bord[row][colume] === 'miss')
        return;
    if(bord[row][colume] && bord[row][colume].hits > 0)
        return;
    if(target === null){
        bord[row][colume] = 'miss';
    }else if(target !== 'miss'){
        target.hit();
        missedQueue.push([row, colume]);
    }
}

function allShipsSunk(){
    return shipsQueue.every(ship => ship.isSunk());
}

  return {bord, PlaceShip, receiveAttack, allShipsSunk, shipsQueue};
}


