import { Component, computed, signal } from '@angular/core';
import { NgClass } from "@angular/common";

interface  Characters{
   id: number;
   name: string;
   power: number;
}

@Component({
  selector: 'app-dragonball',
  imports: [],
  templateUrl: './dragonball.html',
})
export class Dragonball {
  name =signal('');
  power = signal(0); 


    characters = signal<Characters[]>([
      { id: 1, name: 'Goku', power: 9001 },
      // { id: 2, name: 'Vegeta', power: 8500 },
      // { id: 3, name: 'Piccolo', power: 7000 },
      // { id: 4, name: 'Yamcha', power: 500},
      // { id: 5, name: 'Krillin', power: 501},
    ]);

    addCharacter(){
      if(!this.name() || !this.power() || this.power()<= 0){
         return;}
    

      const newCharacter: Characters = {
        id: this.characters().length + 1,
        name: this.name(),
        power: this.power(),
      };
      this.characters.update( (list) => [...list, newCharacter]);
      this.resetfields();
}
    resetfields(){
      this.name.set('');
      this.power.set(0);
    } 
}

    // powerClasses = computed(() => {
    //   return{
    //     'text-danger': true,
    //   } 

    // }
    // );


