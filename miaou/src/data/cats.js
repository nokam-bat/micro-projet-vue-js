/*
 * Fichier : 
 * Rôle    : 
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
    nom: 'Praline',
    categorieAge: 'adulte',
    compatibilites: ['enfants', 'chiens', 'chats'],
    handicap: null,
    specialNeeds: null,
    description: ""
  },
  {
    id: 4,
    nom: 'Pixel',
    categorieAge: 'chaton',
    compatibilites: ['chats'],
    handicap: 'Sourd',
    specialNeeds: null,
    description: ""
  },
  {
    id: 5,
    nom: 'Suzie',
    categorieAge: 'adulte',
    compatibilites: ['enfants'],
    handicap: null,
    specialNeeds: null,
    description: ""
  },
  {
    id: 6,
    nom: 'Pistache',
    categorieAge: 'chaton',
    compatibilites: ['enfants', 'chiens'],
    handicap: 'Se déplace sur trois pattes',
    specialNeeds: null,
    description: ""
  },
  {
    id: 7,
    nom: 'Oslo',
    categorieAge: 'adulte',
    compatibilites: ['chiens', 'chats'],
    handicap: null,
    specialNeeds: null,
    description: ""
  },
  {
    id: 8,
    nom: 'Plume',
    categorieAge: 'chaton',
    compatibilites: [],
    handicap: null,
    specialNeeds: null,
    description: ""
  },
  {
    id: 9,
    nom: 'Margot',
    categorieAge: 'adulte',
    compatibilites: ['chiens'],
    handicap: 'Malentendante',
    specialNeeds: null,
    description: ""
  },
  {
    id: 10,
    nom: 'Biscotte',
    categorieAge: 'chaton',
    compatibilites: ['enfants', 'chats'],
    handicap: null,
    specialNeeds: null,
    description: ""
  },
  {
    id: 11,
    nom: 'Gaston',
    categorieAge: 'adulte',
    compatibilites: [],
    handicap: 'Mobilité réduite des pattes arrière',
    specialNeeds: null,
    description: ""
  },
  {
    id: 12,
    nom: 'Olive',
    categorieAge: 'chaton',
    compatibilites: ['enfants', 'chiens', 'chats'],
    handicap: 'Aveugle',
    specialNeeds: null,
    description: ""
  }
]