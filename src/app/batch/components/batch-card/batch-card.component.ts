import { Component, Input } from '@angular/core';

import { Batch } from '../../models/batch';
import { CompareOperator } from '../../models/batch-constants';
import { batchDeatils } from 'src/mock-api/batch-details';

@Component({
  selector: 'app-batch-card',
  templateUrl: './batch-card.component.html',
  styleUrls: ['./batch-card.component.scss'],
})
export class BatchCardComponent {
  public batches?: Batch[];

  public compareOperator = CompareOperator;

  public showError?: boolean;

  public errorMessage?: string;

  public batchDetails = batchDeatils.data.eligibilityCriteria;

  public batchesLoading?: boolean = false;

  @Input({ required: true }) batchList?: Batch[];

  ngOnInit() {
    this.batches = this.batchList;
  }
}
