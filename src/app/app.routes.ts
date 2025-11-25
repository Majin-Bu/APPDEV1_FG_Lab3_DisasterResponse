import { Routes } from '@angular/router';
import { IncidentReport } from './incident-report/incident-report.component';
import { ReliefDistribution } from './relief-distribution/relief-distribution.component';
import { EvacuationCenter } from './evacuation-center/evacuation-center.component';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'incident-report', pathMatch: 'full' },
  { path: 'incident-report', component: IncidentReport },
  { path: 'relief-distribution', component: ReliefDistribution },
  { path: 'evacuation-center', component: EvacuationCenter },
];

