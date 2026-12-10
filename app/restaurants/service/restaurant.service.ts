import { Response, Restaurant } from "../model/restaurant.model";

export class RestaurantService {
  private apiUrl: string;

  constructor() {
    this.apiUrl = "http://localhost:48696/api/restaurants";
  }

  getAll(): Promise<Response> {
    return fetch(this.apiUrl)
      .then((response) => {
        if (!response.ok) {
          return response.text().then((text) => {
            throw new Error(text);
          });
        }
        return response.json();
      })
      .then((data: Response) => {
        return data;
      })
      .catch((error) => {
        console.error("Login error:", error.message);
        throw error;
      });
  }

  getById(id: string): Promise<Restaurant> {
    return fetch(`${this.apiUrl}/${id}`)
      .then((response) => {
        if (!response.ok) {
          return response.text().then((errorMessage) => {
            throw { status: response.status, message: errorMessage };
          });
        }
        return response.json();
      })
      .then((restaurant: Restaurant) => {
        return restaurant;
      })
      .catch((error) => {
        console.error("Error:", error.status);
        throw error;
      });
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

  update(id: string, restaurant: Restaurant): Promise<Restaurant> {
    return fetch(`${this.apiUrl}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(restaurant),
    })
      .then((response) => {
        if (!response.ok) {
          return response.text().then((errorMessage) => {
            throw { status: response.status, message: errorMessage };
          });
        }
        return response.json();
      })
      .then((restaurant: Restaurant) => {
        return restaurant;
      })
      .catch((error) => {
        console.error("Error:", error.status);
        throw error;
      });
  }

  delete(restaurantId: string): Promise<void> {
    return fetch(`${this.apiUrl}/${restaurantId}`, { method: "DELETE" })
      .then((response) => {
        if (!response.ok) {
          return response.text().then((errorMessage) => {
            throw { status: response.status, message: errorMessage };
          });
        }
      })
      .catch((error) => {
        console.error("Error:", error.status);
        throw error;
      });
  }
}
