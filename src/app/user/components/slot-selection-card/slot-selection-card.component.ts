import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Slot } from '../../models/batch-class';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import { StudentSelectionService } from '../../data-providers/student-selection.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-slot-selection-card',
  templateUrl: './slot-selection-card.component.html',
  styleUrls: ['./slot-selection-card.component.scss'],
})
export class SlotSelectionCardComponent {
  @Input() batchSlotsTimeAndDate?: Slot;

  @Input() batchSlotId?: number;

  @Output() selectedId = new EventEmitter<number>();

  constructor(
    private sessionService: SessionService,
    private readonly studentSelectionService: StudentSelectionService,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
  ) {}

  public selectedSlot(id: number) {
    this.batchSlotId = id;
    this.selectedId.emit(id);
  }

  public isSeleted(id: number) {
    return id === this.batchSlotId;
  }
}
