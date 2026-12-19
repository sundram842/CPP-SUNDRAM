import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentSelectionComponent } from './components/student-selection/student-selection.component';
import { UserProfileComponent } from './components/user-profile/user-profile.component';
import { HeaderLink } from '../global/models/global-constants';
import { SlotSelectionComponent } from './components/slot-selection/slot-selection.component';
import { TrialJoinedComponent } from './components/trial-joined/trial-joined.component';

const routes: Routes = [
  // { path: 'users', component: UsersComponent },
  {
    path: 'profile',
    data: { headerLink: HeaderLink.profile },

    component: UserProfileComponent,
  },
  {
    path: 'student-selection',
    component: StudentSelectionComponent,
    data: { headerLink: HeaderLink.studentSelection },
  },
  { path: 'slot-selection', component: SlotSelectionComponent },
  {
    path: 'trial-details/:id',
    component: TrialJoinedComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UserRoutingModule {}
