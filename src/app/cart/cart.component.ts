import { Component } from '@angular/core'
import { CommonModule } from '@angular/common';

@Component({
  standalone:true,
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {

  cartItems: any[] = [];
constructor() {
  console.log('CartComponent đã được load');
  this.loadCart();
}

loadCart() {
  const savedCart = localStorage.getItem('cart');
  this.cartItems = savedCart ? JSON.parse(savedCart) : [];
}

remove(itemToRemove:any) {
  console.log('a')
  this.cartItems=this.cartItems.filter(item=>item !==itemToRemove
  )


  localStorage.setItem('cart',JSON.stringify(this.cartItems ))
}
}
