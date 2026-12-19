import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { LookupData } from '../../models/global-constants';

@Injectable({
  providedIn: 'root',
})
export class CommonService {
  subject = new Subject<any>();

  private membersDataSubject = new Subject<LookupData[]>();

  private surveyMemberUpdates = new Subject<void>();

  private dialogClose = new Subject<boolean>();

  public updateSurveyMembers() {
    this.surveyMemberUpdates.next();
  }

  public getSurveyMemberUpdates(): Observable<void> {
    return this.surveyMemberUpdates.asObservable();
  }

  public updateHeader(message: any) {
    this.subject.next(message);
  }

  public getHeader(): Observable<any> {
    return this.subject.asObservable();
  }

  public updateMembersData(data: LookupData[]) {
    this.membersDataSubject.next(data);
  }

  public getMembersData(): Observable<LookupData[]> {
    return this.membersDataSubject.asObservable();
  }

  public setDialogClose(data: boolean) {
    this.dialogClose.next(data);
  }

  public getDialogClose(): Observable<boolean> {
    return this.dialogClose.asObservable();
  }
}
