import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
 
@Component({
  selector: 'incident-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './incident-report.component.html',
  styleUrls: ['./incident-report.component.css']
})
export class IncidentReport {
  
  date = signal('');
  location = signal('');
  incidentType = signal('');
  damageLevel = signal('');
  remarks = signal('');

  incidents: any[] = [];

  constructor(private firestore: Firestore) {
    const IncidentReport = collection(this.firestore, 'disaster_incidents');

    collectionData(IncidentReport, { idField: 'id' }).subscribe(data => {
      this.incidents = data;
    });
  }

  addIncident() {
    const date = this.date();
    const location = this.location();
    const incidentType = this.incidentType();
    const damageLevel = this.damageLevel();
    const remarks = this.remarks();

    if (date && location && incidentType && damageLevel) {
      const IncidentReport = collection(this.firestore, 'disaster_incidents');
      addDoc(IncidentReport, { date, location, incidentType, damageLevel, remarks });

      this.date.set('');
      this.location.set('');
      this.incidentType.set('');
      this.damageLevel.set('');
      this.remarks.set('');
    }
  }

  deleteIncident(id: string) {
    deleteDoc(doc(this.firestore, `disaster_incidents/${id}`));
  }

  updateIncident(id: string, i: any) {
    updateDoc(doc(this.firestore, `disaster_incidents/${id}`), {
      date: i.date,
      location: i.location,
      incidentType: i.incidentType,
      damageLevel: i.damageLevel,
      remarks: i.remarks
    });
  }
}
