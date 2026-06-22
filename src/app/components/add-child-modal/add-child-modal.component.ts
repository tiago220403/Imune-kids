import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-child-modal',
  templateUrl: './add-child-modal.component.html',
  styleUrls: ['./add-child-modal.component.scss'],
  imports: [FormsModule],
})
export class AddChildModalComponent  implements OnInit {

  @Output() closeModal = new EventEmitter<void>();

  childName = '';
  childAge = '';
  
  close() {
    this.closeModal.emit();
  }

  @Output() saveChild = new EventEmitter<{name: string; age: string}>();

  save() {
    this.saveChild.emit({
      name: this.childName,
      age: this.childAge
    })
  }
  
  constructor() { }

  ngOnInit() {}

}
