import { Component } from '@angular/core';
import { txns } from '../bank';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-record',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './record.component.html',
  styleUrl: './record.component.css',
})
export class RecordComponent {
  allTransactions: any[] = [];
  displayedTransactions: any[] = [];
  selectedDate: string = '';

  ngOnInit(): void {
    this.getTransactions();
  }

  getTransactions() {
    this.allTransactions = txns;
    this.displayedTransactions = [...this.allTransactions];
  }

  sortByDate() {
    if (!this.selectedDate) return;

    this.displayedTransactions = this.allTransactions.filter(
      (txn) => txn.date === this.selectedDate,
    );
  }

  sortByAmount() {
    this.displayedTransactions.sort((a, b) => a.amount - b.amount);
  }
}
