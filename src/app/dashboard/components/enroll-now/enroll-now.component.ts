import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-enroll-now',
  templateUrl: './enroll-now.component.html',
  styleUrls: ['./enroll-now.component.scss'],
})
export class EnrollNowComponent {
  constructor(
    private matDialogRef: MatDialogRef<EnrollNowComponent>,
    private router: Router,
  ) {}

  public enrollNow() {
    this.matDialogRef.close();
    this.router.navigate(['/locations']);
  }

  public notNow() {
    this.matDialogRef.close();
  }
}
