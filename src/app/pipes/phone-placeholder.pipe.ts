import { Pipe, PipeTransform } from '@angular/core';
import { PhoneTypeEnum } from '../enums/phone-type.enum';

@Pipe({
  name: 'phonePlaceholder'
})
export class PhonePlaceholderPipe implements PipeTransform {
  transform(phoneType: number): string {
    const phoneMaskMap: { [key in PhoneTypeEnum]: string } = {
      [PhoneTypeEnum.RESIDENTIAL]: '+244 938-228-580',
      [PhoneTypeEnum.MOBILE]: '+244 919-219-452',
      [PhoneTypeEnum.EMERGENCY]: '+244 934-365-740 ou +244 919-219-452' ,
    };

    return phoneMaskMap[phoneType as PhoneTypeEnum];
  }
}
