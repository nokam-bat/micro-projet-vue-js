/*
 * Fichier : /src/data/cats.js
 * Rôle    : Données des chats avec ses tags
 */

export const tagsCompatibilities = [
    { id: 'enfants', label: 'OK enfants'},
    { id: 'chats', label: 'OK autres chats'},
    { id: "chiens", label: 'Ok chiens'}
]

export const cats = [
    {
        id: 1, 
        name: "Snow", 
        categoryAge: "adulte", 
        compatibilities: ['enfants', 'chats'], 
        handicap: 'Malvoyant',
        specialNeeds: "Traitement Hypothioridie",
        description: ""
    },
    {
        id: 2,
        name: "",
        categoryAge: "chaton",
        compatibilities: ['chiens'],
        handicap: null,
        specialNeeds: null,
        description: ""
    },
  {
    id: 3,
    name: 'Praline',
    categoryAge: 'adulte',
    compatibilites: ['enfants', 'chiens', 'chats'],
    handicap: null,
    specialNeeds: null,
    description: ""
  },
  {
    id: 4,
    name: 'Pixel',
    categoryAge: 'chaton',
    compatibilites: ['chats'],
    handicap: 'Sourd',
    specialNeeds: null,
    description: ""
  },
  {
    id: 5,
    name: 'Suzie',
    categoryAge: 'adulte',
    compatibilites: ['enfants'],
    handicap: null,
    specialNeeds: null,
    description: ""
  },
  {
    id: 6,
    name: 'Pistache',
    categoryAge: 'chaton',
    compatibilites: ['enfants', 'chiens'],
    handicap: 'Se déplace sur trois pattes',
    specialNeeds: null,
    description: ""
  },
  {
    id: 7,
    name: 'Oslo',
    categoryAge: 'adulte',
    compatibilites: ['chiens', 'chats'],
    handicap: null,
    specialNeeds: null,
    description: ""
  },
  {
    id: 8,
    name: 'Plume',
    categoryAge: 'chaton',
    compatibilites: [],
    handicap: null,
    specialNeeds: null,
    description: ""
  },
  {
    id: 9,
    name: 'Margot',
    categoryAge: 'adulte',
    compatibilites: ['chiens'],
    handicap: 'Malentendante',
    specialNeeds: null,
    description: ""
  },
  {
    id: 10,
    name: 'Biscotte',
    categoryAge: 'chaton',
    compatibilites: ['enfants', 'chats'],
    handicap: null,
    specialNeeds: null,
    description: ""
  },
  {
    id: 11,
    name: 'Gaston',
    categoryAge: 'adulte',
    compatibilites: [],
    handicap: 'Mobilité réduite des pattes arrière',
    specialNeeds: null,
    description: ""
  },
  {
    id: 12,
    name: 'Olive',
    categoryAge: 'chaton',
    compatibilites: ['enfants', 'chiens', 'chats'],
    handicap: 'Aveugle',
    specialNeeds: null,
    description: ""
  }
]