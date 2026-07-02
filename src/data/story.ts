import type { StoryBlock } from '@/types'

export const storyBlocks: StoryBlock[] = [
  {
    id: 'origen',
    heading: 'El suelo que te define',
    body: 'San Rafael no es solo una coordenada. Es un terroir de suelo volcánico y aluvional, moldeado por el Río Atuel y los vientos andinos. Cuando plantamos las primeras vides, no elegimos el lugar por el paisaje: lo elegimos porque la tierra nos habló primero.\n\nA 700 metros sobre el nivel del mar, en un anfiteatro natural protegido por la Cordillera, el sol quema de día y la noche refresca. Esa tensión diaria es la que da acidez y color a cada racimo de Malbec que cosechamos a mano.',
    imagePath: '/assets/story/terroir-detalle.webp',
    imageAlt: 'Suelo volcánico de las viñas Tierral en San Rafael, Mendoza',
    imagePosition: 'right',
    accentColor: 'result',
  },
  {
    id: 'bodega',
    heading: 'La bodega como laboratorio',
    body: 'Trabajamos con gravedad. Literalmente: nuestros procesos de vinificación evitan en lo posible el uso de bombas. La uva cae desde los camiones al lagar por su propio peso, y el mosto viaja tanque a tanque por desnivel.\n\nEsta obsesión por el no-intervencionismo no es romanticismo. Es convicción técnica: cuando el suelo es excepcional, el trabajo del enólogo es quitarse del medio.',
    imagePath: '/assets/story/bodega-barricas.webp',
    imageAlt: 'Interior de la bodega Tierral — barricas de roble en sala oscura',
    imagePosition: 'left',
    accentColor: 'process',
  },
  {
    id: 'cosecha',
    heading: 'Cada cosecha, una decisión',
    body: 'No hay fórmulas. Cada enero miramos el cielo, medimos los azúcares, caminamos las viñas descalzos para sentir si la tierra está lista. La fecha de vendimia la decide el viñedo, no el calendario.\n\nTierral hace entre 6.000 y 12.000 cajas por año según lo que el terroir tiene para dar. Los años difíciles se etiquetan, pero no se disimulan. El vino te cuenta la verdad del año.',
    imagePath: '/assets/story/vinedo-amanecer.webp',
    imageAlt: 'Filas de viñedos Tierral al amanecer con los Andes al fondo',
    imagePosition: 'right',
    accentColor: 'transform',
  },
]
