import {player1, computer, playerTurn} from "./game.js";
//import './styles-for-ui.css';// CREATING ERROR DON'T LET IT FREE.
const playerContainer = document.querySelector('#playerBoard');
const computerContainer = document.querySelector('#computerBoard');


const cell = document.createElement('div')
cell.className = 'cell'
cell.style = 'width:4px; height:40px; border: 1px solid black;'

renderBoard(player1.bord, playerContainer)
renderBoard(computer.bord, playerContainer)

function renderBoard(Bord, Container){
    console.log('bord:renderBoard(): ', Bord)
    for(let row = 0; row<10; ++row){
        for(let col =0; col<10; ++col){
             const block = document.createElement('div')
             block.className = 'cell'
             
        }
    }
}