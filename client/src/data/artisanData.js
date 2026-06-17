export const artisanHighlights = [
  {
    id: 1,
    name: 'Plombiers & chauffagistes',
    emoji: '🚰',
    description: 'Interventions rapides pour fuites, installations et maintenance.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop&crop=center'
  },
  {
    id: 2,
    name: 'Électriciens qualifiés',
    emoji: '💡',
    description: 'Sécurité, mises aux normes et dépannage électrique.',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=300&fit=crop&crop=center'
  },
  {
    id: 3,
    name: 'Menuisiers & ébénistes',
    emoji: '🪵',
    description: 'Mobilier sur mesure, portes, fenêtres et agencements.',
    image: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400&h=300&fit=crop&crop=center'
  }
]

export const featuredArtisans = [
  {
    id: 1,
    name: 'Mohammed Alami',
    role: 'Plombier',
    experience: '15 ans',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face'
  },
  {
    id: 2,
    name: 'Fatima Bennani',
    role: 'Électricienne',
    experience: '18 ans',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face'
  },
  {
    id: 3,
    name: 'Layla Moussaoui',
    role: 'Peintre',
    experience: '11 ans',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face'
  }
]

export const artisanCategories = [
  {
    id: 1,
    name: 'Plombiers',
    emoji: '🚰',
    description: 'Installation, réparation et maintenance de systèmes de plomberie et chauffage',
    services: ['Installation sanitaire', 'Réparation de fuites', 'Chauffage', 'Dépannage d\'urgence'],
    artisans: [
      { id: 1, name: 'Mohammed Alami', experience: '15 ans', rating: 4.8, projects: 45 },
      { id: 2, name: 'Tarik Bennani', experience: '12 ans', rating: 4.7, projects: 38 }
    ]
  },
  {
    id: 2,
    name: 'Électriciens',
    emoji: '💡',
    description: 'Installation électrique, dépannage et mise en conformité de vos installations',
    services: ['Installation électrique', 'Dépannage', 'Mise aux normes', 'Tableaux électriques'],
    artisans: [
      { id: 3, name: 'Fatima Bennani', experience: '18 ans', rating: 4.9, projects: 62 },
      { id: 4, name: 'Hamid Toukouma', experience: '10 ans', rating: 4.6, projects: 41 }
    ]
  },
  {
    id: 3,
    name: 'Menuisiers',
    emoji: '🪵',
    description: 'Fabrication et installation de mobilier sur mesure, portes et agencements',
    services: ['Mobilier sur mesure', 'Portes et fenêtres', 'Agencement', 'Rénovation'],
    artisans: [
      { id: 5, name: 'Ahmed Bennani', experience: '20 ans', rating: 4.7, projects: 38 },
      { id: 6, name: 'Ibrahim Smaïl', experience: '14 ans', rating: 4.5, projects: 52 }
    ]
  },
  {
    id: 4,
    name: 'Peintres',
    emoji: '🎨',
    description: 'Peinture intérieure et extérieure, décoration et finitions de qualité',
    services: ['Peinture intérieure', 'Peinture extérieure', 'Décoration', 'Effets spéciaux'],
    artisans: [
      { id: 7, name: 'Layla Moussaoui', experience: '11 ans', rating: 4.6, projects: 52 },
      { id: 8, name: 'Aïcha Harami', experience: '9 ans', rating: 4.4, projects: 35 }
    ]
  },
  {
    id: 5,
    name: 'Serruriers',
    emoji: '🔐',
    description: 'Serrurerie générale, sécurité et dépannage d\'urgence 24/7',
    services: ['Ouverture de portes', 'Installation de serrures', 'Sécurité', 'Dépannage 24h/24'],
    artisans: [
      { id: 9, name: 'Hassan Kettani', experience: '16 ans', rating: 4.9, projects: 41 },
      { id: 10, name: 'Karim Zaïdi', experience: '13 ans', rating: 4.8, projects: 58 }
    ]
  },
  {
    id: 6,
    name: 'Carrelage & Revêtements',
    emoji: '🏗️',
    description: 'Pose de carrelage, revêtements muraux et sols de prestige',
    services: ['Pose de carrelage', 'Revêtements muraux', 'Sols', 'Mosaïque'],
    artisans: [
      { id: 11, name: 'Tariq Azizi', experience: '17 ans', rating: 4.7, projects: 48 },
      { id: 12, name: 'Rachid Baraka', experience: '11 ans', rating: 4.6, projects: 39 }
    ]
  }
]

export const allCategories = artisanCategories.reduce((map, category) => {
  map[category.id] = category
  return map
}, {})

export const artisans = [
  { id: 1, name: 'Mohammed Alami', profession: 'Plombier', rating: 4.8, projects: 45, image: '🚰' },
  { id: 2, name: 'Fatima Bennani', profession: 'Électricienne', rating: 4.9, projects: 62, image: '💡' },
  { id: 3, name: 'Ahmed Bennani', profession: 'Menuisier', rating: 4.7, projects: 38, image: '🪵' },
  { id: 4, name: 'Layla Moussaoui', profession: 'Peintre', rating: 4.6, projects: 52, image: '🎨' },
  { id: 5, name: 'Hassan Kettani', profession: 'Serrurier', rating: 4.9, projects: 41, image: '🔐' }
]

const allArtisanProfiles = [
  {
    id: 1,
    name: 'Mohammed Alami',
    profession: 'Plombier',
    rating: 4.8,
    projects: 45,
    image: '🚰',
    description: 'Plombier expérimenté spécialisé dans les installations sanitaires et les systèmes de chauffage. Intervention d\'urgence disponible au-delà des heures normales.',
    skills: ['Installation', 'Réparation', 'Maintenance', 'Dépannage d\'urgence'],
    price: '45€/heure',
    zone: 'Casablanca et banlieue',
    reviews: [
      { author: 'Amina Zahra', rating: 5, comment: 'Très professionnel et rapide!' },
      { author: 'Brahim Hassan', rating: 4.5, comment: 'Bon travail, recommandé' }
    ]
  },
  {
    id: 2,
    name: 'Fatima Bennani',
    profession: 'Électricienne',
    rating: 4.9,
    projects: 62,
    image: '💡',
    description: 'Électricienne diplômée avec certification. Spécialisée dans les installations domestiques et tertaires. Mise aux normes garantie.',
    skills: ['Installation électrique', 'Dépannage', 'Mise aux normes', 'Tableaux électriques'],
    price: '50€/heure',
    zone: 'Région Casablanca-Settat',
    reviews: [
      { author: 'Yasmine L.', rating: 5, comment: 'Service impeccable et très pro.' },
      { author: 'Karim F.', rating: 4.8, comment: 'Très bon travail et ponctuel.' }
    ]
  }
]

export const getCategoryById = (id) => allCategories[id]
export const getArtisanById = (id) => allArtisanProfiles.find((artisan) => artisan.id === Number(id))
