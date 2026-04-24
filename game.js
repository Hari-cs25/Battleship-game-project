
import { Player } from './player.js';
import {Ship} from './ship.js';

const player1 = Player('human');
const computer = Player('computer');

let currentPlayer = player1;
let opponet = computer;

const ship1 = Ship(2);
const ship2 = Ship(3);
player1.PlaceShip(ship1, 2, 3);
computer.PlaceShip(ship2, 5, 5);
console.log('player1 bord: ',player1.bord)
console.log('computer bord: ', computer.bord)

export function playerTurn(row, col){
    opponet.receiveAttack(row, col);
    if(opponet.allShipsSunk()){
        console.log('Game Over')
        return;
    }
    [currentPlayer, opponet] = [opponet, currentPlayer];
}