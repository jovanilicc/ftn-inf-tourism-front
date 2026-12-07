import { Restaurant } from "../model/restaurant.model";

export class RestaurantService {
  private apiUrl: string;

  constructor() {
    this.apiUrl = "http://localhost:48696/api/restaurants";
  }

  add(newRestaurant: Restaurant): Promise<Restaurant> {
    return fetch(this.apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newRestaurant),
    })
      .then((response) => {
        if (!response.ok) {
          return response.text().then((text) => {
            throw new Error(text);
          });
        }
        return response.json();
      })
      .then((restaurant: Restaurant) => {
        return restaurant;
      })
      .catch((error) => {
        console.error("Login error:", error.message);
        throw error;
      });
  }
}
