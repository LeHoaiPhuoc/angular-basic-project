import { Component, signal, Input, Output, EventEmitter, OnChanges, SimpleChanges, OnDestroy } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { RouterLink, RouterOutlet } from "@angular/router";
import { CurrencyPipe } from '../header-layout/pipes/CurrencyPipe.pipe';
import { UpperCaseyPipe } from '../header-layout/pipes/UpperCasePipe.pipe';
import { NgFor, NgIf } from "@angular/common";
import { ProductItems } from '../types/productItem';


@Component({
  selector: 'app-product-item',
  imports: [RouterLink, UpperCaseyPipe, CurrencyPipe, NgFor, NgIf],
  templateUrl: './productItem.component.html',
  styleUrl: './productItem.component.css'
})
export class ProductItemComponent implements OnChanges, OnDestroy {
  protected readonly title = signal('angular-basic-project');

  @Input() products: ProductItems[] = [];

  @Output() dataEvent = new EventEmitter<number>();

  get totalPrice(): string{
    const sum = this.products.reduce((total, item) => {
      return total + item.price;

    }, 0);

    return `Total Price ${sum}`;
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes['products'].currentValue);
    console.log(changes['products'].previousValue);
  }

  ngOnDestroy(): void {
    console.log('Component removed');
  }

  handleDelete = (id: number) =>{
     this.dataEvent.emit(id);
  }
}
