import { Restaurant } from "../../model/restaurant.model";
import { RestaurantService } from "../../service/restaurant.service";

const restaurantService = new RestaurantService();
const submitBtn = document.getElementById("submit") as HTMLButtonElement;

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

  restaurantService
    .add(restaurant)
    .then((restaurant) => {
      console.log(restaurant);
      window.document.location = "../all/";
    })
    .catch((error) => {
      console.error(
        "Doslo je do greske prilikom kreiranja novog restorana:",
        error.message,
      );
    });
};

submitBtn.addEventListener("click", handleSubmit);
