import { ChangeDetectionStrategy,Component, signal } from "@angular/core";

@Component({
    templateUrl: './counter.component.html',
    styles: `
        button {
            margin-right: 10px;
            width: 50px;
            height: 30px;
            padding: 5px;
        }
    `,
    // changeDetection: ChangeDetectionStrategy.OnPush,
})

export class CounterComponent {
    counter = 1;
    counterSignal = signal(10);

    constructor(){
        setInterval( () => {
        //this.counter += 1;
        //console.log('Tick');
        // this.incresBy(1);
        //this.counterSignal.update( (v) => v + 1 );
            
    }, 2000);
    }

    incresBy(value: number){
        this.counter += value;
        this.counterSignal.update( (current) => current + value );
    }
    resetCounter(){
        this.counter = 0;
        this.counterSignal.set (0);   
    }
}