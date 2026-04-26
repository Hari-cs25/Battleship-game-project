function Ship(length){
    let hits = 0;

    function hit(){
        hits++;
    }

    function isSunk(){
        return hits > 0;
    }

    function details(){
        return { hits, length, sunk: isSunk() };
    }

    return { hit, isSunk, details };
}

export { Ship };