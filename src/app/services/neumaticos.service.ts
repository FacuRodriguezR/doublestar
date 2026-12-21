import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
// import { environment } from '../environments/environment';
import { Neumatico, slugModelo } from '../model/neumaticos-model';

@Injectable({
  providedIn: 'root'
})
export class NeumaticosService {
  private http = inject(HttpClient);
  constructor() { }

  // getModels(): Observable<any> {
  //   return this.http.get(environment.urlAs);
  // }

  // getModelosByProveedor(proveedor: string): Observable<any[]> {
  //   return this.http.get<any[]>(environment.urlAs).pipe(
  //     map(data => {
  //       const dataFiltrada = data.filter(item => item.proveedor === proveedor);

  //       // Obtener modelos únicos con imagen
  //       const modelosUnicos = [...new Set(dataFiltrada.map(item => item.diseno))].map(diseno => ({
  //         diseno: diseno,
  //         imagen: `https://www.redautoshop.com.ar/assets/images/products/neumaticos/webp/1-${diseno}K-m.webp`,
  //       }));

  //       return modelosUnicos;
  //     })
  //   );
  // }

  // // neumaticos.service.ts
  // getModeloByDiseno(diseno: string): Observable<any> {
  //   return this.http.get<any[]>(environment.urlAs).pipe(
  //     map(data => {
  //       const modelo = data.find(item => item.diseno === diseno);

  //       if (modelo) {
  //         return {
  //           ...modelo,
  //           imagen: `https://www.redautoshop.com.ar/assets/images/products/neumaticos/webp/1-${diseno}K-m.webp`
  //         };
  //       }

  //       return null;
  //     })
  //   );
  // }


  getModelosJson(): Observable<Neumatico[]> {
    return this.http.get<Neumatico[]>('/assets/data/neumaticos.json')
  }

  getModelosJsonByDiseno(diseno: string): Observable<any> {
    return this.http.get<Neumatico[]>('/assets/data/neumaticos.json').pipe(
      map(data => {
        return data.find(item => slugModelo(item.modelo) === slugModelo(diseno));
      })
    )
  }


}
