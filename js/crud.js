import { plants, afficher } from "./plants.js";
import { price, references, units } from "./stats.js";

export function deelete() {

    const liste = document.getElementById("plants-list");

    liste.addEventListener("click", e => {

        if (e.target.classList.contains("delete")) {

            let id = e.target.dataset.id;

            let index = plants.findIndex(one => one.id == id);

            if (index !== -1) {

                let confirmation = confirm("Are you sure you want to delete this plant?");

                if (confirmation) {

                    plants.splice(index, 1);

                    afficher(plants);

                    price(plants);
                    references(plants);
                    units(plants);
                }
            }
        }
    });
}
