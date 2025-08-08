import { Component,ElementRef,OnInit, Pipe, ViewChild } from '@angular/core';
import { ShopmainService } from '../shopmain.service';
import { CommonModule } from '@angular/common';
import { WearItem,TypeItem } from '../typeof-product';
import { fromEvent, pipe, scan } from 'rxjs';
import { MyPipePipe } from "../my-pipe.pipe";
import { RouterModule } from '@angular/router';
import { ProductType } from '../product';
@Component({
  selector: 'app-banner',
  imports: [CommonModule, MyPipePipe,RouterModule],
  templateUrl: './banner.component.html',
  styleUrl: './banner.component.css'
})
export class BannerComponent implements OnInit {
topImg:string []=[];
wearItem: WearItem[]=[]
currentIndex=0;
typeItem:TypeItem[]=[]
productType:ProductType[]=[]
@ViewChild('sliderCasual', { static: false }) sliderCasual!: ElementRef;
  @ViewChild('sliderGym', { static: false }) sliderGym!: ElementRef;
constructor( private shopMainService:ShopmainService)
{}


ngOnInit(): void {

  console.log(this.productType)
  this.topImg=this.shopMainService.getImage()
  this.typeItem=this.shopMainService.getTypeWear()
  
}
next(){
  this.currentIndex=(this.currentIndex +1) % this.topImg.length
}
prev(){
    this.currentIndex=(this.currentIndex -1 +this.topImg.length) % this.topImg.length

}
get wears(): WearItem[] {
    return this.shopMainService.getFilterWear();
  }

  selectGender(gender: 'men' | 'women') {
    this.shopMainService.selectGender(gender);
  }

  get selectedGender(): 'men' | 'women' {
    return this.shopMainService.selectedGender;
  }
   @ViewChild('slider') sliderRef!: ElementRef;

 navigate(sliderType: string, direction: string) {
    let slider: ElementRef;
    
    // Xác định slider nào được sử dụng
    if (sliderType === 'casual') {
      slider = this.sliderCasual;
    } else if (sliderType === 'gym') {
      slider = this.sliderGym;
    } else {
      return;
    }

    if (slider) {
      const sliderElement = slider.nativeElement;
      const itemWidth = sliderElement.querySelector('.evrmenu-item')?.offsetWidth || 200;
      
      if (direction === 'prev') {
        sliderElement.scrollLeft -= itemWidth;
      } else if (direction === 'next') {
        sliderElement.scrollLeft += itemWidth;
      }
    }
  }





}
