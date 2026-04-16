import { Ship } from ".//ship.js";

test('test weather or not show length properly', ()=>{
    const ship = Ship(3);

    expect(ship.details.length).toBe(3)
})