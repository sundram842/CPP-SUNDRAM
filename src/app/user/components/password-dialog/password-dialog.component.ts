import { Component, ViewChild } from '@angular/core';
import { PasswordFormContext } from '../../models/change-password-constants';
import { MatDialogRef } from '@angular/material/dialog';
import { ChangePasswordComponent } from '../change-password/change-password.component';

@Component({
  selector: 'app-password-dialog',
  templateUrl: './password-dialog.component.html',
  styleUrls: ['./password-dialog.component.scss'],
})
export class PasswordDialogComponent {
  public pageContext = PasswordFormContext;

  @ViewChild(ChangePasswordComponent)
  changePasswordComponent!: ChangePasswordComponent;

  constructor(private dialogRef: MatDialogRef<PasswordDialogComponent>) {}

  ngAfterViewInit(): void {
    this.changePasswordComponent.closeDialog.subscribe(() => {
      this.dialogRef.close();
    });
  }
}
