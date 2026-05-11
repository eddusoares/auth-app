import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(Auth);
  const token = authService.token();
  if ( token){
    const clonedReq = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    })
    return next(clonedReq);
  }
  return next(req);
};
