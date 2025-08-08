import { Injectable } from '@angular/core';
import { TypeItem,WearItem } from './typeof-product';

import { ProductType,Gender } from './product';
import { typeWear } from './product-data';
@Injectable({
  providedIn: 'root'
})


export class ShopmainService {

  constructor() { }

private bannerHeaderImage :string[]=[
  'img/main-img/banner-img1.avif'
  ,
  'img/main-img/banner-img2.avif'
    ,
  'img/main-img/banner-img3.avif'
      ,
  'img/main-img/banner-img4.avif'
  ,
  'img/main-img/banner-img5.avif'
  ,
  'img/main-img/banner-img6.avif'

]



getImage(): string []{

return this.bannerHeaderImage;

}


private wear: WearItem []=[

{id:1,name:'ÁO THUN NAM',img:'img/main-img/menwear/thun.avif',gender :Gender.Men,type:ProductType.Tshirt},
{id:2,name:'ÁO POLO',img:'img/main-img/menwear/polo.avif',gender :Gender.Men,type:ProductType.Polo},
{id:3,name:'QUẦN SHORT',img:'img/main-img/menwear/quanshort.avif',gender :Gender.Men,type:ProductType.Shorts},
{id:4,name:'ĐỒ LÓT',img:'img/main-img/menwear/dolot.avif',gender :Gender.Men,type:ProductType.Underwear},
{id:5,name:'ĐỒ BƠI',img:'img/main-img/menwear/doboi.avif',gender :Gender.Men,type:ProductType.Swimsuit},
{id:6,name:'PHỤ KIỆN',img:'img/main-img/menwear/phukien.avif',gender :Gender.Men,type:ProductType.accessory},
{id:7,name:'BRA&LEGGINGS',img:'img/main-img/menwear/bra.avif',gender :Gender.Women,type:ProductType.Legging},
{id:8,name:'ÁO THỂ THAO',img:'img/main-img/menwear/thethaonu.avif',gender :Gender.Women,type:ProductType.SportTee},
{id:9,name:'QUẦN THẺ THAO',img:'img/main-img/menwear/quanthethaonu.avif',gender :Gender.Women,type:ProductType.ShortPant},
{id:10,name:'PHỤ KIỆN',img:'img/main-img/menwear/phukiennu.avif',gender :Gender.Women,type:ProductType.accessory}
]


selectedGender:'men'|'women'='men';


getFilterWear():WearItem[]

{
return this.wear.filter(item=> item.gender===this.selectedGender)
}

selectGender(gender:'men'|'women'){
  this.selectedGender=gender;
}

  getWearById(id: number) {
    return this.wear.find(w => w.id === id);
  }










getTypeWear(): TypeItem[] {
return typeWear
}














  getColors(): string[] {
  return ['red', 'blue', 'white', 'green', 'black','purple', 'yellow'];
  }

  getSizes():string[]{
    return ['S','M','L','XL','2XL','3XL',]
  }

}
