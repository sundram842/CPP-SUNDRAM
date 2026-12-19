import { Component } from '@angular/core';
import {
  StudentSelectionService,
  GetSlotDetailResponse,
} from '../../data-providers/student-selection.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SlotDetails } from '../../models/slot-details';
import { BatchService } from 'src/app/batch/data-providers/batch.service';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import { Subscription } from 'rxjs';
import { TrialConfirmation } from '../../models/trial-confirmation';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';
@Component({
  selector: 'app-trial-joined',
  templateUrl: './trial-joined.component.html',
  styleUrls: ['./trial-joined.component.scss'],
})
export class TrialJoinedComponent {
  public slotId!: number;

  public slotDetails?: SlotDetails;

  public showError?: boolean;

  public slotsLoader?: boolean;

  public errorMessage?: string;

  public batch?: TrialConfirmation;

  public slotDetailLoading: boolean = true;

  private slotDetailSub!: Subscription;

  constructor(
    private readonly slotService: StudentSelectionService,
    private route: ActivatedRoute,
    private readonly batchService: BatchService,
    private readonly sessionService: SessionService,
    private readonly router: Router,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
    private commonService: CommonService,
  ) {}

  ngOnInit(): void {
    const batchId = this.sessionService.getBatchId();
    if (batchId) {
      this.getSlotId();
    } else {
      const location = this.sessionService.getLocation();
      if (location) {
        this.router.navigate([`/classes/${location}`]);
      } else {
        this.router.navigate(['/locations']);
      }
    }
    this.setPageTitle();
  }

  public getSlotId() {
    this.route.params.subscribe((params) => {
      this.slotId = params.id;
      if (this.slotId) {
        this.getSlotDetail(this.slotId);
      }
    });
  }

  public getSlotDetail(slotId: number) {
    this.slotDetailLoading = true;
    this.slotDetailSub = this.slotService.getSlotDetail(slotId).subscribe({
      next: (response: GetSlotDetailResponse) => {
        if (response?.success && response?.user) {
          this.showError = false;
          this.batch = response.user;
        } else {
          this.showError = true;
          this.snackBar.open(
            this.translate.instant('GLOBAL.ERROR'),
            this.translate.instant('OK'),
            { duration: 5000 },
          );
          this.errorMessage = response.message;
        }
        this.slotDetailLoading = false;
      },
      error(err) {
        console.log(err);
      },
    });
  }

  public navigateToDashboard() {
    this.router.navigate(['dashboard']);
    this.sessionService.removestudentSelectionId();
    this.sessionService.removeBookTrail();
  }

  public setPageTitle(): void {
    const title = this.translate.instant('');
    this.commonService.updateHeader({ title: title });
  }

  public ngOnDestroy() {
    if (this.slotDetailSub) {
      this.slotDetailSub.unsubscribe();
    }
  }
}
