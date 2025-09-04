import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name:string=''
  url:string=''
  check()
  {
    this.name=this.name.toLowerCase()
    if(this.name=='shinchan')
    {
      this.url='https://i.pinimg.com/736x/3d/96/eb/3d96eba59a324ac1570e174fd5bb5e94.jpg'
      this.name='';
    }
    else if(this.name=='doremon')
    {
      this.url='https://upload.wikimedia.org/wikipedia/en/b/bd/Doraemon_character.png';
      this.name='';
    }
    else
      this.url=''
  }
}
