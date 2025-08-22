import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ProductDetailComponent } from './product-detail.component';

const routes: Routes = [
	{ path: '', component: ProductDetailComponent }
];

@NgModule({
	declarations: [ProductDetailComponent],
	imports: [CommonModule, MatButtonModule, MatIconModule, RouterModule.forChild(routes)]
})
export class ProductDetailModule {}


