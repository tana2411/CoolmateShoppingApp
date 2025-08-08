import { TypeItem, TypeofProduct } from "./typeof-product";
import { Gender, ProductType } from "./product";



const tShirtData=[
{
    name:'Mẫu áo thun 01',
    img: 'img/main-img/menwear/thun.avif',
    sizes: ['S', 'M', 'L'],
    color: ['black', 'white','green'],
    cost: '1500000'
},

{
    name:'Mẫu áo thun 02',
    img: 'img/main-img/menwear/thun.avif',
    sizes: ['S', 'M', 'L','XL','3XL'],
    color: ['black', 'white','red'],
    cost: '250000'
},


{
    name:'Mẫu áo thun 03',
    img: 'img/main-img/menwear/thun.avif',
    sizes: ['S', 'M', 'L'],
    color: ['black', 'white','red','blue'],
    cost: '500000'
},
]



const poloData =[
 {    name:'Mẫu Polo 01',
    img: 'img/main-img/menwear/polo.avif',
    sizes: ['S', 'M', 'L','2XL','3XL'],
    color: ['black', 'white'],
    cost: '200000'
},

{    name:'Mẫu Polo 02',
    img: 'img/main-img/menwear/polo.avif',
    sizes: ['S', 'M', 'L'],
    color: ['black', 'white','orange'],
    cost: '350000'
},



{    name:'Mẫu Polo 03',
    img: 'img/main-img/menwear/polo.avif',
    sizes: [ 'M', 'L'],
    color: ['black', 'white'],
    cost: '2500000'
},

]


const shortsData =[
 {    name:'Mẫu quần Short 01',
    img: 'img/main-img/menwear/quanshort.avif',
    sizes: ['S', 'M', 'L'],
    color: ['black', 'white','red','blue'],
    cost: '2500000'
},

 {    name:'Mẫu quần Short 02',
    img: 'img/main-img/menwear/quanshort.avif',
    sizes: ['S', 'M', 'L','3XL'],
    color: ['black', 'white','purple'],
    cost: '2500000'
},



]



const underwearData = [
  {
    name: 'Quần lót nam 01',
    img: 'img/main-img/menwear/dolot.avif',
    sizes: ['M', 'L', 'XL'],
    color: ['black', 'grey'],
    cost: '150000'
  }
];

const swimsuitData = [
  {
    name: 'Đồ bơi nam 01',
    img: 'img/main-img/menwear/doboi.avif',
    sizes: ['M', 'L'],
    color: ['blue', 'red'],
    cost: '350000'
  }
];

const leggingData = [
  {
    name: 'Quần legging nam 01',
    img: 'img/main-img/menwear/bra.avif',
    sizes: ['S', 'M', 'L'],
    color: ['black','yallow'],
    cost: '400000'
  }
];

const sportTeeData = [
  {
    name: 'Áo thể thao nam 01',
    img: 'img/main-img/menwear/aothethao.avif',
    sizes: ['M', 'L'],
    color: ['white', 'blue'],
    cost: '300000'
  }
];

const shortPantData = [
  {
    name: 'Quần short thể thao 01',
    img: 'img/main-img/menwear/quanthethao.avif',
    sizes: ['M', 'L'],
    color: ['grey', 'black'],
    cost: '280000'
  }
];


function generateStableId(name: string, productType: ProductType): number {
  const str = name + productType;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0; // số nguyên dương
  }
  return hash;
}
function mapWithId(data: any[], productType: ProductType): TypeofProduct[] {
  return data.map(item => ({
    ...item,
    id:generateStableId(item.name, productType),
    gender: Gender.Men,
    productType
  }));
}

export const typeOfProduct: TypeofProduct[] = [
  ...mapWithId(tShirtData, ProductType.Tshirt),
  ...mapWithId(poloData, ProductType.Polo),
  ...mapWithId(shortsData, ProductType.Shorts),
  ...mapWithId(underwearData, ProductType.Underwear),
  ...mapWithId(swimsuitData, ProductType.Swimsuit),
  ...mapWithId(leggingData, ProductType.Legging),
  ...mapWithId(sportTeeData, ProductType.SportTee),
  ...mapWithId(shortPantData, ProductType.ShortPant),
];




export const  typeWear: TypeItem[] =

[{id:1,name:'Áo casual mẫu 1',img:'img/main-img/casual/casual1.jpg',sizes :['M','L','XL'],cost:'499000', color:['red','blue','green','black'],type:'casual'}
,
{id:2,name:'Áo casual mẫu 2',img:'img/main-img/casual/casual2.jpg',sizes :['S','M','L','XL'],cost:'500000', color:['red','purple','green'],type:'casual'}
,
{id:3,name:'Áo casual mẫu 3',img:'img/main-img/casual/casual3.jpg',sizes :['M','L','XL','3XL'],cost:'500000', color:['yallow','purple','green'],type:'casual'}
,
{id:4,name:'Áo casual mẫu 4',img:'img/main-img/casual/casual4.jpg',sizes :['S','M','L','XL','3XL'],cost:'499000', color:['red','yallow','purple','red'],type:'casual'}
,
{id:5,name:'Áo casual mẫu 5',img:'img/main-img/casual/casual5.jpg',sizes :['M','L','XL','2XL'],cost:'499000', color:['green','black','red','white'],type:'casual'}
,
{id:6,name:'Áo casual mẫu 6',img:'img/main-img/casual/casual6.jpg',sizes :['S','M','L','XL'],cost:'500000', color:['red','blue','green','black'],type:'casual'}

,{id:7,name:'Áo casual mẫu 7',img:'img/main-img/casual/casual7.jpg',sizes :['S','M','L','XL','2XL'],cost:'499000', color:['red','red','red','red'],type:'casual'}
,
{id:8,name:'Áo chạy bộ mẫu 1',img:'img/main-img/casual/aochaybo1.jpg',sizes :['M','L','XL'],cost:'500000', color:['red','blue','green','black'],type:'gym'}
,
{id:9,name:'Áo chạy bộ mẫu 2',img:'img/main-img/casual/aochaybo2.jpg',sizes :['S','M','L','XL'],cost:'499000', color:['red','purple','green'],type:'gym'}
,
{id:10,name:'Áo chạy bộ mẫu 3',img:'img/main-img/casual/aochaybo3.jpg',sizes :['M','L','XL','3XL'],cost:'500000', color:['yallow','purple','green'],type:'gym'}
,
{id:11,name:'Áo chạy bộ mẫu 4',img:'img/main-img/casual/aochaybo4.jpg',sizes :['S','M','L','XL','3XL'],cost:'500000', color:['red','yallow','purple','red'],type:'gym'}
,
{id:12,name:'Áo chạy bộ mẫu 5',img:'img/main-img/casual/aochaybo5.jpg',sizes :['M','L','XL','2XL'],cost:'499000', color:['green','black','red','white'],type:'gym'}
,
{id:13,name:'Áo chạy bộ mẫu 6',img:'img/main-img/casual/aochaybo6.jpg',sizes :['S','M','L','XL'],cost:'500000', color:['red','blue','green','black'],type:'gym'}

,{id:14,name:'Áo chạy bộ mẫu 7',img:'img/main-img/casual/aochaybo7.jpg',sizes :['S','M','L','XL','2XL'],cost:'499000', color:['red','red','red','red'],type:'gym'}

]



