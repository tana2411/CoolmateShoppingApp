import { Component, Input } from '@angular/core';
import { TypeofProduct, TypeItem } from '../typeof-product';
import { MyPipePipe } from "../my-pipe.pipe";
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-product-list',
  imports: [MyPipePipe,RouterModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
 @Input() products: (TypeofProduct | TypeItem)[] = [];

  selectedOptions: { [id: number]: { size?: string } } = {};

  selectSize(product: TypeofProduct | TypeItem, size: string) {
    if (!this.selectedOptions[product.id]) {
      this.selectedOptions[product.id] = {};
    }
    this.selectedOptions[product.id].size = size;
  }
}
