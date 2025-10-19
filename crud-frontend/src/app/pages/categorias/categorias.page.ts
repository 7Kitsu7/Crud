import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController, AlertController } from '@ionic/angular';
import { CategoriaService } from '../../services/categoria.service';
import { CategoriaModel } from '../../models/categoria.model';
import { AgregarcategoriaPage } from '../agregarcategoria/agregarcategoria.page';

@Component({
    selector: 'app-categorias',
    templateUrl: './categorias.page.html',
    styleUrls: ['./categorias.page.scss'],
    standalone: true,
    imports: [CommonModule, IonicModule]
})
export class CategoriasPage implements OnInit {
    categorias: CategoriaModel[] = [];

    constructor(
        private service: CategoriaService,
        private modalCtrl: ModalController,
        private alertCtrl: AlertController
    ) { }

    ngOnInit() {
        this.cargarCategorias();
    }

    cargarCategorias() {
        this.service.ObtenerTodos().subscribe({
            next: (response) => {
                this.categorias = response;
                console.log('Categorías cargadas:', this.categorias);
            },
            error: (error) => {
                console.error('Error cargando categorías:', error);
            }
        });
    }

    async Agregar() {
        const modal = await this.modalCtrl.create({
            component: AgregarcategoriaPage
        });

        modal.onDidDismiss().then(() => {
            this.cargarCategorias();
        });

        return await modal.present();
    }

    async Editar(categoria: CategoriaModel) {
        const modal = await this.modalCtrl.create({
            component: AgregarcategoriaPage,
            componentProps: {
                categoria: categoria
            }
        });

        modal.onDidDismiss().then(() => {
            this.cargarCategorias();
        });

        return await modal.present();
    }

    async Eliminar(categoria: CategoriaModel) {
        const alert = await this.alertCtrl.create({
            header: 'Confirmar Eliminación',
            message: `¿Estás seguro de eliminar la categoría "${categoria.descripcion}"?`,
            buttons: [
                {
                    text: 'Cancelar',
                    role: 'cancel'
                },
                {
                    text: 'Eliminar',
                    handler: () => {
                        this.service.Eliminar(categoria.idcategoria!).subscribe({
                            next: () => {
                                this.cargarCategorias();
                            },
                            error: (error) => {
                                console.error('Error eliminando categoría:', error);
                            }
                        });
                    }
                }
            ]
        });

        await alert.present();
    }
}