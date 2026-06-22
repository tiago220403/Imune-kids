import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CampaignService {
  campaigns = [
    {
      title: 'Campanha Nacional de Poliomielite',
      vaccine: 'Poliomielite (VOP)',
      campaignEndDate: '09/07/2026',
      status: 'Ativa',
      description:
        'Campanha nacional para ampliar a cobertura vacinal contra a poliomielite.',
    },

    {
      title: 'Vacinação contra o Sarampo - Dia D',
      vaccine: 'Tríplice Viral (SCR)',
      campaignEndDate: '24/06/2026',
      status: 'Ativa',
      description:
        'Mobilização especial para reforçar a proteção contra o sarampo.',
    },

    {
      title: 'Campanha de Vacinação contra Influenza',
      vaccine: 'Influenza',
      campaignEndDate: '15/08/2026',
      status: 'Ativa',
      description:
        'Proteção contra os principais vírus da gripe em circulação.',
    },

    {
      title: 'Mutirão de Atualização Vacinal Infantil',
      vaccine: 'Multivacinação',
      campaignEndDate: '30/09/2026',
      status: 'Ativa',
      description:
        'Ação destinada à atualização da caderneta de vacinação das crianças.',
    },

    {
      title: 'Campanha de Vacinação contra Febre Amarela',
      vaccine: 'Febre Amarela',
      campaignEndDate: '18/10/2026',
      status: 'Ativa',
      description:
        'Reforço da imunização contra a febre amarela em áreas de recomendação.',
    },

    {
      title: 'Campanha de Vacinação contra Hepatite B',
      vaccine: 'Hepatite B',
      campaignEndDate: '12/11/2026',
      status: 'Ativa',
      description:
        'Ampliação da cobertura vacinal contra a hepatite B para crianças e adolescentes.',
    },
  ];

  getCampaigns() {
    return this.campaigns;
  }
}
