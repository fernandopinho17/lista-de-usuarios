import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { MaritalStatusEnum } from "../enums/marital-status.enum";
import { PhoneTypeEnum } from "../enums/phone-type.enum";
import { AddressTypeEnum } from "../enums/address-type.enum";
import { IUser } from "../interfaces/user/user.interface";
import { UsersListResponse } from "../types/users-list-response";

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private readonly usersList:  UsersListResponse = [
    {
        name: 'Pedro',
        email: 'Pedro@hotmail.com',
        country: 'Angola',
        state: 'Luanda',
        maritalStatus: MaritalStatusEnum.SINGLE, // -> Estado Civil // -> Solteiro
        monthlyIncome: 550000, // -> Renda Mensal
        birthDate: '25/02/1991',
        phoneList: [
            {
                type: PhoneTypeEnum.RESIDENTIAL, // -> Residencial
                areaCode: '+244', // -> DDD
                internationalCode: '+244', // -> DDI
                number: '938-228-580', // -> Número
            },
            {
                type: PhoneTypeEnum.MOBILE, // -> Celular
                areaCode: '+244', // -> DDD
                internationalCode: '+244', // -> DDI
                number: '919-219-452', // -> Número
            },
            {
                 type: PhoneTypeEnum.EMERGENCY, // -> Emergência
                 areaCode: '+244', // -> DDD
                 internationalCode: '+244', // -> DDI
                 number: '934-365-740', // -> Número
            },
        ],
        addressList: [
            {
                type: AddressTypeEnum.RESIDENTIAL, // -> Residencial
                street: 'Avenida 4 de Fevereiro',
                complement: 'Marginal de Luanda',
                country: 'Angola',
                state: 'Luanda',
                city: 'Luanda',
            },
            {
                 type: AddressTypeEnum.WORK, // -> Trabalho
                  street: 'Rua Rainha Ginga',
                  complement: 'Próximo da Total',
                  country: 'Angola',
                  state: 'Luanda',
                  city: 'Luanda',
            },
            {
                type: AddressTypeEnum.ALTERNATIVE, // -> Alternativo
                street: 'Rua da Quitanda',
                complement: 'São Paulo',
                country: 'Angola',
                state: 'Luanda',
                city: 'Luanda',
            },
        ],
        dependentsList: [
            {
                name: 'André',
                age: 12,
                document: 22011944867,
            },
            {
                name: 'Roberta',
                age: 9,
                document: 99988877766,
            },
        ],
    },
    {
        name: 'Maria',
        email: 'Maria@hotmail.com',
        country: 'Angola',
        state: 'Luanda',
        maritalStatus: MaritalStatusEnum.MARRIED, // -> Estado Civil // -> Casada
        monthlyIncome: 1650000, // -> Renda Mensal
        birthDate: '12/12/1994',
        phoneList: [
            {
                type: PhoneTypeEnum.EMERGENCY, // -> Emergência
                areaCode: '11', // -> DDD
                internationalCode: '+244', // -> DDI
                number: '956-370-549', // -> Número
            },
        ],
        addressList: [
            {
                type: AddressTypeEnum.WORK, // -> Trabalho
                street: 'Edifício Cuando-Cubango',
                complement: 'Talatona',
                country: 'Angola',
                state: 'Luanda',
                city: 'Luanda',
            },
        ],
        dependentsList: [
            {
                name: 'Mauro',
                age: 5,
                document: 22011944800,
            }
        ],
    },
    {
        name: 'Marcos',
        email: 'marcos@hotmail.com',
        country: 'Angola',
        state: 'Luanda',
        maritalStatus: MaritalStatusEnum.DIVORCED, // -> Estado Civil // -> Divorciado
        monthlyIncome: 7000000, // -> Renda Mensal
        birthDate: '11/11/1991',
        phoneList: [
            {
                type: PhoneTypeEnum.MOBILE, // -> Celular
                areaCode: '+244', // -> DDD
                internationalCode: '+244', // -> DDI
                number: '942-110-777', // -> Número
            },
        ],
        addressList: [
            {
                type: AddressTypeEnum.ALTERNATIVE, // -> Alternativo
                street: 'Estrada de Tal',
                complement: 'Próximo ao shopping',
                country: 'Angola',
                state: 'Luanda',
                city: 'Luanda',
            },
        ],
        dependentsList: [],
    }
];


  getUsers(): Observable<UsersListResponse> {
    return new Observable<UsersListResponse>((observer) => {
      setTimeout(() => {
        observer.next(this.usersList);
      }, 500);
    });
  }
}
