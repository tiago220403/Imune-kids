import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class VaccineService {
  vaccines = [
    {
      name: 'BCG',
      description: 'Protege contra formas graves da tuberculose',
    },

    {
      name: 'Hepatite B',
      description: 'Protege contra hepatite B',
    },

    {
      name: 'Poliomielite',
      description: 'Protege contra a poliomielite',
    },

    {
      name: 'Tríplice Viral',
      description: 'Protege contra sarampo, caxumba e rubéola',
    },
    {
      name: 'Febre Amarela',
      description: 'Protege contra a febre amarela',
    },

    {
      name: 'Pentavalente',
      description: 'Protege contra cinco doenças infantis',
    },
  ];

  getVaccines() {
    return this.vaccines;
  }
}
