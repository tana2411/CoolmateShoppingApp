import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'myPipe'
})
export class MyPipePipe implements PipeTransform {


  transform(value: string | number): string {

     console.log('Pipe nhận:', value); // 👈 kiểm tra xem có chạy không
  const numberValue = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(numberValue)) return 'Không hợp lệ';
  return numberValue.toLocaleString('vi-VN') + ' ₫';
}
}
