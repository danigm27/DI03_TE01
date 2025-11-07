import { Injectable } from '@angular/core';
import { Article } from '../interfaces/interfaces';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class GestionNoticiasLeerService {

  private leerNoticias : Article[] = [];

  constructor() { 
     this.cargarDesdeLocal();
  }

  // Devuelve todas las noticias para leer
  getNoticias() {
    return this.leerNoticias;
  }

  //Añade una nueva noticia al array para poder leer
  async addNoticias(noticia : Article){
    let noticiaString = JSON.stringify(noticia);
    noticia = JSON.parse(noticiaString);

    this.leerNoticias.push(noticia);
    await this.guardarEnLocal();
  }

  /* Comprueba si una noticia ya está en el array. */
  buscarNoticia(item: Article): number  {
    let articuloEncontrado: any = this.leerNoticias.find(
      function(noticia) { 
        return JSON.stringify(noticia) == JSON.stringify(item);
      }
    );
    let indice = this.leerNoticias.indexOf(articuloEncontrado);
    return indice;
  }

  // Borra una noticia del array
  async borrarNoticia(item: Article) {
    let indice = this.buscarNoticia(item);
    if (indice != -1) {
      this.leerNoticias.splice(indice, 1);
      await this.guardarEnLocal();
    }
  }

    // Guardar en Preferences
  private async guardarEnLocal() {
    await Preferences.set({
      key: 'noticiasSeleccionadas',
      value: JSON.stringify(this.leerNoticias)
    });
  }

  // Cargar desde Preferences
  private async cargarDesdeLocal() {
    const { value } = await Preferences.get({ key: 'noticiasSeleccionadas' });
    if (value) {
      this.leerNoticias = JSON.parse(value);
    }
  }

}
