
import { Player } from './player.js';
import {Ship} from './ship.js';

export const player1 = Player('human');
export const computer = Player('computer');

let currentPlayer = player1;
let opponet = computer;

const ship1 = Ship(2);
const ship2 = Ship(3);
player1.PlaceShip(ship1, 2, 3);
computer.PlaceShip(ship2, 5, 5);


export function playerTurn(row, col){
    opponet.receiveAttack(row, col);
    if(opponet.allShipsSunk()){
        console.log('Game Over')
        return;
    }
    [currentPlayer, opponet] = [opponet, currentPlayer];
}
