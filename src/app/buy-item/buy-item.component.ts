import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { typeOfProduct,typeWear } from '../product-data';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TypeofProduct, TypeItem } from '../typeof-product';
import { MyPipePipe } from "../my-pipe.pipe";

@Component({
  selector: 'app-buy-item',
  imports: [CommonModule, MyPipePipe,RouterModule],
  templateUrl: './buy-item.component.html',
  styleUrls: ['./buy-item.component.css']   // Sửa lại đúng là 'styleUrls' (số nhiều)
})
export class BuyItemComponent implements OnInit {

 products = [...typeOfProduct, ...typeWear];  
  product: TypeofProduct | TypeItem | undefined;

  selectedOptions: { [index: number]: { size?: string; color?: string } } = {};
  selectedSize: string = '';
  selectedColor: string = '';
  quantity: number = 1;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    console.log('check');

    const idParam = this.route.snapshot.paramMap.get('id');
    console.log('ID lấy từ URL:', idParam);

    const productId = Number(idParam);
    console.log('ID sau khi ép số:', productId);

    this.product = this.products.find(p => p.id === productId);
    console.log('Sản phẩm tìm thấy:', this.product);
  }

  increaseQuantity(): void {
    this.quantity++;
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  selectSize(index: number, size: string): void {
    if (!this.selectedOptions[index]) {
      this.selectedOptions[index] = {};
    }
    this.selectedOptions[index].size = size;
    console.log('Size selected:', size);
  }

  selectColor(index: number, color: string): void {
    if (!this.selectedOptions[index]) {
      this.selectedOptions[index] = {};
    }
    this.selectedOptions[index].color = color;
    console.log('Color selected:', color);
  }

addToCart(product: TypeofProduct | TypeItem): void {
  if (!this.selectedSize || !this.selectedColor) {
    alert('❌ Vui lòng chọn kích cỡ và màu sắc trước khi thêm vào giỏ hàng.');
    return;
  }

  const cartItem = {
    id: product.id,
    name: product.name,
    img: product.img,
    size: this.selectedSize,
    color: this.selectedColor,
    cost: product.cost,
    quantity: this.quantity
  };

  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push(cartItem);
  localStorage.setItem('cart', JSON.stringify(cart));

  alert('✅ Sản phẩm đã được thêm vào giỏ hàng!');
  console.log('🛒 Thêm vào giỏ:', cartItem);

  this.selectedSize = '';
  this.selectedColor = '';
}

}
