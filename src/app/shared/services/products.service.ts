import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Iproducts } from '../model/products';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private _httpClient:HttpClient) { }

 
 fetchProducts(){
  return this._httpClient.get<Iproducts[]>(`${environment.BASE_URL}/api/products`)
 }

}
