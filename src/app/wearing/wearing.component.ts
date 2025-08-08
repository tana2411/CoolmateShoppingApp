import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ShopmainService } from '../shopmain.service';
import { MyPipePipe } from '../my-pipe.pipe';
import { Gender, ProductType } from '../product';
import { TypeofProduct } from '../typeof-product';
import { typeOfProduct } from '../product-data';
import { RouterModule } from '@angular/router';
import { ProductListComponent } from "../product-list/product-list.component";
@Component({
  standalone:true,
  selector: 'app-wearing',
  imports: [CommonModule, MyPipePipe, RouterModule, ProductListComponent],
  templateUrl: './wearing.component.html',
  styleUrl: './wearing.component.css'
})
export class WearingComponent implements OnInit {
products: TypeofProduct[] = [];
allSizes: string[] = [];
allColors: string[] = [];
showNotification = false;
selectedOptions: { [index: number]: { size?: string; color?: string } } = {};

  selectedColor: string | null = null;
  selectedSize: string | null = null;
selectedCostRanges: [number, number][] = [];
  constructor(private route: ActivatedRoute,
    private shopMain: ShopmainService
  ) {}


  costRanges: [number, number][] = [
  [0, 300000],
  [300000, 500000],
  [500000, 99999999]
];

isCostRangeSelected(min: number, max: number): boolean {
  return this.selectedCostRanges.some(r => r[0] === min && r[1] === max);
}

originalProducts: TypeofProduct[] = []; 

ngOnInit() {


    this.allSizes = this.shopMain.getSizes();
  this.allColors = this.shopMain.getColors();
  // lấy type từ route
  this.route.paramMap.subscribe(params => {
    const typeParam = params.get('type')?.toLowerCase();
    const matchedType = Object.values(ProductType).find(t => t.toLowerCase() === typeParam);
    
    if (matchedType) {
      this.originalProducts = typeOfProduct.filter(p => p.productType === matchedType);
      this.products = [...this.originalProducts];
    }
  });
}
  filterByColor(color: string) {
    if (this.selectedColor === color) {
      this.selectedColor = null;
    } else {
      this.selectedColor = color;
    }
    this.applyFilters();
  }

  filterBySize(size: string) {
    if (this.selectedSize === size) {
      this.selectedSize = null;
    } else {
      this.selectedSize = size;
    }
    this.applyFilters();
  }
filterByCost(min: number, max: number, event: any) {
  const checked = event.target.checked;

  if (checked) {

    this.selectedCostRanges.push([min, max]);
  } else {
  
    this.selectedCostRanges = this.selectedCostRanges.filter(
      range => !(range[0] === min && range[1] === max)
    );
  }

  this.applyFilters();
}
  applyFilters() {
  this.products = this.originalProducts.filter(product => {
    const matchSize = this.selectedSize ? product.sizes.includes(this.selectedSize) : true;
    const matchColor = this.selectedColor ? product.color.includes(this.selectedColor) : true;

    const cost = +product.cost; 

    const matchCost = this.selectedCostRanges.length
      ? this.selectedCostRanges.some(([min, max]) => cost >= min && cost <= max)
      : true;

    return matchSize && matchColor && matchCost;
  });
}

selectColor(index: number, color: string) {
  if (!this.selectedOptions[index]) {
    this.selectedOptions[index] = {};
  }
  this.selectedOptions[index].color = color;

  const product = this.originalProducts[index];
  this.checkAndAddToCart(product, index);
}


selectSize(product: TypeofProduct, size: string) {
  const id = product.id;
  if (!this.selectedOptions[id]) {
    this.selectedOptions[id] = {};
  }
  this.selectedOptions[id].size = size;
  this.checkAndAddToCart(product, id); 
}

checkAndAddToCart(product: TypeofProduct, index: number) {
  const selected = this.selectedOptions[index];
  if (selected?.size && selected?.color) {
    this.addToCart(product, selected.size, selected.color);
  }
}


addToCart(product: TypeofProduct, size: string, color: string): void {
  const cartItem = {
    id:product.id,
    name: product.name,
    img: product.img,
    size,
    color,
    cost: product.cost,
    quantity: 1
  };

  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push(cartItem);
  localStorage.setItem('cart', JSON.stringify(cart));
  console.log('🛒 Đã thêm vào giỏ hàng:', cartItem);

this.showNotification = true;
  setTimeout(() => {
    this.showNotification = false;
  }, 3000);

}


}