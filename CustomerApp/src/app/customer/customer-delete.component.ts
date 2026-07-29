import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-customer-delete',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatCardModule],
  template: `
    <div class="container" style="padding: 20px; max-width: 600px; margin: 0 auto;">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Delete customer</mat-card-title>
        </mat-card-header>
        
        <mat-card-content style="margin-top: 20px;">
          <h3>Are you sure you want to delete this?</h3>
          <p>Customer ID: {{ customerId }}</p>
        </mat-card-content>

        <mat-card-actions style="padding: 16px;">
          <button mat-raised-button color="warn" (click)="onDelete()">Delete</button>
          <button mat-stroked-button routerLink="/">Back to List</button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    mat-card-actions button {
      margin-right: 8px;
    }
  `]
})
export class CustomerDeleteComponent implements OnInit {
  customerId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.customerId = Number(this.route.snapshot.paramMap.get('id'));
  }

  onDelete() {
    console.log('Deleted customer', this.customerId);
    this.router.navigate(['/']);
  }
}
