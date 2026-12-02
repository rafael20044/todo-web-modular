import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Const } from '../../consts/const';
import { LocalStorageService } from '../../services';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const storage = inject(LocalStorageService);
  const token = storage.getItem<string>(Const.ACCESS_TOKEN);

  if (!token) {
    return next(req);
  }

  if (req.url.includes('/users') && req.method == 'POST') {
    return next(req);
  }

  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  return next(authReq);
};
