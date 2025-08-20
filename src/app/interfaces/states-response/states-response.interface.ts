import { IBaseCountriesResponse } from "../base-countries-response.interface";
import { IStatesReponseData } from "./state-response-data.interface";

export interface IStatesReponse extends IBaseCountriesResponse {
  data: IStatesReponseData;
}
