export function price(plants) {

    
    let total = document.getElementById("total");

    // console.log(plants);
    // console.log(total);
    // console.log(plants.reduce((acc, one) => acc + (one.price * one.quantity), 0));

    total.textContent = plants.reduce((acc, one) => acc + (one.price * one.quantity), 0) + " DH";
}


export function references(plants) {

    let all = document.getElementById("total-references");

    all.textContent = plants.filter(count => Number(count.quantity) > 0).length;
}

export function units(plants) {

    let tout = document.getElementById("total-units");

    tout.textContent = plants.reduce((acc, one) => acc + one.quantity, 0);

    
}


