import { Component } from '@angular/core';
import { MemberContext } from '../../models/appointment-constant';

@Component({
  selector: 'app-member-dashlet',
  templateUrl: './member-dashlet.component.html',
  styleUrls: ['./member-dashlet.component.scss'],
})
export class MemberDashletComponent {
  public memberContext: MemberContext = MemberContext.MEMBERS;
}
