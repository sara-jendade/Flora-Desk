import { chargerPlants, afficher } from "./plants.js";
import { price, references, units } from "./stats.js";
import { filtrer } from "./filters.js";
import { add, deelete, Modification } from "./crud.js";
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