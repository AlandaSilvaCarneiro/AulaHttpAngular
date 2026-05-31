import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Food } from '../../models/food';
import { error } from 'node:console';

@Injectable({
  providedIn: 'root',
  
})
export class FoodListCom {

private http = inject(HttpClient);
private url = 'http://localhost:3000/foods';


public getAll(): Observable<Food[]>{
  return this.http.get<Food[]>(this.url);
  
}

public create(food:string): Observable<Food>{
  const foodApi:Food ={
      name:food,
      price:0,
      category:''
  };
  console.log("enviando isso a api"+JSON.stringify(foodApi));
return this.http.post<Food>(this.url,{name: food}).pipe(
  res => res,
  error => error
);



}

public delete(valor:string): Observable<Food>{
  return this.http.delete<Food>('${this.url}/${valor}').pipe(
    res => res,
    error=> error
  )
}

}
