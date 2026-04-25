import {player1, computer, playerTurn} from "./game.js";

const playerContainer = document.querySelector('#playerBoard');
const computerContainer = document.querySelector('#computerBoard');
const PnameContainer = document.querySelector('.pnameContainer');
const CnameContainer = document.querySelector('.cnameContainer');


const cell = document.createElement('div')
cell.className = 'cell'
cell.style = 'width:4px; height:40px; border: 1px solid black;'

renderBoard(player1.bord, playerContainer)
renderBoard(computer.bord, computerContainer)

function renderBoard(Bord, Container){
    for(let row = 0; row<10; ++row){
        for(let col =0; col<10; ++col){
             const block = document.createElement('div')
             block.className = 'cell'
             block.dataset.row = row;
             block.dataset.col = col;
             if(Bord[row][col]){
                
             }
             Container.appendChild(block);
        }
    }
}

const playerLable = document.createElement('div')
playerLable.className = 'playerName'
const n1 = document.createElement('div')
n1.textContent = 'Player'
n1.style = 'width:75px; height:15px; background-color:blue; color:white; text-align:center; padding-bottom:4px;';
playerLable.appendChild(n1)
PnameContainer.appendChild(playerLable)

const computerLable = document.createElement('div')
computerLable.className = 'computerName'
const n2 = document.createElement('div')
n2.textContent = 'Computer'
n2.style = 'width:75px; height:15px; background-color:blue; color:white; text-align:center; padding-bottom:4px;';
computerLable.appendChild(n2)
CnameContainer.appendChild(computerLable)

const coc = computerContainer.children;
console.log('containde childrens:',coc.length)
for(let i =0; i<coc.length; ++i){
    let temp = coc[i];
    temp.addEventListener('click', function(t){
        const row = Number(t.target.dataset.row);
        const col = Number(t.target.dataset.col);
        
        playerTurn(row, col);
    })
}
    