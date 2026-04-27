import {player1, computer, playerTurn, gameOver} from "./game.js";

const playerContainer = document.querySelector('#playerBoard');
const computerContainer = document.querySelector('#computerBoard');
const PnameContainer = document.querySelector('.pnameContainer');
const CnameContainer = document.querySelector('.cnameContainer');
const indicator = document.querySelector('.indi');


const cell = document.createElement('div')
cell.className = 'cell'
cell.style = 'width:4px; height:40px; border: 1px solid black;'

render();

function render(){
    renderBoard(player1.bord, playerContainer, false)
    renderBoard(computer.bord, computerContainer, true)
}

function renderBoard(Bord, Container, isComputer){
 Container.innerHTML = "";

    for(let row = 0; row<10; ++row){
        for(let col =0; col<10; ++col){

             const block = document.createElement('div')
             block.className = 'cell'

             block.dataset.row = row;
             block.dataset.col = col;

             const value = Bord[row][col];

             if(value === 'miss'){
                block.style.backgroundColor = 'lightgray'
                block.textContent = "•"
             }else if(value && value.details().hits > 0){
                block.style.border = '3px solid red'
                block.textContent = "X"
                block.style.color = 'red'
             }else if(value && !isComputer){
                block.style.border = '3px solid blue'
             }

             if(isComputer){
                block.addEventListener('click', ()=>{
                  if(gameOver){
                     alert('GAME OVER!')
                     return;
                  }
                  
                  if(value === 'miss' || (value && value.details().hits > 0)) return;
                    playerTurn(row, col)
                    render()
                })
             }

             Container.appendChild(block);
        }
    }
}
// PLAYER LABLE.
const playerLable = document.createElement('div')
playerLable.className = 'playerName'
const n1 = document.createElement('div')
n1.textContent = 'Player'
n1.style = 'width:75px; height:15px; background-color:blue; color:white; text-align:center; padding-bottom:4px;';
playerLable.appendChild(n1)
const replaceCon = document.createElement('div')
replaceCon.className = 'btn-con'
replaceCon.style = 'display:flex; flex-direction: row; justify-content:space-around;'
replaceCon.appendChild(playerLable)
const reBtn = document.createElement('button')
reBtn.className = 'replace-ship-btn'
reBtn.textContent = 'Replace Ships'
replaceCon.appendChild(reBtn)
PnameContainer.appendChild(replaceCon)
//PnameContainer.appendChild(playerLable)

// COMPUTER LABLE.
const computerLable = document.createElement('div')
computerLable.className = 'computerName'
const n2 = document.createElement('div')
n2.textContent = 'Computer'
n2.style = 'width:75px; height:15px; background-color:blue; color:white; text-align:center; padding-bottom:4px;';
computerLable.appendChild(n2)
CnameContainer.appendChild(computerLable)

// H1 LABLE.
const turnIndicator = document.createElement('span')
indicator.appendChild(turnIndicator)

// BUTTON LISTENER SECTION.
reBtn.addEventListener('click', ()=>{location.reload()})