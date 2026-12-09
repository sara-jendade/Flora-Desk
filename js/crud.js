import { plants, afficher } from "./plants.js";
import { price, references, units } from "./stats.js";

export function add() {
    const form = document.getElementById("form");
    const button = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", e => {
        e.preventDefault();

        const plant = {


            name: document.getElementById("name").value,
            scientificName: document.getElementById("scientific-name").value,
            category: document.getElementById("category").value,
            price: Number(document.getElementById("price").value),
            quantity: Number(document.getElementById("quantity").value),
            exposition: document.getElementById("exposure").value,
            watering: document.getElementById("watering").value,
            image: document.getElementById("image").value


        };

        const editId = form.dataset.editId;

        if (editId) {


            const index = plants.findIndex(one => one.id == editId);

            if (index !== -1) {
                plants[index] = {
                    ...plants[index],
                    ...plant
                    

                };
            }

            delete form.dataset.editId;
            button.textContent = "Add Plant";
        } else {

            plant.id = `plt-0${plants.length+1}`;
            plants.push(plant);

        }

        afficher(plants);

        price(plants);
        references(plants);
        units(plants);

        form.reset();
    });
}


export function deelete() {
    const liste = document.getElementById("plants-list");
    const modal = document.getElementById("delete-modal");
    const cancelButton = document.getElementById("cancel-delete");
    const confirmButton = document.getElementById("confirm-delete");

    let idToDelete = null;

    liste.addEventListener("click", e => {
        if (e.target.classList.contains("delete")) {
            idToDelete = e.target.dataset.id;
            modal.classList.remove("hidden");
        }
    });












    cancelButton.addEventListener("click", () => {
        idToDelete = null;
        modal.classList.add("hidden");
    });

    confirmButton.addEventListener("click", () => {
        if (idToDelete !== null) {
            const index = plants.findIndex(one => one.id == idToDelete);

            if (index !== -1) {
                plants.splice(index, 1);

                afficher(plants);

                price(plants);
                references(plants);
                units(plants);
            }
        }

        idToDelete = null;
        modal.classList.add("hidden");
    });
}


export function Modification() {
    const liste = document.getElementById("plants-list");
    const form = document.getElementById("form");
    const button = form.querySelector('button[type="submit"]');

    liste.addEventListener("click", e => {
        if (e.target.classList.contains("edit")) {
            const id = e.target.dataset.id;
            const index = plants.findIndex(one => one.id == id);

            if (index !== -1) {
                const plant = plants[index];

                document.getElementById("name").value = plant.name;
                document.getElementById("scientific-name").value = plant.scientificName;
                document.getElementById("category").value = plant.category;
                document.getElementById("price").value = plant.price;
                document.getElementById("quantity").value = plant.quantity;
                document.getElementById("exposure").value = plant.exposition;
                document.getElementById("watering").value = plant.watering;
                document.getElementById("image").value = plant.image;

                form.dataset.editId = plant.id;
                button.textContent = "Save Modification";

                form.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }
    });
}


