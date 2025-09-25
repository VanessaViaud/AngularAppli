import { AbstractControl, ValidatorFn, Validators } from "@angular/forms";


export function emailValidator(): ValidatorFn {
    return (control: AbstractControl<string>) => {
        if(!control.value) return null;
      const forbidden = !control.value.endsWith('eni.fr');
      return forbidden ? { emailEni: { value: control.value } } : null;
}   ;
}