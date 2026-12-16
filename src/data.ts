import { publicAsset } from './paths'

export const gallery = [
  ['Shows en vivo', 'https://images.pexels.com/photos/19012053/pexels-photo-19012053.jpeg?auto=compress&cs=tinysrgb&w=1600', 'wide'],
  ['Cosplay en escena', 'https://images.pexels.com/photos/40358414/pexels-photo-40358414.jpeg?auto=compress&cs=tinysrgb&w=1200', 'tall'],
  ['Neon arcade', 'https://images.pexels.com/photos/36484265/pexels-photo-36484265.jpeg?auto=compress&cs=tinysrgb&w=1200', 'square'],
  ['Anime expo', 'https://images.pexels.com/photos/29901550/pexels-photo-29901550.jpeg?auto=compress&cs=tinysrgb&w=1200', 'square'],
  ['Retro cabinets', 'https://images.pexels.com/photos/5883539/pexels-photo-5883539.jpeg?auto=compress&cs=tinysrgb&w=1400', 'wide'],
  ['TCG tournament', 'https://images.pexels.com/photos/3768359/pexels-photo-3768359.jpeg?auto=compress&cs=tinysrgb&w=1200', 'tall'],
  ['Cartas y colecciones', 'https://images.pexels.com/photos/7708407/pexels-photo-7708407.jpeg?auto=compress&cs=tinysrgb&w=1200', 'square'],
  ['Cosplay local', 'https://images.pexels.com/photos/30360896/pexels-photo-30360896.jpeg?auto=compress&cs=tinysrgb&w=1200', 'wide'],
  ['Cosplay en expo', 'https://images.pexels.com/photos/29901390/pexels-photo-29901390.jpeg?auto=compress&cs=tinysrgb&w=1200', 'tall'],
  ['Público y personajes', 'https://images.pexels.com/photos/39815581/pexels-photo-39815581.jpeg?auto=compress&cs=tinysrgb&w=1200', 'square'],
  ['Arcade en movimiento', 'https://images.pexels.com/photos/25798276/pexels-photo-25798276.jpeg?auto=compress&cs=tinysrgb&w=1400', 'wide'],
  ['Pantallas de torneo', 'https://images.pexels.com/photos/19012061/pexels-photo-19012061.jpeg?auto=compress&cs=tinysrgb&w=1200', 'square'],
  ['Gaming rigs', 'https://images.pexels.com/photos/19012034/pexels-photo-19012034.jpeg?auto=compress&cs=tinysrgb&w=1200', 'tall'],
  ['Claw machines', 'https://images.pexels.com/photos/30351933/pexels-photo-30351933.jpeg?auto=compress&cs=tinysrgb&w=1200', 'square'],
  ['Pinball lights', 'https://images.pexels.com/photos/17255060/pexels-photo-17255060.jpeg?auto=compress&cs=tinysrgb&w=1200', 'wide'],
  ['Escenario cosplay', 'https://images.pexels.com/photos/29901376/pexels-photo-29901376.jpeg?auto=compress&cs=tinysrgb&w=1200', 'tall'],
  ['Cosplay sci-fi', 'https://images.pexels.com/photos/29901433/pexels-photo-29901433.jpeg?auto=compress&cs=tinysrgb&w=1200', 'square'],
  ['Convención y comunidad', 'https://images.pexels.com/photos/29901209/pexels-photo-29901209.jpeg?auto=compress&cs=tinysrgb&w=1200', 'wide'],
  ['Merchandising', 'https://images.pexels.com/photos/7862673/pexels-photo-7862673.jpeg?auto=compress&cs=tinysrgb&w=1200', 'square'],
  ['Público en evento', 'https://images.pexels.com/photos/19012048/pexels-photo-19012048.jpeg?auto=compress&cs=tinysrgb&w=1200', 'tall'],
] as const

export const videos = [
  { src: publicAsset('videos_hero/13152379_3840_2160_30fps.mp4'), portrait: false },
  { src: publicAsset('videos_hero/14604410_1080_1920_60fps.mp4'), portrait: true },
  { src: publicAsset('videos_hero/14654322_2160_3840_30fps.mp4'), portrait: true },
  { src: publicAsset('videos_hero/14722256_2160_3840_60fps.mp4'), portrait: true },
  { src: publicAsset('videos_hero/17612391_3840_2160_30fps.mp4'), portrait: false },
] as const

export const activities = [
  ['01', 'Mesa de informes', 'Entrá, orientate y encontrá tu próxima obsesión.'],
  ['02', 'Artistas invitados', 'Ilustradores, autores y creadores compartiendo proceso.'],
  ['03', 'Sorteos', 'Premios de colección, drops sorpresa y desafíos relámpago.'],
  ['04', 'Buffet', 'Una pausa con sabores para recargar la partida.'],
  ['05', 'Zona gamer', 'Clásicos arcade, consolas y enfrentamientos sin lag.'],
  ['06', 'Zona TCG', 'Mesas abiertas para cartas, tradeos y torneos.'],
  ['07', 'Concurso cosplay', 'Personajes, performance y una audiencia lista para gritar.'],
  ['08', 'Shows en vivo', 'Música, invitados y energía de escenario.'],
  ['09', 'Karaoke', 'Tu opening favorito merece volumen máximo.'],
  ['10', 'Stands temáticos', 'Encontrá piezas raras, arte y merch para llevar.'],
] as const

export const vendors = [
  ['NOVA CAPSULE', 'Figuras y coleccionables', 'Nendoroids, blind boxes y piezas de edición limitada.', 'https://images.pexels.com/photos/19012048/pexels-photo-19012048.jpeg?auto=compress&cs=tinysrgb&w=1000'],
  ['PANEL SHIFT', 'Manga y cómics', 'Manga nuevo, clásicos de kiosco y cómic independiente.', 'https://images.pexels.com/photos/40358414/pexels-photo-40358414.jpeg?auto=compress&cs=tinysrgb&w=1000'],
  ['CARD//BREAK', 'TCG', 'Pokémon, Yu-Gi-Oh!, Magic y accesorios para cuidar tu deck.', 'https://images.pexels.com/photos/3768359/pexels-photo-3768359.jpeg?auto=compress&cs=tinysrgb&w=1000'],
  ['PIXEL RELIC', 'Videojuegos retro', 'Cartuchos, controles, consolas reacondicionadas y memorabilia.', 'https://images.pexels.com/photos/19012061/pexels-photo-19012061.jpeg?auto=compress&cs=tinysrgb&w=1000'],
  ['SYNTH THREADS', 'Ropa y accesorios', 'Remeras, gorras y pins para vestir tu partida.', 'https://images.pexels.com/photos/29901550/pexels-photo-29901550.jpeg?auto=compress&cs=tinysrgb&w=1000'],
  ['INK DRIVE', 'Arte e ilustración', 'Prints, stickers y commissions de artistas locales.', 'https://images.pexels.com/photos/29901209/pexels-photo-29901209.jpeg?auto=compress&cs=tinysrgb&w=1000'],
] as const
