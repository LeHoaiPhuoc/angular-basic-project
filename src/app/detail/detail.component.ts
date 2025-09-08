import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Route, RouterOutlet } from '@angular/router';
import { ProductItems } from '../shared/types/productItem';
import { BlogService } from '../services/BlogService';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.css'
})
export class DetailComponent implements OnInit {
  protected readonly title = signal('angular-basic-project');
  
  id ='';
  productItem: ProductItems = {
    id: 0,
    image: '',
    name: '',
    price: 0,
  }
  
  constructor(private route: ActivatedRoute, private blogService: BlogService){
    this.id = String(route.snapshot.paramMap.get('id'));
  }

  ngOnInit(): void {
  this.blogService.detailBlog(+this.id).subscribe(({ data }: any) => {
    this.productItem.id = data.id;
    this.productItem.image = 'assets/images/converse_chuck_taylor.png';
    this.productItem.name = data.title;
    this.productItem.price = data.body;
  });
}

}
