import { chargerPlants, afficher } from "./plants.js";

async function init() {
    const plants = await chargerPlants();

    afficher(plants);
}

init();

