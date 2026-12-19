import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css'],
})
export class ContactoComponent {
  formData = {
    nombre: '',
    correo: '',
    mensaje: '',
  };

  feedback = '';

  enviarFormulario(form: NgForm) {
    if (form.valid) {
      this.feedback = 'Formulario validado. Esta demostración no envía mensajes.';
      form.resetForm();
    } else {
      this.feedback = 'Revisa los campos obligatorios y el correo electrónico.';
      form.control.markAllAsTouched();
    }
  }
}




