
import { Player } from './player.js';
import {Ship} from './ship.js';
//import { shipsQueue } from './gameBoard.js';

export const player1 = Player('human');
export const computer = Player('computer');

let currentPlayer = player1;
let opponet = computer;
export let gameOver = false;

const ship1 = Ship(2);
const ship2 = Ship(3);

placeShipRandomly(player1)
placeShipRandomly(computer)

function placeShipRandomly(board){
    const ships = [Ship(2), Ship(2), Ship(3), Ship(1), Ship(1)]

    ships.forEach(ship => {
        let placed = false;

        while(!placed){
            const row = Math.floor(Math.random() * 10);
            const col = Math.floor(Math.random() * 10);
            const direction = Math.random() > 0.5 ? "horizontal" : "vertical";

            placed = tryPlaceShip(board, ship, row, col, direction)
        }
    })
}

function tryPlaceShip(bord, ship, row, col, direction){
    const length = ship.details().length;

    if(direction === 'horizontal'){
        if(col + length > 10) return false;
    } else{
        if(row + length > 10) return false;
    }

    for(let i =0; i < length; i++){
        if(direction === 'horizontal'){
            if(bord.bord[row][col + i] !== null) return false;
        }else{
            if(bord.bord[row + i][col] !== null) return false;
        }
    }

    for(let i = 0; i < length; i++){
        if(direction === 'horizontal'){
            bord.bord[row][col + i] = ship;
        }else{
            bord.bord[row + i][col] = ship;
        }
    }
console.log(`bord is an: `, bord)
    bord.shipsQueue.push(ship)

    return true;
}

export function playerTurn(row, col){

    if(gameOver) return;

    opponet.receiveAttack(row, col);

    if(opponet.allShipsSunk()){
        console.log('Player wins!');
        alert('Player Wins!')
        gameOver = true;
        return;
    }

    // 🔥 Computer turn
    computerTurn();

    if(currentPlayer.allShipsSunk()){
        console.log('Computer wins!');
        alert('Computer Wins!')
        gameOver = true;
        return;
    }
}

function computerTurn(){
    let row, col;

    do {
        row = Math.floor(Math.random() * 10);
        col = Math.floor(Math.random() * 10);
    } while (
        currentPlayer.bord[row][col] === "miss" ||
        (currentPlayer.bord[row][col] && currentPlayer.bord[row][col].hits > 0)
    );

    currentPlayer.receiveAttack(row, col);
}