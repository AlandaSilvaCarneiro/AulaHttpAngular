import { Component, inject, OnInit } from '@angular/core';
import { FoodListCom } from '../../app/service/food-list';
import { Food } from '../../models/food';

@Component({
  selector: 'app-food-list',
  imports: [],
  templateUrl: './food-list.html',
  styleUrl: './food-list.scss',
})

export class FoodList  implements OnInit{
  public listArrayComida:Array<Food>=[];

private foodService = inject(FoodListCom)


ngOnInit(): void {
  this.load();
}

load(){
  this.foodService.getAll().subscribe(data => this.listArrayComida = data);
}
public addlistComida( comida: string){
  return this.foodService.create(comida).subscribe(
   data => this.listArrayComida.push(data)
  );
 
}

public delecaoComida(id:string| undefined){
    if (!id) return;
  return this.foodService.delete(id).subscribe(
    {
      next : () =>{
        this.listArrayComida = this.listArrayComida.filter(
          item =>{
             item.id !== id
          }
        )
      },
      error: (err) => { 
      console.log('erro:', JSON.stringify(err, null, 2));
    }
    }
  );

}
}
