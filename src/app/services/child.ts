import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ChildService {
  children = [
    {
      name: 'Ana',
      initial: 'A',
      age: '14 meses',
      progress: 75,
      vaccineStatus: 'atrasadas',
      vaccineCount: 2,
      pendingVaccines: ['Poliomielite', 'Tríplice Viral'],
      avatarColor: '#FDA769',
    },

    {
      name: 'Tiago',
      initial: 'T',
      age: '5 anos',
      progress: 84,
      vaccineStatus: 'pendentes',
      vaccineCount: 4,
      pendingVaccines: ['BCG', 'Febre Amarela', 'Hepatite B', 'Pentavalente'],
      avatarColor: '#ABC270',
    },

    {
      name: 'Pedro',
      initial: 'P',
      age: '10 anos',
      progress: 100,
      vaccineStatus: 'em-dia',
      vaccineCount: 0,
      pendingVaccines: [],
      avatarColor: '#FEC868',
    },
  ];

  getChildren() {
    return this.children;
  }

  addChild(child: any) {
    this.children.push(child);
  }

  removeChild(name: string) {
    const index = this.children.findIndex((child) => child.name === name);

    if (index !== -1) {
      this.children.splice(index, 1);
    }
  }
}
