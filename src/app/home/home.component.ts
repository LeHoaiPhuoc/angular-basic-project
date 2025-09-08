import { Component, DoCheck, OnDestroy, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '../shared/header-layout/pipes/CurrencyPipe.pipe';
import { UpperCaseyPipe } from '../shared/header-layout/pipes/UpperCasePipe.pipe';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductItems } from '../shared/types/productItem';
import { ProductItemComponent } from "../shared/product-item/productItem.component";
import { HttpClient } from '@angular/common/http';
import { BlogService } from '../services/BlogService';
import { map, Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [FormsModule, 
    CurrencyPipe, 
    UpperCaseyPipe, 
    NgFor, 
    NgClass, 
    NgIf, 
    RouterLink, 
    ProductItemComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy{
  protected readonly title = signal('angular-basic-project');

  title_2 = {
    name: "Phuoc",
    age: 22,
  }

  isDisable = false;

  contentImage = "Phuoc"

  nameBtn = "Click me";
  clickMessage ="";

  bindingMessage ="";

  isActive = true;

  isVisiable = true;

  getBlogApi: Subscription;

  products: ProductItems[] = [
  { 
    id: 1,
    name: 'Samba OG', 
    price: 1200000, 
    image: 'assets/images/giay.png' 
  },
  { 
    id: 2,
    name: 'Nike Air Force 1', 
    price: 2500000, 
    image: 'assets/images/nike_air_force_1.png' 
  },
  { 
    id: 3,
    name: 'Adidas Superstar', 
    price: 2200000, 
    image: 'assets/images/adidas_superstar.png' 
  },
  { 
    id: 4,
    name: 'MLB Big Ball Chunky', 
    price: 1800000, 
    image: 'assets/images/mlb_big_ball_chunky.png' 
  },
  { 
    id: 5,
    name: 'Converse Chuck Taylor', 
    price: 1500000, 
    image: 'assets/images/converse_chuck_taylor.png' 
  }
];

constructor(private blogService: BlogService){
  console.log('Initalize Component');
  this.getBlogApi = new Subscription();
}

ngOnInit(): void {
  this.getBlogApi = this.blogService.getBlogs().pipe(
    map(({ data }) =>
      data.map((item: any) => {
        return {
          ...item,
          name: item.title,
          price: Number(item.body),
          image: 'assets/images/converse_chuck_taylor.png',
        };
      })
    )
  )
  .subscribe(res => {
    this.products = res;
  });
}




ngOnDestroy(): void {
  if(this.getBlogApi){
    this.getBlogApi.unsubscribe();
    console.log('getBlogApi unsubcribed');
  }
}


handleDelete = (id: number) => {
  // const productIndex = this.products.findIndex(item => item.id == id);
  // if(productIndex != -1){
  //   this.products.splice(productIndex, 1);
  // }

  this.blogService.deleteBlog(id).subscribe(({data}: any)=>{
    if(data == 1){
      this.products = this.products.filter((item) => item.id !== id);
    }
  })
}


  handleClickMe(): void{
    this.clickMessage = "Click me Hello world";
  }

handleChangeVisiable = () => {
  this.isVisiable = false;
}

  updateField(): void{
    console.log("Hello world")
  }


}
