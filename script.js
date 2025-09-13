// All Cretagory
const loadCategories = () => {
    const url = "https://openapi.programming-hero.com/api/categories";
    fetch(url)
        .then((cre) => cre.json())
        .then((gory) => {
            displayCategories(gory.categories)
        })
}
const displayCategories = (categorise) => {
    const plantCategories = document.getElementById('plant-categorise');
    plantCategories.innerHTML = "";
    for (const category of categorise) {
        const cateCard = document.createElement('div')
        cateCard.innerHTML = `<div id="plant-categorise" class="w-auto m-[21px]">
        <h2 id="categorise">${category.category_name}</h2>
        </div>`
        plantCategories.append(cateCard)
    }
}
loadCategories()
// Finished All Cretagory

const loadPlants = () => {
    const url = "https://openapi.programming-hero.com/api/plants";
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            displayPlants(data.plants)
        })
}

const displayPlants = (plants) => {
    const plantsContainer = document.getElementById("plant-container");
    plantsContainer.innerHTML = "";
    for (const plant of plants) {
        const platnCat = document.createElement('div')
        platnCat.innerHTML = `
        <div class="first-plant-cart flex flex-col justify-around">
        <img src="${plant.image}" alt="">
        <h3 class="category">${plant.name}</h3>
         <p class="decription">${plant.description}</p>

         <div class="flex items-center justify-around">

        <button class="bg-green-200 rounded-lg p-[5px] mt-[7px]">Fruint Tree</button>
        <p class="">${plant.price}</p>
        <br>
        </div>
        <button class="plant-btn w-full">Add to Cart</button>
        </div>
        `;
        plantsContainer.append(platnCat)
    }
}

loadPlants()


/**----------------Modal----------------------- */

