import { chargerPlants, afficher } from "./plants.js";
import { units, price, references } from "./stats.js";
import { deelete, add } from "./crud.js";

async function init() {
    const plants = await chargerPlants();

    afficher(plants);

    price(plants);
    references(plants);
    units(plants);

    add();
    deelete();
}

init();



// delete.addEventListener("click" , e()=>{

//     plants = plants.filter(one => one.id !== one.id)
// });

