import { afficher } from "./plants.js";

export function filtrer(plants) {
    const search = document.getElementById("search");
    const category = document.getElementById("category-filter");
    const sort = document.getElementById("sort");

    function appliquerFiltres() {
        let resultat = [...plants];

        const recherche = search.value.toLowerCase();

        resultat = resultat.filter(plant =>
            plant.name.toLowerCase().includes(recherche)
        );

        if (category.value !== "all") {
            resultat = resultat.filter(plant =>
                plant.category === category.value
            );
        }


        if (sort.value === "name-asc") {
            resultat.sort((a, b) => a.name.localeCompare(b.name));
        }

        if (sort.value === "name-desc") {
            resultat.sort((a, b) => b.name.localeCompare(a.name));
        }

        if (sort.value === "price-asc") {
            resultat.sort((a, b) => Number(a.price) - Number(b.price));
        }

        if (sort.value === "price-desc") {
            resultat.sort((a, b) => Number(b.price) - Number(a.price));
        }

        if (sort.value === "quantity-asc") {
            resultat.sort((a, b) => Number(a.quantity) - Number(b.quantity));
        }

        if (sort.value === "quantity-desc") {
            resultat.sort((a, b) => Number(b.quantity) - Number(a.quantity));
        }





        


        afficher(resultat);


        const message = document.getElementById("empty-message");

        if (resultat.length === 0) {
            message.classList.remove("hidden");
        } else {
            message.classList.add("hidden");
        }


    }

    search.addEventListener("input", appliquerFiltres);
     category.addEventListener("change", appliquerFiltres);
     sort.addEventListener("change", appliquerFiltres);
}



