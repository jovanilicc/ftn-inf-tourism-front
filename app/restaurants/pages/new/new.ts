import { Restaurant } from "../../model/restaurant.model";
import { RestaurantService } from "../../service/restaurant.service";

const restaurantService = new RestaurantService();
const submitBtn = document.getElementById("submit") as HTMLButtonElement;

const populateForm = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get("id");
  if (!id) {
    return;
  }

  restaurantService
    .getById(id)
    .then((restaurant) => {
      (document.querySelector("#name") as HTMLInputElement).value =
        restaurant.name;
      (document.querySelector("#description") as HTMLInputElement).value =
        restaurant.description;
      (document.querySelector("#capacity") as HTMLInputElement).value =
        restaurant.capacity.toString();

      (document.querySelector("#image") as HTMLInputElement).value =
        restaurant.imageUrl;

      (document.querySelector("#longitude") as HTMLInputElement).value =
        restaurant.longitude.toString();
      (document.querySelector("#latitude") as HTMLInputElement).value =
        restaurant.latitude.toString();
    })
    .catch((error) => {
      console.error(error.status, error.text);
    });
};

const handleSubmit = (event: Event): void => {
  event.preventDefault();

  const form = document.getElementById("restaurantForm") as HTMLFormElement;
  const formData = new FormData(form);

  const id = 0;
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const capacity = Number(formData.get("capacity"));
  const imageUrl = formData.get("image") as string;
  const longitude = Number(formData.get("longitude"));
  const latitude = Number(formData.get("latitude"));
  const ownerId = Number(localStorage.getItem("id"));
  const restaurant: Restaurant = {
    id,
    name,
    description,
    capacity,
    imageUrl,
    longitude,
    latitude,
    ownerId,
  };

  const urlParams = new URLSearchParams(window.location.search);
  const searchId = urlParams.get("id");

  if (searchId) {
    restaurantService
      .update(searchId, restaurant)
      .then(() => {
        window.location.href = "../all/";
      })
      .catch((error) => {
        console.error(error.status, error.message);
      });
  } else {
    restaurantService
      .add(restaurant)
      .then(() => {
        window.location.href = "../all/";
      })
      .catch((error) => {
        console.error(error.status, error.message);
      });
  }
};
populateForm();
submitBtn.addEventListener("click", handleSubmit);
