import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { ICitieResponse } from "../interfaces/cities-response/cities-response.interface";
import { CitiesList } from "../types/cities-list";

@Injectable({
  providedIn: 'root',
})
export class CitiesService {
  constructor(
    private readonly _httpCLient: HttpClient
  ) {}

  getCities(countryName: string, statesName: string): Observable<CitiesList> {
    return this._httpCLient.post<ICitieResponse>(
      'https://countriesnow.space/api/v0.1/countries/state/cities',
      {
        country: countryName,
        state: statesName,
      }
    ).pipe(
      map((citiesResponse) => {
        return citiesResponse.data
      }),
    );
  }
}
