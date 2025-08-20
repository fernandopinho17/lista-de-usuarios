import { CitiesList } from "../../types/cities-list";
import { IBaseCountriesResponse } from "../base-countries-response.interface";

export interface ICitieResponse extends IBaseCountriesResponse {
  data: CitiesList;
}
