import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { emailValidator } from '../../validators/emails';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  contactForm: FormGroup = new FormGroup({
    //ajouter aussi un validateur de pattern pour l'email
    name: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, emailValidator()]),
    message: new FormControl('', [Validators.required, Validators.minLength(15)]),
    '': new FormControl(''),
  });
  onSubmit() {
    if (this.contactForm.valid) {
      alert('Message sent, thank you !!!');
      this.contactForm.reset();

      //pas besoin de gérer le else car le bouton submit est désactivé si le form n'est pas valide
      // } else {
      //   alert('Form not valid');
      // }
    }
  }
}