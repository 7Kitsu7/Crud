import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { ProductosService } from '../../services/productos.service';
import { CategoriaService } from '../../services/categoria.service';
import { CategoriaModel } from '../../models/categoria.model';
import { ProductoModel } from '../../models/producto.model';

@Component({
  selector: 'app-agregarproducto',
  templateUrl: './agregarproducto.page.html',
  styleUrls: ['./agregarproducto.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]
})
export class AgregarproductoPage implements OnInit {
  @Input() producto: ProductoModel | null = null; // 🔥 NUEVO: Input para edición
  
  productoForm: FormGroup;
  categorias: CategoriaModel[] = [];
  isEditMode = false; // 🔥 NUEVO: Bandera para modo edición
  productoId: number | null = null; // 🔥 NUEVO: ID para edición

  constructor(
    private fb: FormBuilder,
    private productoService: ProductosService,
    private categoriaService: CategoriaService,
    private modalCtrl: ModalController
  ) {
    this.productoForm = this.fb.group({
      descripcion: ['', Validators.required],
      idcategoria: ['', Validators.required],
      precio: ['', [Validators.required, Validators.min(0)]],
      cantidad: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit() {
    this.cargarCategorias();
    
    // 🔥 NUEVO: Verificar si estamos en modo edición
    if (this.producto) {
      this.isEditMode = true;
      this.productoId = this.producto.idproducto!;
      this.productoForm.patchValue({
        descripcion: this.producto.descripcion,
        idcategoria: this.producto.idcategoria,
        precio: this.producto.precio,
        cantidad: this.producto.cantidad
      });
    }
  }

  cargarCategorias() {
    this.categoriaService.ObtenerTodos().subscribe({
      next: (response) => {
        this.categorias = response;
        console.log('Categorías cargadas:', this.categorias);
      },
      error: (error) => {
        console.error('Error cargando categorías:', error);
      }
    });
  }

  guardarProducto() {
    if (this.productoForm.valid) {
      const productoData: ProductoModel = this.productoForm.value;

      if (this.isEditMode && this.productoId) {
        // 🔥 MODO EDICIÓN
        this.productoService.Actualizar(this.productoId, productoData).subscribe({
          next: (response) => {
            console.log('Producto actualizado:', response);
            this.modalCtrl.dismiss();
          },
          error: (error) => {
            console.error('Error al actualizar:', error);
          }
        });
      } else {
        // MODO CREACIÓN
        this.productoService.Agregar(productoData).subscribe({
          next: (response) => {
            console.log('Producto guardado:', response);
            this.modalCtrl.dismiss();
          },
          error: (error) => {
            console.error('Error al guardar:', error);
          }
        });
      }
    } else {
      console.log('Formulario inválido');
      this.marcarCamposInvalidos();
    }
  }

  marcarCamposInvalidos() {
    Object.keys(this.productoForm.controls).forEach(key => {
      const control = this.productoForm.get(key);
      if (control?.invalid) {
        control.markAsTouched();
      }
    });
  }

  cancelar() {
    this.modalCtrl.dismiss();
  }
}