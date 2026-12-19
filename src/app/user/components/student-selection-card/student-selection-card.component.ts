import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { UserEligibility } from '../../models/eligible-user';
import { MatDialog } from '@angular/material/dialog';
import { EnrollAdressComponent } from '../enroll-address/enroll-address.component';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import { Reason } from '../../models/change-password-constants';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-student-selection-card',
  templateUrl: './student-selection-card.component.html',
  styleUrls: ['./student-selection-card.component.scss'],
})
export class StudentSelectionCardComponent {
  @Input({ required: true }) studentData!: UserEligibility;

  @Output() isSelectCard = new EventEmitter<UserEligibility>();

  @Output() studentId = new EventEmitter<string>();

  public selectedCardIndex?: number;

  @Input({ required: false }) selectedId?: string;

  @Output() refreshStudentCards = new EventEmitter<boolean>();

  isStudentSelected: boolean = false;

  public Reason = Reason;

  constructor(
    private el: ElementRef,
    private dialog: MatDialog,
    private sessionService: SessionService,
    private router: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.isStudentSelected = false;
    const id = this.sessionService.getStudentSelectionId();
    if (id) {
      this.selectedId = id;
      this.studentId.emit(id);
    }
    this.selectStudent();
  }

  private selectStudent() {
    this.router.queryParamMap.subscribe((pram) => {
      const studentId = pram.get('studentId');
      if (studentId !== null) {
        this.studentId.emit(studentId);
        this.sessionService.setStudentSelectionId(studentId);
      }
    });
  }

  public studentDataReasonsLength(): boolean {
    if (this.studentData.reasons?.length !== undefined) {
      if (this.studentData.reasons?.length > 1) {
        return true;
      }
      return false;
    }
    return false;
  }

  public selectCard(user: UserEligibility | undefined): void {
    if (user?.id && user?.eligible) {
      this.studentId.emit(user?.id);
      this.sessionService.setStudentSelectionId(user?.id);
    }
    this.isSelectCard.emit(user);
  }

  public isSelected(
    cardIndex: string | undefined,
    eligble: boolean | undefined,
  ): boolean {
    if (!eligble) {
      return false;
    }
    return cardIndex === this.selectedId;
  }

  public closeMenu(menu: any): void {
    menu.closeMenu(); // This closes the mat-menu
  }

  public onboardingInformationCheck() {
    return this.studentData.reasons?.includes('missing_onboarding');
  }

  public OnboardingDetails(id: string) {
    this.dialog
      .open(EnrollAdressComponent, {
        width: '700px',
        panelClass: ['custommodal', 'customSurveyAddressPopup'],
        data: {
          memberId: id,
        },
        disableClose: true,
        autoFocus: false,
      })
      .afterClosed()
      .subscribe((data) => {
        if (data && id) {
          this.refreshStudentCards.emit(data);
          this.sessionService.setStudentSelectionId(id);
          this.selectedId = id;
          this.studentId.emit(id);
        }
      });
  }
}
