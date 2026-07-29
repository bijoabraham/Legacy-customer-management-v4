import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule, ReactiveFormsModule,
    MatButtonModule, MatCardModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatDatepickerModule, MatNativeDateModule
  ],
  template: `
    <div class="container" style="padding: 20px; max-width: 800px; margin: 0 auto;">
      <mat-card>
        <mat-card-header>
          <mat-card-title>{{ isEditMode ? 'Edit customer' : 'Add customer' }}</mat-card-title>
        </mat-card-header>
        
        <form [formGroup]="customerForm" (ngSubmit)="onSubmit()">
          <mat-card-content style="margin-top: 20px; display: flex; flex-direction: column; gap: 16px;">
            
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Customer Name</mat-label>
              <input matInput formControlName="customerName" required>
              <mat-error *ngIf="customerForm.get('customerName')?.hasError('required')">Name is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email">
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Location</mat-label>
              <input matInput formControlName="location">
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Notes</mat-label>
              <textarea matInput formControlName="notes" rows="4"></textarea>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Contract Date</mat-label>
              <input matInput [matDatepicker]="picker" formControlName="contractDate">
              <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
              <mat-datepicker #picker></mat-datepicker>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Customer Type</mat-label>
              <mat-select formControlName="customerType">
                <mat-option value="">N/A</mat-option>
                <mat-option value="0">Person</mat-option>
                <mat-option value="1">Corporation</mat-option>
              </mat-select>
            </mat-form-field>

          </mat-card-content>

          <mat-card-actions style="padding: 16px;">
            <button mat-raised-button color="primary" type="submit" [disabled]="!customerForm.valid">Save</button>
            <button mat-stroked-button type="button" routerLink="/">Cancel</button>
          </mat-card-actions>
        </form>
      </mat-card>
    </div>
  `,
  styles: [`
    .full-width {
      width: 100%;
    }
    mat-card-actions button {
      margin-right: 8px;
    }
  `]
})
export class CustomerFormComponent implements OnInit {
  customerForm: FormGroup;
  isEditMode = false;
  customerId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.customerForm = this.fb.group({
      customerName: ['', Validators.required],
      email: [''],
      location: [''],
      notes: [''],
      contractDate: [null],
      customerType: ['']
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.customerId = Number(id);
      // Simulate fetch and patch
      this.customerForm.patchValue({
        customerName: 'Mock Data',
        email: 'mock@test.com',
        location: 'Mock Loc',
        notes: 'Some notes',
        contractDate: new Date(),
        customerType: '0'
      });
    }
  }

  onSubmit() {
    if (this.customerForm.valid) {
      console.log('Saved:', this.customerForm.value);
      this.router.navigate(['/']);
    }
  }
}
