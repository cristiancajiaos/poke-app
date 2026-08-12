import { Component, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { PaginationService } from './pagination-service';

@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.html',
  styleUrl: './pagination.css',
})
export class Pagination {

  private paginationService = inject(PaginationService);
  
  previousPage = output<boolean>();
  nextPage = output<boolean>();

  goToPreviousPage(): void {
    this.previousPage.emit(true);
  }

  goToNextPage(): void {
    this.nextPage.emit(true);
  }

}
