function Ship(len){
    let hits = 0;
    let sunk = false;
    let length = len;
   function hit(){
    hits+=1;
   }
    const isSunk = ()=>{
        if(hits >= length){
            sunk = true;
        }else
            return false;
    }
    
    const details = ()=>{
        return{ hits, length, sunk};
    }
    return{hits, sunk, hit, isSunk, details};
}
export {Ship};