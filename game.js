
import { Player } from './player.js';
import {Ship} from './ship.js';

export const player1 = Player('human');
export const computer = Player('computer');

let currentPlayer = player1;
let opponet = computer;

const ship1 = Ship(2);
const ship2 = Ship(3);
player1.PlaceShip(ship1, 1, 1);
player1.PlaceShip(ship2, 3, 3);

computer.PlaceShip(Ship(2), 5, 5);
computer.PlaceShip(Ship(3), 7, 2);

export function playerTurn(row, col){
    opponet.receiveAttack(row, col);

    if(opponet.allShipsSunk()){
        console.log('Player wins!');
        return;
    }

    // 🔥 Computer turn
    computerTurn();

    if(currentPlayer.allShipsSunk()){
        console.log('Computer wins!');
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