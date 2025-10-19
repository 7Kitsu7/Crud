import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController, AlertController } from '@ionic/angular';
import { ProductosService } from '../../services/productos.service';
import { ProductoModel } from '../../models/producto.model';
import { AgregarproductoPage } from '../agregarproducto/agregarproducto.page';

@Component({
  selector: 'app-producto',
  templateUrl: './producto.page.html',
  styleUrls: ['./producto.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class ProductoPage implements OnInit {
  productos: ProductoModel[] = [];

  constructor(
    private service: ProductosService, 
    private modalCtrl: ModalController,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.cargarProductos();
  }

  cargarProductos() {
    this.service.ObtenerTodos().subscribe({
      next: (response) => {
        this.productos = response;
        console.log('Productos cargados:', this.productos);
      },
      error: (error) => {
        console.error('Error cargando productos:', error);
      }
    });
  }

  async Agregar() {
    const modal = await this.modalCtrl.create({
      component: AgregarproductoPage
    });

    modal.onDidDismiss().then(() => {
      this.cargarProductos();
    });

    return await modal.present();
  }

  // 🔥 NUEVO MÉTODO PARA EDITAR
  async Editar(producto: ProductoModel) {
    const modal = await this.modalCtrl.create({
      component: AgregarproductoPage,
      componentProps: {
        producto: producto
      }
    });

    modal.onDidDismiss().then(() => {
      this.cargarProductos();
    });

    return await modal.present();
  }

  // 🔥 NUEVO MÉTODO PARA ELIMINAR
  async Eliminar(producto: ProductoModel) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar Eliminación',
      message: `¿Estás seguro de eliminar el producto "${producto.descripcion}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          handler: () => {
            this.service.Eliminar(producto.idproducto!).subscribe({
              next: () => {
                this.cargarProductos();
              },
              error: (error) => {
                console.error('Error eliminando producto:', error);
              }
            });
          }
        }
      ]
    });

    await alert.present();
  }
}