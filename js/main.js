import { chargerPlants, afficher } from "./plants.js";
import { units } from "./stats.js";
import { price } from "./stats.js";
import { references } from "./stats.js";
import { deelete } from "./crud.js";

async function init() {
    const plants = await chargerPlants();

    afficher(plants);
    price(plants);
    references(plants);
    units(plants);
    deelete();
}

init();




// delete.addEventListener("click" , e()=>{

//     plants = plants.filter(one => one.id !== one.id)
// });

