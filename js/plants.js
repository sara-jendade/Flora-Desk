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


    //     const card = document.querySelector(`div[data-id="${plant.id}"]`);



        liste.innerHTML += `


                    <div data-id="${plant.id}" class="plant-card bg-white rounded-2xl border p-4">

                        <img src="${plant.image}" class="plant-image w-full h-40 object-cover rounded-xl">

                        <h3 class="plant-name font-bold text-lg mt-3">${plant.name}</h3>

                        <p class="plant-scientific text-gray-500 text-sm">${plant.scientificName}</p>

                        <p class="plant-category mt-2">${plant.category}</p>

                        <p class="quantity"> Quantity: ${plant.quantity}</p>

                        <p class="plant-price font-bold text-[#3f7a2e] mt-2"> ${plant.price} DH</p>

                        <div class="plant-actions flex gap-2 mt-3">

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

                            <button
                                data-id="${plant.id}"
                                class="but bg-green-500 text-white text-sm rounded-xl px-3 py-1.5">
                                but
                            </button>

                        </div>

                    </div>

            
            `;

    });




    // plants.forEach( plant => {

    //     if( plant.quantity <= 5){

    //         const badge = document.createElement('span');
    //         badge.classList.add("bg-red-500");
    //         badge.textContent = "stock critique";

    //         const card = document.querySelector(`div[data-id="${plant.id}"]`);
    //     card.append(badge)

    //     }



    // })


    

    // plants.forEach( plant =>{



    //     // const   but = document.createElement('button');

    //     // const card = document.querySelector(`<div[data-id="${plant.id}]`);

    //     // but.classList.add("bg-red-500 text-white text-sm rounded-xl px-7 py-1.5");
    //     // but.textContent = "n9os" ;
    //     // card.append(but);

    // })

// tableau.forEach(plant => {

//     const card = document.querySelector(`div[data-id="${plant.id}"]`);

//     const but = card.querySelector(".but");
//     const quantity = card.querySelector(".quantity");

//     but.addEventListener("click", () => {

//         if (plant.quantity > 0) {
//             plant.quantity--;

//             quantity.textContent = `Quantity: ${plant.quantity}`;
//         }

//     });

// });

// tableau.forEach(plant => {

//     const card = document.querySelector(`div[data-id="${plant.id}"]`);

//     const but = card.querySelector(".but");

//     but.addEventListener("click", () => {

//         card.classList.remove("bg-white");
//         card.classList.add("bg-red-500");

//     });

// });

// tableau.forEach(plant => {

//     const card = document.querySelector(`div[data-id="${plant.id}"]`);

//     const but = card.querySelector(".but");

//     but.addEventListener("click", () => {

//         tableau.forEach(one => {

//             if (one.category === plant.category) {

//                 const sameCard = document.querySelector(`div[data-id="${one.id}"]`);

//                 sameCard.classList.remove("bg-white");
//                 sameCard.classList.add("bg-red-500");

//             }

//         });

//     });

// });




// tableau.forEach(plant => {


//     const card


// })





}