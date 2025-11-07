import { NoticiasRestService } from './../../services/noticias-rest.service';
import { Article } from 'src/app/interfaces/interfaces';
import { GestionNoticiasLeerService } from './../../services/gestion-noticias-leer.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss']
})
export class Tab1Page {

  //Declaramos y creamos el array de noticias vacío
  listaNoticias: Article[] = [];
  categorias = [
    { value: 'general', label: 'General' },
    { value: 'business', label: 'Negocios' },
    { value: 'entertainment', label: 'Entretenimiento' },
    { value: 'health', label: 'Salud' },
    { value: 'science', label: 'Ciencia' },
    { value: 'sports', label: 'Deportes' },
    { value: 'technology', label: 'Tecnología' }
  ];
  categoriaSeleccionada: string = 'general';

  constructor(private noticiasRestService: NoticiasRestService,public gestionNoticiasLeerService: GestionNoticiasLeerService) { 
    this.categoriaSeleccionada = 'general';
    this.cargarNoticias();
  }

  // Comprueba si la noticia seleccionada (checked) está para leer o no
  seleccionado(item: Article): boolean {
    let indice: number = this.gestionNoticiasLeerService.buscarNoticia(item);
    if (indice != -1) {
      return true;
    }
    return false; 
  }

  // Cuando cambia el check, en función de su valor añade o borra la noticia del array
  checkNoticia(eventoRecibido: any, item: Article) {
    let estado: boolean = eventoRecibido.detail.checked;
    if (estado) {
      this.gestionNoticiasLeerService.addNoticias(item);
    } else {
      this.gestionNoticiasLeerService.borrarNoticia(item);
    }    
  }


noticiaCambiada(event: any) {
  this.categoriaSeleccionada = event.detail.value;
  this.cargarNoticias();
}

private cargarNoticias() {
  this.noticiasRestService.getNoticiasPorCategoria(this.categoriaSeleccionada, 'us')
    .subscribe({
      next: (resp) => this.listaNoticias = resp.articles,
      error: (err) => console.error('Error al cargar noticias:', err)
    });
}


}
