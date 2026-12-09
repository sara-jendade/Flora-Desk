export let plants = [];

export async function chargerPlants() {


    const response = await fetch("./plants.json");
    const data = await response.json();

    plants = data.plants;

    return plants ; 


}



// affiche 

export function afficher(tableau) {


    const liste = document.querySelector("#plants-list");

    liste.innerHTML = "";

    tableau.forEach(plant => {


        liste.innerHTML += `


            <div data-id="${plant.id}"  class="bg-white rounded-2xl border p-4">

                <img src="${plant.image}" class="w-full h-40 object-cover rounded-xl">

                <h3 class="font-bold text-lg mt-3">${plant.name}</h3>

                <p class="text-gray-500 text-sm">${plant.scientificName}</p>

                <p class="mt-2">${plant.category}</p>

                <p>Quantity: ${plant.quantity}</p>

                <p class="font-bold text-[#3f7a2e] mt-2">${plant.price} DH</p>

                <div class="flex gap-2 mt-3">

                <button
                    data-id="${plant.id}"
                    class="delete bg-red-500 text-white text-sm rounded-xl px-7 py-1.5">
                    Delete
                </button>


                <button
                    data-id="${plant.id}"
                    class="edit bg-green-500 text-white text-sm rounded-xl px-3 py-1.5">
                    Modification
                </button>

                </div>

            </div> 
            
            `;

    });
}