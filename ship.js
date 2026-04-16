function Ship(len){
    let hits = 0;
    let sunk = false;
    let length = len;
    const hit = ()=>{
        ++hits;
    }
    const isSunk = ()=>{
        if(hits >= length){
            sunk = true;
        }
    }
    
    const details = ()=>{
        return{ hits, length, sunk};
    }
    return{hit, isSunk, details};
}
export {Ship};