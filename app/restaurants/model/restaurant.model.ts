export interface Restaurant {
  id: number;
  name: string;
  description: string;
  capacity: number;
  imageUrl: string;
  longitude: number;
  latitude: number;
  ownerId: number;
}
export interface Response {
  data: Restaurant[];
  pageCount: number;
}
