import { playerTurn } from "./game.js";
import 'styles-for-ui.css';
const playerContainer = document.querySelector('#playerBoard');
const computerContainer = document.querySelector('#computerBoard');

const cell = document.createElement('div')
cell.className = 'cell'
cell.style = 'width:4px; height:40px; border: 1px solid black;'

