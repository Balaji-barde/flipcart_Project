import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Iproducts } from '../../model/products';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-products-dashboard',
  templateUrl: './products-dashboard.component.html',
  styleUrls: ['./products-dashboard.component.scss'],
})
export class ProductsDashboardComponent implements OnInit {
  productsArr: Array<Iproducts> = [];
  constructor(private _productService: ProductsService) {}

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this._productService.fetchProducts().subscribe({
      next: (res) => {
        console.log(res);
        this.productsArr = res;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
