import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'addVND'
})
export class addVNDPipe implements PipeTransform {

  transform(value: number): string {
    return value.toLocaleString('vi-VN')+ ' ₫';
  }

  

}
