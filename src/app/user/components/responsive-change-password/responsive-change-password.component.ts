import { Component } from '@angular/core';
import { PasswordDialogComponent } from '../password-dialog/password-dialog.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-responsive-change-password',
  standalone: true,
  imports: [CommonModule, SharedModule, TranslateModule],
  templateUrl: './responsive-change-password.component.html',
  styleUrls: ['./responsive-change-password.component.scss'],
})
export class ResponsiveChangePasswordComponent {
  constructor(
    private readonly dialog: MatDialog,
    private matDialogRef: MatDialogRef<ResponsiveChangePasswordComponent>,
  ) {}

  public changePassword() {
    this.dialog.open(PasswordDialogComponent, {
      width: '500px',
      panelClass: ['custommodal', 'changePasswordPopup'],
      disableClose: true,
    });
    this.matDialogRef.close();
  }
}
