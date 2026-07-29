import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

interface Customer {
  customerId: number;
  customerName: string;
  email: string;
  location: string;
  notes: string;
  contractDate: Date;
  customerTypeDisplayName: string;
}

@Component({
  selector: 'app-customer-details',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatCardModule],
  template: `
    <div class="container" style="padding: 20px; max-width: 800px; margin: 0 auto;">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Customer details</mat-card-title>
        </mat-card-header>
        
        <mat-card-content style="margin-top: 20px;">
          <div class="detail-row">
            <strong>Customer Name:</strong>
            <span>{{ customer?.customerName }}</span>
          </div>

          <div class="detail-row">
            <strong>Email:</strong>
            <span>{{ customer?.email }}</span>
          </div>

          <div class="detail-row">
            <strong>Location:</strong>
            <span>{{ customer?.location }}</span>
          </div>

          <div class="detail-row">
            <strong>Notes:</strong>
            <span>{{ customer?.notes }}</span>
          </div>

          <div class="detail-row">
            <strong>Contract Date:</strong>
            <span>{{ customer?.contractDate | date:'dd-MMM-yyyy' }}</span>
          </div>

          <div class="detail-row">
            <strong>Customer Type:</strong>
            <span>{{ customer?.customerTypeDisplayName }}</span>
          </div>
        </mat-card-content>

        <mat-card-actions style="padding: 16px;">
          <button mat-raised-button color="primary" [routerLink]="['/edit', customer?.customerId]">Edit</button>
          <button mat-raised-button color="warn" [routerLink]="['/delete', customer?.customerId]">Delete</button>
          <button mat-stroked-button routerLink="/">Back</button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .detail-row {
      display: flex;
      margin-bottom: 16px;
      font-size: 16px;
    }
    .detail-row strong {
      width: 200px;
      color: #555;
    }
    mat-card-actions button {
      margin-right: 8px;
    }
  `]
})
export class CustomerDetailsComponent implements OnInit {
  customer: Customer | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    // Scaffolded fetch logic
    this.customer = {
      customerId: Number(id),
      customerName: 'Mock Data',
      email: 'mock@test.com',
      location: 'Mock Loc',
      notes: 'Some notes',
      contractDate: new Date(),
      customerTypeDisplayName: 'Person'
    };
  }
}
