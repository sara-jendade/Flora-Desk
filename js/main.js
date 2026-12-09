
import { chargerPlants, afficher } from "./plants.js";
import { units, price, references } from "./stats.js";
import { add, deelete, Modification } from "./crud.js";
import { filtrer } from "./filters.js";
import { findcity } from "./handleweather.js";

async function init() {
    const plants = await chargerPlants();

    afficher(plants);

    price(plants);
    references(plants);
    units(plants);

    filtrer(plants);
    add();
    deelete();
    Modification();
    findcity();
}

init();




// delete.addEventListener("click" , e()=>{

//     plants = plants.filter(one => one.id !== one.id)
// });


