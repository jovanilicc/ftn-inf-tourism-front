import { Restaurant } from "../../model/restaurant.model";
import { RestaurantService } from "../../service/restaurant.service";

const restaurantService = new RestaurantService();

const initializeContent = (restaurant: Restaurant): void => {
  const restaurants = document.getElementById("restaurants") as HTMLElement;

  const restaurantBox = document.createElement("div") as HTMLDivElement;
  const firstDiv = document.createElement("div") as HTMLDivElement;
  const secondDiv = document.createElement("div") as HTMLDivElement;
  const picture = document.createElement("img") as HTMLImageElement;
  const name = document.createElement("p") as HTMLParagraphElement;
  const description = document.createElement("p") as HTMLParagraphElement;
  const capacity = document.createElement("p") as HTMLParagraphElement;
  const btnDiv = document.createElement("div") as HTMLDivElement;
  const editBtn = document.createElement("button") as HTMLButtonElement;
  const deleteBtn = document.createElement("button") as HTMLButtonElement;

  picture.classList.add("restaurant-picture");
  restaurantBox.classList.add("restaurant-box");
  name.classList.add("name");
  description.classList.add("description");
  capacity.classList.add("capacity");
  btnDiv.classList.add("btnDiv");
  editBtn.classList.add("editBtn");
  deleteBtn.classList.add("deleteBtn");

  picture.src = restaurant.imageUrl;
  picture.alt = restaurant.name;
  name.textContent = restaurant.name;
  description.textContent = restaurant.description;
  capacity.textContent = "Kapacitet: " + restaurant.capacity.toString();

  editBtn.textContent = "Izmeni";
  editBtn.addEventListener("click", () => {
    window.location.href = "../new/index.html?id=" + restaurant.id;
  });

  deleteBtn.textContent = "Ukloni";
  deleteBtn.addEventListener("click", () => {
    restaurantService.delete(restaurant.id.toString());
    window.document.location = "./";
  });

  firstDiv.appendChild(picture);
  secondDiv.appendChild(name);
  secondDiv.appendChild(description);
  secondDiv.appendChild(capacity);

  btnDiv.appendChild(editBtn);
  btnDiv.appendChild(deleteBtn);
  capacity.appendChild(btnDiv);
  restaurantBox.appendChild(firstDiv);
  restaurantBox.appendChild(secondDiv);
  restaurants.appendChild(restaurantBox);
};

const getRestaurants = (): void => {
  const loading = document.querySelector(
    ".loading",
  ) as unknown as HTMLParagraphElement;
  restaurantService
    .getAll()
    .then((response) => {
      response.data.forEach((restaurant: Restaurant) => {
        initializeContent(restaurant);
      });
      loading.style.display = "none";
    })
    .catch((error) => {
      console.error(
        "Doslo je do greske prilikom dobavljanja restorana: ",
        error.message,
      );
      loading.textContent =
        "Doslo je do greske prilikom dobavljanja restorana. Pokusajte ponovo.";
    });
};

document.addEventListener("DOMContentLoaded", getRestaurants);
