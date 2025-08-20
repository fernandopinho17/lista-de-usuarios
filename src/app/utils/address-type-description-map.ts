import { AddressTypeEnum } from "../enums/address-type.enum";

export const addressTypeDescriptionMap: { [key in AddressTypeEnum ]: string } = {
  [AddressTypeEnum.RESIDENTIAL]: 'Residencia',
  [AddressTypeEnum.WORK]: 'Trabalho',
  [AddressTypeEnum.ALTERNATIVE]: 'Alternativo',
};
