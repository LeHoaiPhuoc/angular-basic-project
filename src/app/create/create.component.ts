import { Component, OnInit, signal } from '@angular/core';
import { BlogItem, ProductItems } from '../shared/types/productItem';
import { BlogService } from '../services/BlogService';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateComponent {

  product = new FormGroup({
    name: new FormControl('', Validators.required),
    price: new FormControl('', Validators.required)
  })

  protected readonly title = signal('angular-basic-project');
  
  id ='';
  productItem: ProductItems = {
    id: 0,
    image: '',
    name: '',
    price: 0,
  }

  get name(){
    return this.product.get('name');
  }

  get price(){
    return this.product.get('price');
  }

  
  constructor(private blogService: BlogService, private router: Router){}

  handleAddCart(){
    if(this.name?.hasError('required') || this.price?.hasError('required') ){
      return;
    }

    const blogItem: BlogItem ={
      id: Math.random(),
      title: String(this.name?.value),
      body: String(this.price?.value),
      author: 'mario',
    }

    this.blogService.postBlog(blogItem).subscribe(({data}: any)=>{
      if(data.id){
        this.router.navigate(['/']);
      }
    })

    console.log(this.name?.value);
    console.log(this.price?.value);
  }

}
