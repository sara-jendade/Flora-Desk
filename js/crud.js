import { plants, afficher } from "./plants.js";
import { price, references, units } from "./stats.js";


export function add() {
    const form = document.getElementById("form");

    form.addEventListener("submit", e => {

        e.preventDefault();

        const name = document.getElementById("name").value;
        const scientificName = document.getElementById("scientific-name").value;
        const category = document.getElementById("category").value;
        const prix = document.getElementById("price").value;
        const quantity = document.getElementById("quantity").value;
        const exposure = document.getElementById("exposure").value;
        const watering = document.getElementById("watering").value;
        const image = document.getElementById("image").value;

        const plant = {
            id: `plt-${Date.now()}`,
            name: name,
            scientificName: scientificName,
            category: category,
            price: Number(prix),
            quantity: Number(quantity),
            exposition: exposure,
            watering: watering,
            image: image
        };

        plants.push(plant);

        afficher(plants);

        price(plants);
        references(plants);
        units(plants);

        form.reset();
    });
}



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


export function Modification() {

    const liste = document.getElementById("plants-list");

    liste.addEventListener("click", e => {

        if (e.target.classList.contains("edit")) {
        let id = e.target.dataset.id;
        let index = plants.findIndex(one => one.id == id);

        if (index !== -1) {
            let plant = plants[index];

            document.getElementById("name").value = plant.name;
            document.getElementById("scientific-name").value = plant.scientificName;
            document.getElementById("category").value = plant.category;
            document.getElementById("price").value = plant.price;
            document.getElementById("quantity").value = plant.quantity;
            document.getElementById("exposure").value = plant.exposition;
            document.getElementById("watering").value = plant.watering;
            document.getElementById("image").value = plant.image;

            
        }
    }


    });
}
