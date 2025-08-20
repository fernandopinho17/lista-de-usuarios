import { PhoneTypeEnum } from "../enums/phone-type.enum";

export const phoneTypeDescritonMap: { [key in PhoneTypeEnum]: string } = {
  [PhoneTypeEnum.RESIDENTIAL]: 'Residencia',
  [PhoneTypeEnum.MOBILE]: 'Telefone',
  [PhoneTypeEnum.EMERGENCY]: 'Emergência',
};
