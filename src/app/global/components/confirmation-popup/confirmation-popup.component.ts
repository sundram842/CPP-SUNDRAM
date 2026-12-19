import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-confirmation-popup',
  standalone: true,
  imports: [CommonModule, SharedModule, TranslateModule],
  templateUrl: './confirmation-popup.component.html',
  styleUrls: ['./confirmation-popup.component.scss'],
})
export class ConfirmationPopupComponent {
  constructor(private dialogRef: MatDialogRef<ConfirmationPopupComponent>) {}

  dialogClose(status: boolean): void {
    this.dialogRef.close(status);
  }
}
