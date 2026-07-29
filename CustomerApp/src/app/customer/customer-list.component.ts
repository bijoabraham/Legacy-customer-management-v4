import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

interface Customer {
  customerId: number;
  customerName: string;
  email: string;
  location: string;
  customerTypeDisplayName: string;
}

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    MatTableModule, MatPaginatorModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatButtonModule, MatIconModule
  ],
  template: `
    <div class="container" style="padding: 20px;">
      <h2>Customer list</h2>
      
      <div class="filters" style="display: flex; gap: 16px; margin-bottom: 20px; align-items: baseline;">
        <mat-form-field appearance="outline">
          <mat-label>Customer Name</mat-label>
          <input matInput [(ngModel)]="filters.name" (ngModelChange)="applyFilter()" placeholder="Name...">
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Email</mat-label>
          <input matInput [(ngModel)]="filters.email" (ngModelChange)="applyFilter()" placeholder="Email...">
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Location</mat-label>
          <input matInput [(ngModel)]="filters.location" (ngModelChange)="applyFilter()" placeholder="Location...">
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Customer Type</mat-label>
          <mat-select [(ngModel)]="filters.type" (ngModelChange)="applyFilter()">
            <mat-option value="">All Types</mat-option>
            <mat-option value="0">Person</mat-option>
            <mat-option value="1">Corporation</mat-option>
          </mat-select>
        </mat-form-field>
        
        <button mat-raised-button color="primary" routerLink="/create">Create customer</button>
      </div>

      <table mat-table [dataSource]="dataSource" class="mat-elevation-z8" style="width: 100%;">
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef> Customer Name </th>
          <td mat-cell *matCellDef="let element"> 
            <a [routerLink]="['/details', element.customerId]">{{element.customerName}}</a> 
          </td>
        </ng-container>

        <ng-container matColumnDef="email">
          <th mat-header-cell *matHeaderCellDef> Email </th>
          <td mat-cell *matCellDef="let element"> {{element.email}} </td>
        </ng-container>

        <ng-container matColumnDef="location">
          <th mat-header-cell *matHeaderCellDef> Location </th>
          <td mat-cell *matCellDef="let element"> {{element.location}} </td>
        </ng-container>

        <ng-container matColumnDef="type">
          <th mat-header-cell *matHeaderCellDef> Customer Type </th>
          <td mat-cell *matCellDef="let element"> {{element.customerTypeDisplayName}} </td>
        </ng-container>

        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef> Actions </th>
          <td mat-cell *matCellDef="let element">
            <button mat-icon-button color="accent" [routerLink]="['/edit', element.customerId]">
              <mat-icon>edit</mat-icon>
            </button>
            <button mat-icon-button color="warn" [routerLink]="['/delete', element.customerId]">
              <mat-icon>delete</mat-icon>
            </button>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
      </table>

      <mat-paginator [length]="totalItems" [pageSize]="10" (page)="onPageChange($event)" showFirstLastButtons></mat-paginator>
    </div>
  `
})
export class CustomerListComponent implements OnInit {
  displayedColumns: string[] = ['name', 'email', 'location', 'type', 'actions'];
  dataSource: Customer[] = [];
  totalItems = 0;
  
  filters = {
    name: '',
    email: '',
    location: '',
    type: ''
  };

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit() {
    this.loadData();
  }

  applyFilter() {
    this.paginator?.firstPage();
    this.loadData();
  }

  onPageChange(event: any) {
    this.loadData(event.pageIndex);
  }

  private loadData(pageIndex: number = 0) {
    // Scaffolded data. A real implementation would call HttpClient
    this.dataSource = [];
    this.totalItems = 0;
  }
}
