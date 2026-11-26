import { inject, Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class AlertService {

  constructor() {}

  success(message: string){
    Swal.fire({
      title: 'Success',
      text: message,
      icon: 'success',
      confirmButtonText: 'OK',
    });
  }

  error(message: string){
    Swal.fire({
      title: 'Error!',
      text: message,
      icon: 'error',
      confirmButtonText: 'OK',
    });
  }

  warning(message: string){
    Swal.fire({
      title: 'Warning!',
      text: message,
      icon: 'warning',
      confirmButtonText: 'OK',
    });
  }

  message(message: string){
    Swal.fire({
      title: 'Message',
      text: message,
      icon: 'info',
      confirmButtonText: 'OK',
    });
  }

  alert(title: string, message: string, onOk?: () => void) {
    Swal.fire({
      title: title,
      text: message,
      icon: 'info',
      confirmButtonText: 'OK',
    }).then((result) => {
      if (result.isConfirmed) {
        onOk?.();
      }
    });
  }

  confirm(title: string, message: string, onOk: () => void, onCancel?: () => void){
    Swal.fire({
      title: title,
      text: message,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'OK',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        onOk();
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        onCancel?.();
      }
    });
  }
}
