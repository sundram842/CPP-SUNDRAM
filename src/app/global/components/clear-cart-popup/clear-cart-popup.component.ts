import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-clear-cart-popup',
  standalone: true,
  imports: [CommonModule, SharedModule, TranslateModule],
  templateUrl: './clear-cart-popup.component.html',
  styleUrls: ['./clear-cart-popup.component.scss'],
})
export class ClearCartPopupComponent {
  constructor(private dialogRef: MatDialogRef<ClearCartPopupComponent>) {}

  dialogClose(status: boolean): void {
    this.dialogRef.close(status);
  }
}
