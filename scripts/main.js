const categoriesContainer = document.getElementById("categories-container");
const plantsContainer = document.getElementById("card-container");
const modal = document.getElementById("my_modal_5");
const modalContainer = document.getElementById("modalContainer");

//! Load All Categories
const loadCategories = async () => {
  const url = `https://openapi.programming-hero.com/api/categories`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    const allCategories = [
      { id: "All", category_name: "All" },
      ...data.categories,
    ];

    displayCategories(allCategories);
  } catch (error) {
    console.log(error);
  }
};

//! Load All Plants
const loadAllPlants = async () => {
  const url = `https://openapi.programming-hero.com/api/plants`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    displayAllPlants(data.plants);
  } catch (error) {
    console.log(error);
  }
};

//? Display Categories
const displayCategories = (categories) => {
  categoriesContainer.innerHTML = "";
  categories.forEach((categorie) => {
    const activePlants =
      categorie.id === "All" ? "bg-[#15803D] text-white" : "";

    categoriesContainer.innerHTML += `
        <div id = ${categorie.id} onclick="getPlantsByCategorie('${categorie.id}')" class="hover:bg-[#15803D] py-2 category-item cursor-pointer 
            text-[#1F2937] hover:text-white px-3 rounded-lg ${activePlants}">
            <h2>${categorie.category_name}</h2>
        </div>
    `;
  });
};

//? Display All Plants
const displayAllPlants = (plants) => {
  plantsContainer.innerHTML = "";
  plants.forEach((plant) => {
    plantsContainer.innerHTML += `
        <div class="card bg-base-100 hover:shadow-xl h-[465px] transition-all duration-300 shadow-sm rounded-xl">
            <div class="p-5">
              <figure class="h-[186px]">
                <img
                  src="${plant.image}"
                  alt="Shoes"
                  class="rounded-xl h-full w-full object-cover"
                />
              </figure>
              <div class="">
                <h2 onclick="loadModal(${plant.id})" class="card-title cursor-pointer w-fit hover:font-bold hover: py-3">${plant.name}</h2>
                <p class="text-[#1F2937] line-clamp-3 mb-4">
                  ${plant.description}
                </p>
                <div class="flex items-center justify-between">
                  <span class="bg-[#DCFCE7] p-2 rounded-3xl text-[#15803D]">${plant.category}</span>
                  <h2 class="text-lg font-bold">৳<span>${plant.price}</span></h2>
                </div>

                <button onclick="addToCart('${plant.name}', ${plant.price})" class="mt-4 active:scale-95 add-to-cart-btn w-full bg-[#15803D] text-white py-2 rounded-3xl cursor-pointer">Add to Cart</button>
              </div>
            </div>
          </div>
    `;
  });
};

//! Load Modals
const loadModal = async (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    displayModals(data.plants);
  } catch (error) {
    console.log(error);
  }
};

//? Display Modals
const displayModals = (plant) => {
  modalContainer.innerHTML = "";
  modalContainer.innerHTML += `
        <div
              id="div-card"
              class="bg-white flex flex-col rounded-xl">
              <h2 class="text-xl font-bold mb-2">${plant.name}</h2>
              <div id="img-div" class="shadow-xl h-[300px] overflow-hidden rounded-lg mb-2">
                <img class=" w-full h-full object-cover" src="${plant.image}" alt="" />
              </div>
              <h2 id="tree-category" class="text-lg mb-3">
                <span class="font-semibold text-black">Category :</span>
                <span class="text-[#15803d]">${plant.category}</span>
              </h2>
              <p class="text-lg">
                <span class="font-semibold">Price :</span>
                <span class= "text-[#15803d]">${plant.price} Tk</span>
              </p>
              <div>
                <p class="leading-relaxed nunito-font text-lg my-3">
                  <span class="font-semibold">Description :</span>
                  ${plant.description}
                </p>
              </div>
            </div>
    `;
  modal.showModal();
};

// Active Button
categoriesContainer.addEventListener("click", (e) => {
  const clickedItem = e.target.closest(".category-item");

  const allh2 = document.querySelectorAll(".category-item");
  allh2.forEach((h2) => {
    h2.classList.remove("bg-[#15803D]", "text-white");
  });

  if (clickedItem) {
    clickedItem.classList.add("bg-[#15803D]", "text-white");
  }
});

//! Load Get Plants By Categorie
const getPlantsByCategorie = async (id) => {
  if (id === "All") {
    loadAllPlants();
    return;
  }
  const url = `https://openapi.programming-hero.com/api/category/${id}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    displayPlantsByCategorie(data.plants);
  } catch (error) {
    console.log(error);
  }
};

//? Display Plants by Categories
const displayPlantsByCategorie = (plants) => {
  plantsContainer.innerHTML = "";
  displayAllPlants(plants);
};

loadCategories();
loadAllPlants();

let total = 0;
//! AddToCart Function Here
const addToCart = (name, price) => {
  const cartContainer = document.getElementById("price-cards-container");

  cartContainer.innerHTML += `
      <div class="flex justify-between items-center bg-[#F4FBF6] my-3 p-4 mb-3 rounded-xl">
          <div>
              <h2 class="text-[#1F2937] text-lg font-bold">${name}</h2>
              <p class="text-gray-400 text-sm mt-1">৳ ${price} x 1</p>
          </div>
          <button onclick="removeBtn(this, ${price})" class="text-gray-400 hover:text-red-500 text-2xl font-bold cursor-pointer">✕</button>
      </div>
  `;

  total = total + price;
  document.getElementById("total-price").innerText = total;

  document.getElementById("total-price-container").classList.remove("hidden");
};

const removeBtn = (buttonElement, price) => {
  buttonElement.parentNode.remove();

  total = total - price;
  document.getElementById("total-price").innerText = total;

  if (total === 0) {
    document.getElementById("total-price-container").classList.add("hidden");
  }
};
