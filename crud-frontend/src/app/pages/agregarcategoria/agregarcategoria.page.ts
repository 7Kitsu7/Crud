import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { CategoriaService } from '../../services/categoria.service';
import { CategoriaModel } from '../../models/categoria.model';

@Component({
  selector: 'app-agregarcategoria',
  templateUrl: './agregarcategoria.page.html',
  styleUrls: ['./agregarcategoria.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]
})
export class AgregarcategoriaPage implements OnInit {
  @Input() categoria: CategoriaModel | null = null; // Cambié esto
  
  categoriaForm: FormGroup;
  isEditMode = false;
  categoriaId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private categoriaService: CategoriaService,
    private modalCtrl: ModalController
  ) {
    this.categoriaForm = this.fb.group({
      descripcion: ['', Validators.required]
    });
  }

  ngOnInit() {
    // Verificar si estamos en modo edición a través del Input
    if (this.categoria) {
      this.isEditMode = true;
      this.categoriaId = this.categoria.idcategoria!;
      this.categoriaForm.patchValue({
        descripcion: this.categoria.descripcion
      });
    }
  }

  // El resto del código se mantiene igual...
  guardarCategoria() {
    if (this.categoriaForm.valid) {
      const categoriaData: CategoriaModel = this.categoriaForm.value;

      if (this.isEditMode && this.categoriaId) {
        // Modo edición
        this.categoriaService.Actualizar(this.categoriaId, categoriaData).subscribe({
          next: (response) => {
            console.log('Categoría actualizada:', response);
            this.modalCtrl.dismiss();
          },
          error: (error) => {
            console.error('Error al actualizar:', error);
          }
        });
      } else {
        // Modo creación
        this.categoriaService.Agregar(categoriaData).subscribe({
          next: (response) => {
            console.log('Categoría guardada:', response);
            this.modalCtrl.dismiss();
          },
          error: (error) => {
            console.error('Error al guardar:', error);
          }
        });
      }
    } else {
      this.marcarCamposInvalidos();
    }
  }

  marcarCamposInvalidos() {
    Object.keys(this.categoriaForm.controls).forEach(key => {
      const control = this.categoriaForm.get(key);
      if (control?.invalid) {
        control.markAsTouched();
      }
    });
  }

  cancelar() {
    this.modalCtrl.dismiss();
  }
}