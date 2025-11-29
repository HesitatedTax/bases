import { effect, Injectable, signal } from '@angular/core';
import { Characters } from '../interfaces/character.interface';

const loadFromLocalStorage = (): Characters[] =>{
  const characters =localStorage.getItem('characters');
  return characters ? JSON.parse(characters): [];

} ;                       



@Injectable({providedIn: 'root'})
export class DragonballService {
   
    characters = signal<Characters[]>(
     loadFromLocalStorage()
    );

    saveToLocalStorage = effect(() => {
      localStorage.setItem(`characters`, JSON.stringify(this.characters()))
      // console.log(`Character count ${this.characters().length}`);
    });


    addCharacter(characters: Characters){
    this.characters.update((list)=>[... list, characters])  

}
}