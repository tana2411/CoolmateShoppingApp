
import { ProductType } from "./product";
import { Gender } from "./product";


export interface  TypeofProduct {

id:number,
name: string;
img: string;
sizes: string[],
cost: string,
color: string[],
gender: Gender
productType: ProductType
}


export interface TypeItem {
  id:number,
name: string,
img: string,
sizes: string[],
cost: string,
color: string[],
type :'casual'|'gym'

}


export interface WearItem {
  id: number,
  name: string;
  img : string;
  gender: Gender
  type: ProductType
}




