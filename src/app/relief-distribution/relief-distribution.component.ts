import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
 
@Component({
  selector: 'relief-distribution',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './relief-distribution.component.html',
  styleUrls: ['./relief-distribution.component.css']
})
export class ReliefDistribution {

  date = signal('');
  barangay = signal('');
  numberOfFamilies = signal<number | null>(null);
  reliefItems = signal('');
  distributedBy = signal('');

  distributions: any[] = [];

  constructor(private firestore: Firestore) {
    const ReliefDistribution = collection(this.firestore, 'relief_distribution');

    collectionData(ReliefDistribution, { idField: 'id' }).subscribe(data => {
      this.distributions = data;
    });
  }

  addDistribution() {
    const date = this.date();
    const barangay = this.barangay();
    const numberOfFamilies = this.numberOfFamilies();
    const reliefItems = this.reliefItems();
    const distributedBy = this.distributedBy();

    if (date && barangay && numberOfFamilies && reliefItems) {
      const ReliefDistribution = collection(this.firestore, 'relief_distribution');
      addDoc(ReliefDistribution, { date, barangay, numberOfFamilies, reliefItems, distributedBy });

      this.date.set('');
      this.barangay.set('');
      this.numberOfFamilies.set(null);
      this.reliefItems.set('');
      this.distributedBy.set('');
    }
  }

  deleteDistribution(id: string) {
    deleteDoc(doc(this.firestore, `relief_distribution/${id}`));
  }

  updateDistribution(id: string, r: any) {
    updateDoc(doc(this.firestore, `relief_distribution/${id}`), {
      date: r.date,
      barangay: r.barangay,
      numberOfFamilies: r.numberOfFamilies,
      reliefItems: r.reliefItems,
      distributedBy: r.distributedBy
    });
  }
}
