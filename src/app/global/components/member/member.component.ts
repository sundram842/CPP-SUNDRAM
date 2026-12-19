import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';
import { MaterialModule } from 'src/app/shared/material/material.module';

@Component({
  selector: 'app-member',
  standalone: true,
  imports: [CommonModule, SharedModule, MaterialModule],
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.scss'],
})
export class MembersComponent {
  @Input({ required: true }) displayedColumns!: string[];
}
