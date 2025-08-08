import { Routes } from '@angular/router';
import { BannerComponent } from './banner/banner.component';
import { WearingComponent } from './wearing/wearing.component';
import { LayoutComponent } from './layout/layout.component';
import { CartComponent } from './cart/cart.component';
import { BuyItemComponent } from './buy-item/buy-item.component';
export const routes: Routes = [

 {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: BannerComponent }, // ✅ Trang mặc định
      { path: 'wear/:type', component: WearingComponent } ,// ✅ Route động theo ProductType
      { path :'cart',component:CartComponent},
      {path :'clothes/:id',component:BuyItemComponent}

    ]
  },
];
