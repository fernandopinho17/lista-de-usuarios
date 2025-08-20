import { Pipe, PipeTransform } from '@angular/core';
import { PhoneTypeEnum } from '../enums/phone-type.enum';

@Pipe({
  name: 'phoneMask'
})
export class PhoneMaskPipe implements PipeTransform {
  transform(phoneType: number): string {
    const phoneMaskMap: { [key in PhoneTypeEnum]: string } = {
      [PhoneTypeEnum.RESIDENTIAL]: '+000 000 000 000',
      [PhoneTypeEnum.MOBILE]: '+000 000 000 000',
      [PhoneTypeEnum.EMERGENCY]: '+000 000 000 000||+000 000 000 000',
    };

    return phoneMaskMap[phoneType as PhoneTypeEnum];
  }
}
