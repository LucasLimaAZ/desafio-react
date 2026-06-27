import type { Producer } from "./producer";
import type { Studio } from "./studio";

export interface Movie {
  id: number;
  year: number;
  title: string;
  studios: Studio[];
  producers: Producer[];
  winner: boolean;
}
