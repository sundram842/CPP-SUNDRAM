import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BatchViewComponent } from './components/batch-view/batch-view.component';
import { BatchComponent } from './components/batch/batch.component';
import { HeaderLink } from '../global/models/global-constants';

const routes: Routes = [
  { path: '', component: BatchComponent },
  { path: ':location', component: BatchComponent },
  {
    path: 'view/:batchId',
    component: BatchViewComponent,
    data: { headerLink: HeaderLink.view },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BatchRoutingModule {}
