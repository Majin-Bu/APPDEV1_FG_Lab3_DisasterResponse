import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
 
@Component({
  selector: 'evacuation-center',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './evacuation-center.component.html',
  styleUrls: ['./evacuation-center.component.css']
})
export class EvacuationCenter {

  centerName = signal('');
  barangay = signal('');
  capacity = signal<number | null>(null);
  currentPopulation = signal<number | null>(null);
  status = signal('');

  centers: any[] = [];

  constructor(private firestore: Firestore) {
    const EvacuationCenter = collection(this.firestore, 'evacuation_centers');

    collectionData(EvacuationCenter, { idField: 'id' }).subscribe(data => {
      this.centers = data;
    });
  }

  addCenter() {
    const centerName = this.centerName();
    const barangay = this.barangay();
    const capacity = this.capacity();
    const currentPopulation = this.currentPopulation();
    const status = this.status();

    if (centerName && barangay && capacity !== null) {
      const EvacuationCenter = collection(this.firestore, 'evacuation_centers');
      addDoc(EvacuationCenter, { centerName, barangay, capacity, currentPopulation, status });

      this.centerName.set('');
      this.barangay.set('');
      this.capacity.set(null);
      this.currentPopulation.set(null);
      this.status.set('');
    }
  }

  deleteCenter(id: string) {
    deleteDoc(doc(this.firestore, `evacuation_centers/${id}`));
  }

  updateCenter(id: string, c: any) {
    updateDoc(doc(this.firestore, `evacuation_centers/${id}`), {
      centerName: c.centerName,
      barangay: c.barangay,
      capacity: c.capacity,
      currentPopulation: c.currentPopulation,
      status: c.status
    });
  }
}
