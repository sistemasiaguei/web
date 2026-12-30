// Lista de productos del catálogo.
// Para agregar uno: copiar un bloque { ... }, y cambiar los datos. El id va sin espacios ni tildes y no se repite.
// Categorías y tipos nuevos aparecen solos en el menú. Lo que quede vacío ('') no se muestra.
// colores, largo, materiales, aplicaciones, normas, niveles y foto2 (segunda foto) son opcionales.
// normas va como lista: ['Norma 1', 'Norma 2'].
// paleta es opcional: un color por línea; al tocarlo, la ficha muestra su foto. Sin foto, se pinta el dibujo de ese color. nota: aclaración opcional junto al color.
// espalda (en un color de la paleta): segunda foto de ese mismo color, opcional.
// relacionados: opcional, lista de id que salen primero en "Productos relacionados" al abrir el producto.
// foto: ruta de la imagen, por ejemplo 'fotos/casco-abs.jpg'. Sin foto se usa el dibujo provisional.
const PRODUCTOS = [
  {
    id: 'casco-industrial-hm90015',
    portada: 'fotos/casco-amarillo-recorte.webp',
    categoria: 'Cascos de seguridad',
    tipo: 'Cascos',
    nombre: 'Casco de seguridad industrial',
    descripcion: 'Casco de ABS con suspensión de 6 puntos, ajuste de perilla y barbiquejo.',
    marca: 'Hollysafety',
    colores: 'Verde, gris, rojo, azul, naranja, blanco y amarillo',
    tallas: 'Ajustable de 52 a 63 cm',
    peso: '406 g',
    materiales: ['Casco exterior de ABS'],
    normas: ['ANSI Z89.1-2014 Tipo I, Clases E, G y C', 'CE EN 397:2012', 'EN 50365:2002', 'AS/NZS 1801:1997'],
    aplicaciones: ['Construcción', 'Industria y plantas', 'Mantenimiento', 'Trabajo eléctrico'],
    codigo: 'HM90015',
    paleta: [
      { nombre: 'Amarillo', color: '#f7c600', foto: 'fotos/casco-hm90015-amarillo.jpg' },
      { nombre: 'Blanco', color: '#ffffff', foto: 'fotos/casco-hm90015-blanco.jpg' },
      { nombre: 'Azul', color: '#0f2f9e', foto: 'fotos/casco-hm90015-azul.jpg' },
      { nombre: 'Verde', color: '#0a8450', foto: 'fotos/casco-hm90015-verde.jpg' },
      { nombre: 'Rojo', color: '#d3221f', foto: 'fotos/casco-hm90015-rojo.jpg' },
      { nombre: 'Naranja', color: '#f0581a', foto: 'fotos/casco-hm90015-naranja.jpg' },
      { nombre: 'Gris', color: '#a3a7ad', foto: 'fotos/casco-hm90015-gris.jpg' }
    ],
    foto: 'fotos/casco-hm90015-amarillo.jpg',
    foto2: 'fotos/casco-hm90015-interior.jpg'
  },
  {
    id: 'lente-in-out',
    buscar: 'gafas anteojos lentes proteccion ojos visual espejado interior exterior', // palabras extra para el buscador; no se muestran
    portada: 'fotos/lente-recorte.webp',
    categoria: 'Lentes de seguridad',
    tipo: 'Lentes in/out',
    nombre: 'Lente in/out',
    descripcion: 'Lente de seguridad con acabado espejado suave, para quien entra y sale: reduce el brillo del sol sin oscurecer demasiado bajo techo. Marco negro de medio aro.',
    marca: '',
    aplicaciones: ['Construcción', 'Bodegas y patios de carga', 'Conductores de montacargas', 'Mantenimiento'],
    aviso: 'No sirve para soldar ni para ver al sol directamente.',
    codigo: '2-1-15-039',
    paleta: [
      { nombre: 'Espejado con marco negro', color: 'linear-gradient(90deg,#b5bcc0 50%,#1d1e20 50%)', foto: 'fotos/lente-in-out.jpg' }
    ],
    foto: 'fotos/lente-in-out.jpg'
  },
  {
    id: 'lente-claro',
    buscar: 'gafas anteojos lentes proteccion ojos visual transparente', // palabras extra para el buscador; no se muestran
    categoria: 'Lentes de seguridad',
    tipo: 'Lentes claros',
    nombre: 'Lente claro',
    descripcion: 'Lente de seguridad transparente, para trabajar bajo techo o con poca luz sin cambiar los colores. Marco negro de medio aro.',
    marca: '',
    aplicaciones: ['Talleres e industria', 'Construcción', 'Laboratorios', 'Mantenimiento'],
    aviso: 'No sirve para soldar.',
    codigo: '2-1-15-051',
    paleta: [
      { nombre: 'Transparente con marco negro', color: 'linear-gradient(90deg,#eef2f3 50%,#1d1e20 50%)', foto: 'fotos/lente-claro.jpg' }
    ],
    foto: 'fotos/lente-claro.jpg'
  },
  {
    id: 'lente-oscuro',
    buscar: 'gafas anteojos lentes proteccion ojos visual gris sol ahumado', // palabras extra para el buscador; no se muestran
    categoria: 'Lentes de seguridad',
    tipo: 'Lentes oscuros',
    nombre: 'Lente oscuro',
    descripcion: 'Lente de seguridad oscuro, para trabajar al aire libre: reduce el brillo del sol. Marco negro de medio aro.',
    marca: '',
    aplicaciones: ['Construcción al aire libre', 'Trabajo en carretera', 'Agricultura', 'Topografía'],
    aviso: 'No usar en interiores con poca luz ni de noche. No sirve para soldar ni para ver al sol directamente.',
    codigo: '2-1-15-050',
    paleta: [
      { nombre: 'Gris oscuro con marco negro', color: 'linear-gradient(90deg,#5c5f61 50%,#1d1e20 50%)', foto: 'fotos/lente-oscuro.jpg' }
    ],
    foto: 'fotos/lente-oscuro.jpg'
  },
  {
    id: 'protector-auditivo-em-5007e',
    buscar: 'orejeras tapones oidos orejas ruido sonido copa auditiva audifonos ol-holly hollysafety', // palabras extra para el buscador; no se muestran
    portada: 'fotos/protector-auditivo-recorte.webp',
    categoria: 'Protección auditiva',
    tipo: 'Orejeras para casco',
    nombre: 'Protector auditivo para casco',
    descripcion: 'Orejeras de copa que se montan en el casco de seguridad, para ambientes de alto ruido. Copas ajustables de perfil bajo con almohadillas acolchadas, para uso prolongado.',
    marca: 'OL-Holly',
    ruido: 'NRR 25 dB',
    materiales: ['Copas de ABS', 'Brazos de plástico', 'Espuma interior'],
    aplicaciones: ['Construcción', 'Industria y plantas', 'Talleres', 'Uso de maquinaria ruidosa'],
    normas: ['ANSI S3.19-1974'],
    aviso: 'El casco se vende por separado. Consultanos si calza en el tuyo.',
    codigo: 'EM-5007E',
    paleta: [
      { nombre: 'Verde limón con negro', color: 'linear-gradient(90deg,#b4f500 50%,#17181a 50%)', foto: 'fotos/protector-auditivo-em-5007e.jpg' }
    ],
    foto: 'fotos/protector-auditivo-em-5007e.jpg'
  },
  {
    id: 'guante-tejido-con-nitrilo',
    categoria: 'Guantes de seguridad',
    tipo: 'Recubiertos',
    nombre: 'Guante recubierto de nitrilo',
    descripcion: 'Guante de nylon elástico sin costuras, con dorso transpirable y palma de nitrilo impermeable a aceites, para un buen agarre.',
    marca: 'Reton',
    tallas: '9 y 10',
    largo: '10 pulgadas',
    materiales: ['Nylon negro calibre 13, sin costuras', 'Recubrimiento de nitrilo negro o azul'],
    aplicaciones: ['Industria automovilística', 'Construcción', 'Ensamble', 'Transporte', 'Mantenimiento', 'Manejo de objetos abrasivos'],
    normas: ['EN 388: 4121'],
    niveles: ['Abrasión: 4 de 4', 'Corte: 1 de 5', 'Desgarro: 2 de 4', 'Perforación: 1 de 4'],
    codigo: '',
    paleta: [
      { nombre: 'Negro', color: '#1d1e20', foto: 'fotos/guante-reton-nitrilo-negro.jpg' },
      { nombre: 'Azul', color: '#2450b8', foto: 'fotos/guante-reton-nitrilo-negro.jpg', nota: 'la foto muestra el negro' }
    ],
    foto: 'fotos/guante-reton-nitrilo-negro.jpg'
  },
  {
    id: 'guante-sintetico-de-nitrilo',
    buscar: 'verde turquesa largo manga quimicos limpieza aceite grasa', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Sintéticos',
    nombre: 'Guante sintético de nitrilo',
    descripcion: 'Guante largo de nitrilo que cubre la mano y el antebrazo, con palma texturizada para mejor agarre. El nitrilo resiste aceites y grasas.',
    marca: 'Reton',
    tallas: '8',
    largo: '13 y 18 pulgadas',
    materiales: ['Nitrilo'],
    aplicaciones: ['Limpieza industrial', 'Lavado de piezas y equipos', 'Mantenimiento', 'Manejo de aceites y grasas'],
    normas: ['CE', 'EN 388: 2101X (13 pulgadas)', 'EN 388: 4102X (18 pulgadas)'],
    niveles: ['Abrasión: 2 de 4 (13 pulgadas) y 4 de 4 (18 pulgadas)', 'Corte: 1 de 5', 'Desgarro: 0 de 4', 'Perforación: 1 de 4 (13 pulgadas) y 2 de 4 (18 pulgadas)', 'Corte ISO 13997: no ensayado (X)'],
    aviso: 'Para trabajar con químicos, consultar antes si el guante sirve para el producto que se va a manejar.',
    codigo: '',
    paleta: [
      { nombre: 'Verde turquesa', color: '#12c4c0', foto: 'fotos/guante-nitrilo-verde-13.jpg' }
    ],
    foto: 'fotos/guante-nitrilo-verde-13.jpg',
    foto2: 'fotos/guante-nitrilo-verde-18.jpg'
  },
  {
    id: 'guante-anticorte-antivibracion-xc506',
    categoria: 'Guantes de seguridad',
    tipo: 'Anticorte',
    nombre: 'Guante anticorte y antivibración',
    descripcion: 'Guante tejido de HPPE con palma acolchada de nitrilo arenoso, protección de TPR en el dorso y los dedos, y cierre de velcro ajustable.',
    marca: '',
    tallas: '9 (L) y 10 (XL)',
    materiales: ['Tejido HPPE calibre 13, sin costuras', 'Palma con doble inmersión de nitrilo negro arenoso', 'Acolchado de látex reforzado', 'Refuerzo antideslizante de cuero sintético de PVC entre el pulgar y el índice', 'TPR cosido en el dorso y los dedos'],
    aplicaciones: ['Mantenimiento y montaje', 'Construcción', 'Herramientas y ferretería', 'Minería y petróleo', 'Motorizados', 'Uso deportivo y militar'],
    codigo: 'XC506',
    paleta: [
      { nombre: 'Gris con negro y verde', color: 'linear-gradient(90deg,#9aa3ad 0 34%,#23272c 34% 67%,#d4e64a 67%)', foto: 'fotos/guante-xc506.jpg' }
    ],
    foto: 'fotos/guante-xc506.jpg',
    portada: 'fotos/guante-xc506-recorte.webp' // imagen del círculo de la categoría: recorte con fondo transparente
  },
  {
    id: 'guante-nitrilo-anticorte-nivel-5',
    categoria: 'Guantes de seguridad',
    tipo: 'Anticorte',
    nombre: 'Guante de nitrilo anticorte nivel 5',
    descripcion: 'Guante tejido con recubrimiento de nitrilo y protección al corte nivel 5.',
    marca: 'Reton',
    tallas: '',
    materiales: ['Fibra tubular de HPPE (polietileno de alto rendimiento)', 'Nylon acrílico', 'Fibra de vidrio', 'Recubrimiento de nitrilo'],
    normas: ['EN 388: 4543C'],
    niveles: ['Abrasión: 4 de 4', 'Corte: 5 de 5', 'Desgarro: 4 de 4', 'Perforación: 3 de 4', 'Corte ISO 13997: C (escala A a F)'],
    aplicaciones: ['Manejo de lámina y piezas metálicas', 'Manejo de vidrio', 'Mantenimiento industrial', 'Montaje'],
    codigo: '',
    paleta: [
      { nombre: 'Azul con negro', color: 'linear-gradient(90deg,#1c1fb0 0 50%,#17181a 50%)', foto: 'fotos/guante-reton-nitrilo-5-dorso.jpg' }
    ],
    foto: 'fotos/guante-reton-nitrilo-5-dorso.jpg',
    foto2: 'fotos/guante-reton-nitrilo-5-palma.jpg'
  },
  {
    id: 'guante-anticorte-kevlar-carnaza',
    buscar: 'anticortes tejido hilo aramida piel vacuno fuego', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Anticorte',
    nombre: 'Guante anticorte de Kevlar con palma de carnaza',
    descripcion: 'Guante tejido con hilo 100% Kevlar, altamente resistente al corte y al fuego. La palma de cuero carnaza aumenta la protección. Es cómodo, permite buena destreza y su tejido expandible se ajusta a la mayoría de las manos.',
    marca: '',
    tallas: 'Tejido expandible, se ajusta a la mayoría de las manos',
    materiales: ['Hilo 100% Kevlar', 'Palma de cuero vacuno (carnaza)'],
    aplicaciones: ['Industria metalmecánica', 'Agroindustria', 'Industria alimenticia', 'Talleres de mantenimiento'],
    niveles: ['Cortes', 'Punzaduras', 'Desgarros'],
    aviso: 'No es un guante dieléctrico: no usar para trabajos eléctricos.',
    codigo: '',
    paleta: [
      { nombre: 'Amarillo con gris', color: 'linear-gradient(90deg,#e3b341 50%,#8fa3b0 50%)', foto: 'fotos/guante-kevlar-carnaza.jpg' }
    ],
    foto: 'fotos/guante-kevlar-carnaza.jpg'
  },
  {
    id: 'guante-de-malla-metalica-niroflex',
    buscar: 'anticortes acero carnicero matadero cuchillo cota textil', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Anticorte',
    nombre: 'Guante de malla metálica',
    descripcion: 'Guante anticorte de malla de acero inoxidable, ambidiestro y con tira de ajuste en la muñeca. Es fácil de limpiar, incluso de residuos pequeños, para mantener la higiene.',
    marca: 'Niroflex',
    origen: 'Alemania',
    materiales: ['Acero inoxidable'],
    normas: ['CE', 'HACCP'],
    aplicaciones: ['Mataderos', 'Restaurantes', 'Industria alimenticia', 'Corte de tela en zonas francas textiles'],
    aviso: 'La malla puede engancharse en piezas en movimiento: consultar el manual del fabricante antes de usarlo con máquinas de corte.',
    codigo: '',
    paleta: [
      { nombre: 'Acero con azul', color: 'linear-gradient(90deg,#8d8a88 50%,#0f7fe0 50%)', foto: 'fotos/guante-malla-metalica-niroflex.jpg' }
    ],
    foto: 'fotos/guante-malla-metalica-niroflex.jpg'
  },
  {
    id: 'guante-de-cuero-cimarron-largo',
    buscar: 'piel carnaza refuerzo reforzado', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Cuero',
    nombre: 'Guante de cuero cimarrón largo',
    descripcion: 'Guante de cuero de puño largo, que cubre también parte del antebrazo. Lleva refuerzo de cuero cosido en la palma y los dedos, para trabajo pesado.',
    marca: 'IAGUEI',
    largo: '39 cm',
    materiales: ['Cuero', 'Refuerzo de cuero en palma y dedos'],
    normas: ['CE', 'EN 388: 4344'],
    niveles: ['Abrasión: 4 de 4', 'Corte: 3 de 5', 'Desgarro: 4 de 4', 'Perforación: 4 de 4'],
    aplicaciones: ['Construcción', 'Carga y descarga', 'Manejo de materiales ásperos', 'Industria metalmecánica'],
    codigo: '2-1-01-094',
    paleta: [
      { nombre: 'Café con gris', color: 'linear-gradient(90deg,#a8622a 50%,#c3c6cd 50%)', foto: 'fotos/guante-cuero-cimarron-largo.jpg' }
    ],
    foto: 'fotos/guante-cuero-cimarron-largo.jpg'
  },
  {
    id: 'guante-de-cuero-cimarron-corto',
    buscar: 'piel carnaza refuerzo reforzado', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Cuero',
    nombre: 'Guante de cuero cimarrón corto',
    descripcion: 'Guante de cuero de puño corto, para trabajo pesado con más libertad en el antebrazo. Lleva refuerzo de cuero cosido en la palma y los dedos.',
    marca: 'IAGUEI',
    largo: '27 cm',
    materiales: ['Cuero', 'Refuerzo de cuero en palma y dedos'],
    normas: ['CE', 'EN 388: 4344'],
    niveles: ['Abrasión: 4 de 4', 'Corte: 3 de 5', 'Desgarro: 4 de 4', 'Perforación: 4 de 4'],
    aplicaciones: ['Construcción', 'Carga y descarga', 'Manejo de materiales ásperos', 'Industria metalmecánica'],
    codigo: '',
    paleta: [
      { nombre: 'Café con gris', color: 'linear-gradient(90deg,#a8622a 50%,#c3c6cd 50%)', foto: 'fotos/guante-cuero-cimarron-corto.jpg' }
    ],
    foto: 'fotos/guante-cuero-cimarron-corto.jpg'
  },
  {
    id: 'guante-de-cuero-y-lona-tipo-driver',
    buscar: 'piel carnaza conductor chofer rayado operador', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Cuero',
    nombre: 'Guante de cuero y lona tipo driver',
    descripcion: 'Guante de cuero con dorso y puño de lona. Lleva refuerzo de cuero cosido en la palma, el pulgar y el índice, y cuero en la punta de los dedos.',
    marca: 'IAGUEI',
    materiales: ['Cuero', 'Lona', 'Refuerzo de cuero en palma, pulgar e índice'],
    normas: ['CE', 'EN 388:2016 4144X'],
    niveles: ['Abrasión: 4 de 4', 'Corte: 1 de 5', 'Desgarro: 4 de 4', 'Perforación: 4 de 4', 'Corte ISO 13997: no ensayado (X)'],
    aplicaciones: ['Carga y descarga', 'Bodega y transporte', 'Construcción', 'Manejo de materiales ásperos'],
    codigo: '',
    paleta: [
      { nombre: 'Turquesa con gris', color: 'linear-gradient(90deg,#2f9fb2 50%,#c9c6c8 50%)', foto: 'fotos/guante-driver-dorso.jpg' }
    ],
    foto: 'fotos/guante-driver-dorso.jpg',
    foto2: 'fotos/guante-driver-palma.jpg'
  },
  {
    id: 'guante-de-cuero-corto-ruedo-de-lona',
    buscar: 'piel carnaza reforzado refuerzo puño', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Cuero',
    nombre: 'Guante de cuero corto con protección y ruedo de lona',
    descripcion: 'Guante de cuero de puño corto con ruedo de lona y elástico en el dorso para que ajuste mejor. Lleva refuerzo de cuero cosido en la palma y los dedos.',
    marca: 'IAGUEI',
    materiales: ['Cuero', 'Ruedo de lona', 'Refuerzo de cuero en palma y dedos'],
    normas: ['CE', 'EN 388:2016 4144X'],
    niveles: ['Abrasión: 4 de 4', 'Corte: 1 de 5', 'Desgarro: 4 de 4', 'Perforación: 4 de 4', 'Corte ISO 13997: no ensayado (X)'],
    aplicaciones: ['Carga y descarga', 'Bodega y transporte', 'Construcción', 'Manejo de materiales ásperos'],
    codigo: '',
    paleta: [
      { nombre: 'Café con gris', color: 'linear-gradient(90deg,#b0692f 50%,#ccd2dc 50%)', foto: 'fotos/guante-ruedo-lona-dorso.jpg' }
    ],
    foto: 'fotos/guante-ruedo-lona-dorso.jpg',
    foto2: 'fotos/guante-ruedo-lona-palma.jpg'
  },
  {
    id: 'guante-liebre-corto',
    buscar: 'cuero piel carnaza reforzado refuerzo', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Cuero',
    nombre: 'Guante Liebre corto',
    descripcion: 'Guante de cuero de puño corto, para trabajo pesado. Lleva refuerzo de cuero cosido en la palma y los dedos.',
    marca: 'IAGUEI',
    materiales: ['Cuero', 'Refuerzo de cuero en palma y dedos'],
    normas: ['CE', 'EN 388:2016 4144X'],
    niveles: ['Abrasión: 4 de 4', 'Corte: 1 de 5', 'Desgarro: 4 de 4', 'Perforación: 4 de 4', 'Corte ISO 13997: no ensayado (X)'],
    aplicaciones: ['Carga y descarga', 'Construcción', 'Mantenimiento', 'Manejo de materiales ásperos'],
    codigo: '',
    paleta: [
      { nombre: 'Café con gris', color: 'linear-gradient(90deg,#b86a26 50%,#d5d6da 50%)', foto: 'fotos/guante-liebre-dorso.jpg' }
    ],
    foto: 'fotos/guante-liebre-dorso.jpg',
    foto2: 'fotos/guante-liebre-palma.jpg'
  },
  {
    id: 'guante-sebring-flor-dorso-carnaza',
    buscar: 'cuero piel sebrin conductor operador', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Cuero',
    nombre: 'Guante Sebring de flor con dorso de carnaza',
    descripcion: 'Guante con palma de cuero flor, que es lisa y flexible, y dorso de carnaza, de textura afelpada.',
    marca: 'IAGUEI',
    materiales: ['Palma de cuero flor', 'Dorso de carnaza'],
    normas: ['CE', 'EN 388:2016 4144X'],
    niveles: ['Abrasión: 4 de 4', 'Corte: 1 de 5', 'Desgarro: 4 de 4', 'Perforación: 4 de 4', 'Corte ISO 13997: no ensayado (X)'],
    aplicaciones: ['Manejo de herramientas', 'Mantenimiento', 'Operación de maquinaria', 'Bodega y transporte'],
    codigo: '',
    paleta: [
      { nombre: 'Café con blanco', color: 'linear-gradient(90deg,#74483d 50%,#f1f0ee 50%)', foto: 'fotos/guante-sebring-dorso.jpg' }
    ],
    foto: 'fotos/guante-sebring-dorso.jpg',
    foto2: 'fotos/guante-sebring-palma.jpg'
  },
  {
    id: 'guante-de-cuero-flor-sebring',
    buscar: 'piel sebrin blanco conductor operador', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Cuero',
    nombre: 'Guante de cuero flor Sebring',
    descripcion: 'Guante de cuero flor, liso y flexible, con elástico en la muñeca para que ajuste mejor.',
    marca: 'IAGUEI',
    materiales: ['Cuero flor'],
    normas: ['CE', 'EN 388:2016 4144X'],
    niveles: ['Abrasión: 4 de 4', 'Corte: 1 de 5', 'Desgarro: 4 de 4', 'Perforación: 4 de 4', 'Corte ISO 13997: no ensayado (X)'],
    aplicaciones: ['Manejo de herramientas', 'Mantenimiento', 'Operación de maquinaria', 'Bodega y transporte'],
    codigo: '',
    paleta: [
      { nombre: 'Blanco', color: '#f4f4f2', foto: 'fotos/guante-flor-sebring.jpg' }
    ],
    foto: 'fotos/guante-flor-sebring.jpg'
  },
  {
    id: 'guante-sebring-flor-pulgar-inserto',
    buscar: 'piel sebrin amarillo conductor operador', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Cuero',
    nombre: 'Guante Sebring flor con pulgar inserto',
    descripcion: 'Guante de cuero flor, liso y flexible, con refuerzo en la palma y elástico en la muñeca. El pulgar va cosido como pieza aparte.',
    marca: 'IAGUEI',
    materiales: ['Cuero flor', 'Refuerzo de cuero en la palma'],
    aplicaciones: ['Manejo de herramientas', 'Mantenimiento', 'Operación de maquinaria', 'Bodega y transporte'],
    codigo: '',
    paleta: [
      { nombre: 'Amarillo', color: '#dcbf3e', foto: 'fotos/guante-pulgar-inserto-dorso.jpg' }
    ],
    foto: 'fotos/guante-pulgar-inserto-dorso.jpg',
    foto2: 'fotos/guante-pulgar-inserto-palma.jpg'
  },
  {
    id: 'guante-de-flor-pulgar-en-ala-dorso-carnaza',
    buscar: 'piel sebring sebrin amarillo conductor operador', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Cuero',
    nombre: 'Guante de flor con pulgar en ala y dorso de carnaza',
    descripcion: 'Guante de cuero flor con dorso de carnaza, elástico en la muñeca y refuerzo de carnaza cosido en la palma, el pulgar y los dedos.',
    marca: 'IAGUEI',
    materiales: ['Cuero flor', 'Dorso de carnaza', 'Refuerzo de carnaza en palma, pulgar y dedos'],
    normas: ['CE', 'EN 388:2016 4144X'],
    niveles: ['Abrasión: 4 de 4', 'Corte: 1 de 5', 'Desgarro: 4 de 4', 'Perforación: 4 de 4', 'Corte ISO 13997: no ensayado (X)'],
    aplicaciones: ['Manejo de herramientas', 'Mantenimiento', 'Operación de maquinaria', 'Bodega y transporte'],
    codigo: '',
    paleta: [
      { nombre: 'Amarillo', color: '#e2b93a', foto: 'fotos/guante-pulgar-ala-dorso.jpg' }
    ],
    foto: 'fotos/guante-pulgar-ala-dorso.jpg',
    foto2: 'fotos/guante-pulgar-ala-palma.jpg'
  },
  {
    id: 'guante-de-cuero-para-soldar-16',
    relacionados: ['polaina-de-cuero-para-soldar'], // salen primero en "Productos relacionados"
    buscar: 'piel carnaza soldador soldadura calor', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Cuero',
    nombre: 'Guante de cuero para soldar largo',
    descripcion: 'Guante de cuero de puño largo para soldar, que cubre también parte del antebrazo. Lleva refuerzo de cuero rojo cosido en la palma y a un lado de la mano.',
    marca: 'IAGUEI',
    largo: '16 pulgadas',
    materiales: ['Cuero', 'Refuerzo de cuero rojo'],
    normas: ['CE'],
    aplicaciones: ['Soldadura', 'Talleres de metalmecánica', 'Estructuras metálicas'],
    codigo: '2-1-01-159',
    paleta: [
      { nombre: 'Café con rojo', color: 'linear-gradient(90deg,#5b4227 50%,#c22126 50%)', foto: 'fotos/guante-soldar-16.jpg' }
    ],
    foto: 'fotos/guante-soldar-16.jpg'
  },
  {
    id: 'guante-tejido-puntos-pvc-ambas-caras',
    buscar: 'algodon hilaza punteado blanco agarre', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Tejidos con puntos',
    nombre: 'Guante tejido con puntos de PVC en ambas caras',
    descripcion: 'Guante tejido en hilo de algodón de dos hebras, con puntos de PVC en ambas caras y refuerzo en la punta de los dedos para que dure más. Da destreza y agarre, y su fibra transpirable lo hace cómodo. Se lava con agua y jabón.',
    marca: '',
    materiales: ['Hilo de algodón de dos hebras', 'Puntos de PVC'],
    aplicaciones: ['Manejo de cajas', 'Uso de herramientas', 'Manejo de vidrio en seco', 'Operaciones medianamente abrasivas'],
    aviso: 'Reemplazar cuando presente rupturas o desgarres.',
    codigo: '',
    paleta: [
      { nombre: 'Natural con puntos negros', color: 'linear-gradient(90deg,#f4f3ee 50%,#1d1e20 50%)', foto: 'fotos/guante-puntos-pvc-blanco.jpg' }
    ],
    foto: 'fotos/guante-puntos-pvc-blanco.jpg'
  },
  {
    id: 'guante-tejido-alta-visibilidad-puntos-pvc',
    buscar: 'reflectivo fluorescente neon alta intensidad trafico punteado vial', // palabras extra para el buscador; no se muestran
    categoria: 'Guantes de seguridad',
    tipo: 'Tejidos con puntos',
    nombre: 'Guante tejido de alta visibilidad con puntos de PVC',
    descripcion: 'Guante tejido de color intenso para que las manos se vean al dirigir el tráfico. Es flexible, de diseño anatómico, y los puntos de PVC en la palma mejoran el agarre. Se lava con jabón industrial y abundante agua, y se seca a temperatura ambiente.',
    marca: '',
    materiales: ['Fibra de algodón y poliéster', 'Puntos de PVC en la palma'],
    aplicaciones: ['Señalización vial', 'Dirección de tráfico', 'Proyectos de construcción', 'Proyectos de carretera'],
    aviso: 'Descartar cuando presente rupturas o desgarros significativos.',
    codigo: '',
    paleta: [
      { nombre: 'Verde limón con puntos negros', color: 'linear-gradient(90deg,#c6fb1e 50%,#1d1e20 50%)', foto: 'fotos/guante-alta-visibilidad-puntos.jpg' }
    ],
    foto: 'fotos/guante-alta-visibilidad-puntos.jpg'
  },
  {
    id: 'guante-para-bajas-temperaturas',
    categoria: 'Guantes de seguridad',
    tipo: 'Bajas temperaturas',
    nombre: 'Guante para bajas temperaturas',
    descripcion: 'Guante de PVC granoso con forro de algodón y espuma, para trabajo en frío.',
    marca: 'Reton',
    grosor: '2.80 mm (± 0.60)',
    tallas: '',
    materiales: ['Forro interior de jersey 100% algodón, laminado con espuma', 'Recubrimiento de PVC granoso'],
    aplicaciones: ['Trabajo en bajas temperaturas', 'Frigoríficos'],
    normas: ['EN 511: 11X', 'EN 388: 4132X'],
    niveles: ['Frío del ambiente: 1 de 4', 'Frío por contacto: 1 de 4', 'Paso de agua: no ensayado (X)', 'Abrasión: 4 de 4', 'Corte: 1 de 5', 'Desgarro: 3 de 4', 'Perforación: 2 de 4'],
    codigo: '',
    paleta: [
      { nombre: 'Naranja fluorescente', color: '#ff5a1c', foto: 'fotos/guante-reton-frio.jpg' }
    ],
    foto: 'fotos/guante-reton-frio.jpg'
  },
  {
    id: 'botin-de-cuero-dielectrico',
    buscar: 'botas zapatos', // palabras extra para el buscador; no se muestran
    portada: 'fotos/botin-negro-recorte.webp',
    categoria: 'Calzado de seguridad',
    tipo: 'Botines de cuero',
    nombre: 'Botín de cuero dieléctrico',
    descripcion: 'Botín de cuero con punta de composite, para uso dieléctrico.',
    marca: 'Peregrinus',
    colores: 'Negro y café',
    tallas: '',
    normas: ['EN ISO 20345:2022+A1:2024 SB PS SR FO', 'ASTM F2413-24 EH 18 kV'],
    materiales: ['Cuero', 'Punta de composite'],
    aplicaciones: ['Trabajo eléctrico', 'Mantenimiento industrial', 'Construcción'],
    aviso: 'Protección eléctrica secundaria: usar en seco y junto con el resto del equipo dieléctrico.',
    codigo: '',
    paleta: [
      { nombre: 'Negro', color: '#2b2b2d', foto: 'fotos/botin-dielectrico-negro.jpg' },
      { nombre: 'Café', color: '#8a5a33', foto: 'fotos/botin-dielectrico-cafe.jpg' }
    ],
    foto: 'fotos/botin-dielectrico-negro.jpg'
  },
  {
    id: 'bota-de-cuero-con-puntera-de-acero',
    buscar: 'botas botin zapatos jg110r punta', // palabras extra para el buscador; no se muestran
    categoria: 'Calzado de seguridad',
    tipo: 'Botas de cuero',
    nombre: 'Bota de cuero con puntera de acero',
    descripcion: 'Bota de seguridad S3 con puntera de acero que resiste impactos de 200 joules. Tiene suela antideslizante y resistente a aceites, y plantilla antiperforación. Es confortable.',
    marca: 'IAGUEI',
    origen: 'China',
    alto: '14 cm',
    peso: '1.8 a 2.5 kg el par',
    tallas: '35 al 45 (nacional)',
    genero: 'Unisex',
    materiales: ['Cuero', 'PU caucho', 'Metal'],
    aplicaciones: ['Industria metalmecánica', 'Bodegas', 'Industria en general', 'Construcción', 'Transporte'],
    normas: ['UNE-EN ISO 20345:2005', 'UNE-EN ISO 20346:2005', 'UNE-EN ISO 20347:2005'],
    niveles: ['Categoría S3', 'Impactos en la puntera: 200 joules', 'Antiperforación', 'Resistente a aceites'],
    codigo: 'JG 110R',
    paleta: [
      { nombre: 'Negro', color: '#2b2b2d', foto: 'fotos/bota-cuero-puntera-acero.jpg' }
    ],
    foto: 'fotos/bota-cuero-puntera-acero.jpg'
  },
  {
    id: 'bota-de-hule-negra',
    relacionados: ['capote-de-dos-piezas'], // salen primero en "Productos relacionados"
    fondo: true, // la foto conserva su fondo original y llena el cuadro
    buscar: 'botas caucho lluvia agua pvc lt102', // palabras extra para el buscador; no se muestran
    categoria: 'Calzado de seguridad',
    tipo: 'Botas de hule',
    nombre: 'Bota de hule negra',
    descripcion: 'Bota alta impermeable de PVC inyectado, ligera y confortable. Tiene suela antideslizante y resiste el desgaste, los solventes y los aceites.',
    marca: 'Litai',
    origen: 'China',
    alto: '38 cm',
    peso: '1.8 a 2 kg el par',
    tallas: '36 al 47',
    genero: 'Unisex',
    materiales: ['100% PVC inyectado, no reciclado'],
    aplicaciones: ['Trabajos de campo', 'Industria', 'Construcción'],
    normas: ['CE EN ISO 20345:2011'],
    codigo: 'LT-102 mate',
    paleta: [
      { nombre: 'Negro', color: '#2b2b2d', foto: 'fotos/bota-de-hule-negra.jpg' }
    ],
    foto: 'fotos/bota-de-hule-negra.jpg'
  },
  {
    id: 'polaina-de-cuero-para-soldar',
    relacionados: ['guante-de-cuero-para-soldar-16'], // salen primero en "Productos relacionados"
    fondo: true, // la foto conserva su fondo original y llena el cuadro
    categoria: 'Polainas y cubrecalzado',
    tipo: 'Polainas',
    nombre: 'Polaina de cuero para soldar',
    descripcion: 'Cubre el calzado y la tibia de las chispas y la temperatura de la soldadura, y de las partículas que lanzan los discos de esmerilar.',
    marca: 'IAGUEI',
    origen: 'Nicaragua',
    alto: '40 cm',
    tallas: 'Estándar',
    genero: 'Unisex',
    materiales: ['Cuero carnaza vacuno de 1.8 mm', 'Hebilla metálica', 'Hilo de kevlar'],
    aplicaciones: ['Soldadura eléctrica', 'Oxicorte'],
    codigo: '1-1-04-01',
    portada: 'fotos/polaina-cuero-recorte.webp',
    paleta: [
      { nombre: 'Café claro', color: '#b08d62', foto: 'fotos/polaina-cuero-frente.jpg' },
      { nombre: 'Café oscuro', color: '#5b3a26', foto: 'fotos/polaina-cuero-frente.jpg', nota: 'la foto muestra el claro' }
    ],
    foto: 'fotos/polaina-cuero-frente.jpg',
    foto2: 'fotos/polaina-cuero-lado.jpg'
  },
  {
    id: 'polaina-sintetica',
    fondo: true, // la foto conserva su fondo original y llena el cuadro
    categoria: 'Polainas y cubrecalzado',
    tipo: 'Polainas',
    nombre: 'Polaina sintética',
    descripcion: 'Cubre el calzado y la tibia de la lluvia. Cierra con zipper.',
    marca: 'IAGUEI',
    origen: 'Nicaragua',
    alto: '40 cm',
    tallas: '37 a 46',
    genero: 'Unisex',
    materiales: ['PVC con respaldo de nylon', 'Zipper', 'Lona C-26'],
    aplicaciones: ['Motorizados'],
    codigo: '1-1-04-09',
    paleta: [
      { nombre: 'Amarillo', color: '#f4d21a', foto: 'fotos/polaina-sintetica-amarilla.jpg' },
      { nombre: 'Azul', color: '#1d3fa8', foto: 'fotos/polaina-sintetica-amarilla.jpg', nota: 'la foto muestra el amarillo' }
    ],
    foto: 'fotos/polaina-sintetica-amarilla.jpg'
  },
  {
    id: 'polaina-reflectiva',
    categoria: 'Polainas y cubrecalzado',
    tipo: 'Polainas',
    nombre: 'Polaina reflectiva',
    descripcion: 'Hace más visible a quien entra a un área con paso de vehículos.',
    marca: 'IAGUEI',
    origen: 'Nicaragua',
    alto: '30 cm',
    tallas: 'Estándar',
    genero: 'Unisex',
    materiales: ['Tela de nylon', 'Cinta plástica gris de 2 pulgadas', 'Velcro'],
    aplicaciones: ['Señalización vial', 'Plantas de producción', 'Construcción'],
    codigo: '1-1-04-16',
    paleta: [
      { nombre: 'Verde neón', color: '#c6f500', foto: 'fotos/polaina-reflectiva-verde.jpg' },
      { nombre: 'Gris', color: '#5d6666', foto: 'fotos/polaina-reflectiva-gris.jpg' },
      { nombre: 'Naranja', color: '#ee5421', foto: 'fotos/polaina-reflectiva-naranja.jpg' }
    ],
    foto: 'fotos/polaina-reflectiva-verde.jpg'
  },
  {
    id: 'polaina-para-canero',
    categoria: 'Polainas y cubrecalzado',
    tipo: 'Polainas',
    nombre: 'Polaina para cañero',
    descripcion: 'Protege la tibia de posibles cortes de machete y de golpes de piedras o trozos de caña.',
    marca: 'IAGUEI',
    origen: 'Nicaragua',
    alto: '65 cm',
    tallas: 'Estándar',
    genero: 'Unisex',
    materiales: ['Varilla metálica de 2 ½ mm', 'Lona C-26', 'Cuero carnaza', 'EVA', 'Faja de nylon', 'Hebillas'],
    aplicaciones: ['Corte de caña', 'Poda de arbustos', 'Otras labores de campo'],
    codigo: '1-1-04-17',
    venta: 'Por unidad',
    paleta: [
      { nombre: 'Azul', color: '#1b2f7d', foto: 'fotos/polaina-canero-azul.jpg' },
      { nombre: 'Verde', color: '#1f7a43', foto: 'fotos/polaina-canero-azul.jpg', nota: 'la foto muestra el azul' },
      { nombre: 'Amarillo', color: '#f4d21a', foto: 'fotos/polaina-canero-azul.jpg', nota: 'la foto muestra el azul' }
    ],
    foto: 'fotos/polaina-canero-azul.jpg'
  },
  {
    id: 'pantuflas-sinteticas',
    fondo: true, // la foto conserva su fondo original y llena el cuadro
    categoria: 'Polainas y cubrecalzado',
    tipo: 'Cubrecalzado',
    nombre: 'Pantuflas sintéticas',
    descripcion: 'Cubren el calzado para mantener la inocuidad del área y evitar que se salpique con líquidos.',
    marca: 'IAGUEI',
    origen: 'Nicaragua',
    tallas: 'Estándar',
    genero: 'Unisex',
    materiales: ['PVC'],
    aplicaciones: ['Laboratorios clínicos', 'Hospitales', 'Industria alimenticia', 'Procesos de inocuidad'],
    codigo: '1-1-04-13',
    paleta: [
      { nombre: 'Azul', color: '#1420b8', foto: 'fotos/pantuflas-pvc-azul.jpg' },
      { nombre: 'Blanco', color: '#ffffff', foto: 'fotos/pantuflas-pvc-azul.jpg', nota: 'la foto muestra el azul' },
      { nombre: 'Amarillo', color: '#f4d21a', foto: 'fotos/pantuflas-pvc-azul.jpg', nota: 'la foto muestra el azul' }
    ],
    foto: 'fotos/pantuflas-pvc-azul.jpg'
  },
  {
    id: 'capote-de-dos-piezas',
    relacionados: ['bota-de-hule-negra'], // salen primero en "Productos relacionados"
    buscar: 'impermeable lluvia chaqueta pantalon traje', // palabras extra para el buscador; no se muestran
    portada: 'fotos/capote-recorte.webp',
    categoria: 'Capotes',
    tipo: 'De dos piezas',
    nombre: 'Capote de dos piezas',
    descripcion: 'Chaqueta con capucha y pantalón para trabajar bajo la lluvia. Cierra con broches al frente, tiene bolsillos y cintas reflectivas en la espalda y las piernas.',
    marca: '',
    tallas: '',
    aplicaciones: ['Construcción', 'Trabajo en carretera', 'Agricultura', 'Motociclistas', 'Seguridad y vigilancia'],
    codigo: '',
    paleta: [
      { nombre: 'Amarillo', color: '#fbc70c', foto: 'fotos/capote-dos-piezas-amarillo-frente.jpg', espalda: 'fotos/capote-dos-piezas-amarillo-espalda.jpg' },
      { nombre: 'Azul', color: '#3a48a0', foto: 'fotos/capote-dos-piezas-azul-frente.jpg', espalda: 'fotos/capote-dos-piezas-azul-espalda.jpg' },
      { nombre: 'Verde', color: '#24483d', foto: 'fotos/capote-dos-piezas-verde-frente.jpg', espalda: 'fotos/capote-dos-piezas-verde-espalda.jpg' }
    ],
    foto: 'fotos/capote-dos-piezas-amarillo-frente.jpg'
  },
  {
    id: 'capote-de-dos-piezas-estilo-mochilero',
    relacionados: ['bota-de-hule-negra'], // salen primero en "Productos relacionados"
    fondo: true, // la foto conserva su fondo original y llena el cuadro
    buscar: 'impermeable lluvia chaqueta pantalon traje mochila',
    categoria: 'Capotes',
    tipo: 'De dos piezas',
    nombre: 'Capote de dos piezas estilo mochilero',
    descripcion: 'Chaqueta con capucha y pantalón, con espacio en la espalda para llevar la mochila bajo el capote. Cierra con zipper y solapa de broches, tiene bolsillos, puños con elástico y cintas reflectivas.',
    marca: '',
    tallas: '',
    aplicaciones: ['Motociclistas y ciclistas', 'Mensajería y entregas', 'Trabajo de campo', 'Construcción'],
    codigo: '',
    paleta: [
      { nombre: 'Amarillo', color: '#f5c60a', foto: 'fotos/capote-mochilero-vistas.jpg', espalda: 'fotos/capote-mochilero-espalda.jpg' }
    ],
    foto: 'fotos/capote-mochilero-vistas.jpg',
    foto2: 'fotos/capote-mochilero-frente.jpg'
  },
  {
    id: 'chaleco-de-poliester-y-malla',
    buscar: 'chaleco reflectante alta visibilidad fluorescente', // palabras extra para el buscador; no se muestran
    portada: 'fotos/chaleco-recorte.webp',
    categoria: 'Chalecos reflectivos',
    tipo: 'De poliéster',
    nombre: 'Chaleco de poliéster con malla',
    descripcion: 'Tela de poliéster al frente y malla en la espalda, que deja pasar el aire. Tiene cintas reflectivas con borde naranja, cierre de cremallera, bolsillos y porta carné transparente.',
    marca: '',
    tallas: '',
    materiales: ['Tela de poliéster', 'Malla de poliéster', 'Cintas reflectivas'],
    aplicaciones: ['Construcción', 'Trabajo en carretera', 'Topografía', 'Logística y bodegas', 'Trabajo al aire libre'],
    codigo: '',
    paleta: [
      { nombre: 'Verde amarillo fluorescente', color: '#d2f000', foto: 'fotos/chaleco-malla-frente.jpg' }
    ],
    foto: 'fotos/chaleco-malla-frente.jpg',
    foto2: 'fotos/chaleco-malla-espalda.jpg'
  },
  {
    id: 'chaleco-de-poliester',
    buscar: 'chaleco reflectante alta visibilidad fluorescente',
    categoria: 'Chalecos reflectivos',
    tipo: 'De poliéster',
    nombre: 'Chaleco de poliéster',
    descripcion: 'Chaleco de tela con cintas reflectivas en el pecho, los hombros y la espalda. Tiene cierre de cremallera, bolsillos y porta carné transparente.',
    marca: '',
    tallas: '',
    materiales: ['Tela de poliéster', 'Cintas reflectivas'],
    normas: ['EN 471'],
    aplicaciones: ['Construcción', 'Trabajo en carretera', 'Bodegas y patios de carga', 'Control de tránsito'],
    codigo: '',
    paleta: [
      { nombre: 'Verde amarillo fluorescente', color: '#d2f000', foto: 'fotos/chaleco-poliester-verde-frente.jpg', espalda: 'fotos/chaleco-poliester-verde-espalda.jpg' },
      { nombre: 'Naranja fluorescente', color: '#ff4a0a', foto: 'fotos/chaleco-poliester-naranja-frente.jpg', espalda: 'fotos/chaleco-poliester-naranja-espalda.jpg' }
    ],
    foto: 'fotos/chaleco-poliester-verde-frente.jpg'
  },
  {
    id: 'chaleco-unitalla-tipo-x',
    buscar: 'arnes reflectivo tirantes cruzados moto bicicleta',
    categoria: 'Chalecos reflectivos',
    tipo: 'Tipo X',
    nombre: 'Chaleco unitalla tipo X',
    descripcion: 'Tirantes con cinta reflectiva que se cruzan en X en la espalda. Es liviano, se pone sobre la ropa, se ajusta al cuerpo y cierra al frente con broche.',
    marca: '',
    tallas: 'Unitalla, ajustable',
    aplicaciones: ['Motociclistas y ciclistas', 'Seguridad vial', 'Construcción', 'Bodegas y patios de carga'],
    codigo: '',
    paleta: [
      { nombre: 'Verde amarillo fluorescente', color: '#a4ee14', foto: 'fotos/chaleco-x-verde-frente.jpg', espalda: 'fotos/chaleco-x-verde-espalda.jpg' },
      { nombre: 'Naranja fluorescente', color: '#ff5a0a', foto: 'fotos/chaleco-x-naranja-frente.jpg', espalda: 'fotos/chaleco-x-naranja-espalda.jpg' }
    ],
    foto: 'fotos/chaleco-x-verde-frente.jpg'
  },
  {
    id: 'chaleco-unitalla-tipo-x-tirantes-negros',
    buscar: 'arnes reflectivo tirantes cruzados moto bicicleta',
    categoria: 'Chalecos reflectivos',
    tipo: 'Tipo X',
    nombre: 'Chaleco unitalla tipo X con tirantes negros',
    descripcion: 'Cinta reflectiva ancha sobre tirantes negros, cruzada en X en la espalda. Es liviano, se pone sobre la ropa y se ajusta con hebillas.',
    marca: '',
    tallas: 'Unitalla, ajustable',
    aplicaciones: ['Motociclistas y ciclistas', 'Seguridad vial', 'Construcción', 'Bodegas y patios de carga'],
    codigo: '',
    paleta: [
      { nombre: 'Verde amarillo fluorescente con negro', color: 'linear-gradient(90deg,#b4e010 50%,#1c1a1a 50%)', foto: 'fotos/chaleco-x-negro-frente.jpg', espalda: 'fotos/chaleco-x-negro-espalda.jpg' }
    ],
    foto: 'fotos/chaleco-x-negro-frente.jpg'
  },
  {
    id: 'linea-de-vida-retractil-srl-2',
    buscar: 'trabajo en alturas', // palabras extra para el buscador; no se muestran
    portada: 'fotos/linea-de-vida-recorte.webp',
    categoria: 'Protección contra caídas',
    tipo: 'Líneas de vida',
    nombre: 'Línea de vida retráctil de 2 m',
    descripcion: 'Bloque retráctil anticaídas con cinta, argolla de anclaje y mosquetón. La cinta sale y se recoge sola, y se bloquea si hay una caída.',
    marca: 'JECH',
    largo: '2 metros',
    resistencia: ['Capacidad según norma europea: 100 kg', 'Fuerza máxima de frenado: 5.3 kN', 'Distancia máxima de frenado: 0.98 m'],
    materiales: ['Carcasa de ABS de alta resistencia', 'Cinta Dyneema de 20 mm', 'Mosquetón giratorio de aluminio'],
    normas: ['ANSI Z359.14', 'CE EN 360:2002'],
    aplicaciones: ['Construcción', 'Estructuras y techos', 'Mantenimiento en altura', 'Torres'],
    aviso: 'Usar con arnés de cuerpo completo y un punto de anclaje adecuado. Revisar antes de cada uso.',
    codigo: 'SRL-2',
    paleta: [
      { nombre: 'Negro', color: '#2b2b2d', foto: 'fotos/linea-de-vida-srl2.jpg' }
    ],
    foto: 'fotos/linea-de-vida-srl2.jpg',
    foto2: 'fotos/linea-de-vida-srl2-etiqueta.jpg'
  },
  {
    id: 'linea-de-vida-sencilla-je331227l',
    buscar: 'eslinga simple absorbedor de energia trabajo en alturas gancho',
    categoria: 'Protección contra caídas',
    tipo: 'Líneas de vida',
    nombre: 'Línea de vida sencilla con amortiguador de impacto',
    descripcion: 'Una cinta con gancho grande para el anclaje y gancho pequeño para el arnés. El amortiguador reduce el golpe si hay una caída.',
    marca: 'JECH',
    largo: '1.83 m (6 pies)',
    normas: ['ANSI Z359.13-2013'],
    materiales: ['Cinta de poliéster de 30 mm', '1 gancho de seguridad y 1 gancho grande para andamio, de acero'],
    aplicaciones: ['Construcción', 'Andamios', 'Techos y estructuras', 'Mantenimiento en altura'],
    aviso: 'Usar con arnés de cuerpo completo y un punto de anclaje adecuado. Revisar antes de cada uso. No reutilizar después de una caída.',
    codigo: 'JE331227L',
    paleta: [
      { nombre: 'Amarillo', color: '#fccb12', foto: 'fotos/linea-de-vida-sencilla-amortiguador.jpg' }
    ],
    foto: 'fotos/linea-de-vida-sencilla-amortiguador.jpg'
  },
  {
    id: 'linea-de-vida-doble-je332205l',
    buscar: 'eslinga doble absorbedor de energia Y trabajo en alturas gancho',
    categoria: 'Protección contra caídas',
    tipo: 'Líneas de vida',
    nombre: 'Línea de vida doble con amortiguador de impacto',
    descripcion: 'Dos cintas con gancho grande para estar siempre conectado al desplazarse: se engancha una antes de soltar la otra. El amortiguador reduce el golpe si hay una caída.',
    marca: 'JECH',
    largo: '1.83 m (6 pies)',
    normas: ['ANSI Z359.13-2013'],
    materiales: ['Cinta de poliéster de 30 mm', '1 gancho de seguridad y 2 ganchos grandes para andamio, de acero'],
    aplicaciones: ['Torres y estructuras', 'Andamios', 'Construcción', 'Mantenimiento en altura'],
    aviso: 'Usar con arnés de cuerpo completo y un punto de anclaje adecuado. Revisar antes de cada uso. No reutilizar después de una caída.',
    codigo: 'JE332205L',
    paleta: [
      { nombre: 'Amarillo', color: '#fccb12', foto: 'fotos/linea-de-vida-doble-amortiguador.jpg' }
    ],
    foto: 'fotos/linea-de-vida-doble-amortiguador.jpg'
  },
  {
    id: 'punto-de-anclaje',
    buscar: 'anclaje fijo argolla trabajo en alturas dispositivo',
    categoria: 'Protección contra caídas',
    tipo: 'Anclajes',
    nombre: 'Punto de anclaje',
    descripcion: 'Dispositivo de aleación de aluminio fundido a presión, para fijar con dos pernos y conectar el equipo anticaídas. Diseñado para proteger a una persona.',
    marca: '',
    resistencia: 'Mínimo 12 kN en cualquier dirección',
    materiales: ['Aleación de aluminio'],
    normas: ['EN 795:2012 Tipo A'],
    aplicaciones: ['Techos y estructuras', 'Construcción', 'Mantenimiento en altura', 'Líneas de vida'],
    aviso: 'Para una sola persona a la vez. No usar para levantar cargas. Debe instalarlo personal capacitado, sobre una base que resista la carga.',
    codigo: '',
    paleta: [
      { nombre: 'Naranja', color: '#d4531d', foto: 'fotos/punto-de-anclaje-frente.jpg' }
    ],
    foto: 'fotos/punto-de-anclaje-frente.jpg',
    foto2: 'fotos/punto-de-anclaje-abajo.jpg'
  },
  {
    id: 'anclaje-para-techo-je523003a',
    buscar: 'ancla tejado punto de anclaje trabajo en alturas techos',
    categoria: 'Protección contra caídas',
    tipo: 'Anclajes',
    nombre: 'Anclaje para techo reutilizable',
    descripcion: 'Anclaje de acero en forma de bisagra, que se fija sobre la cumbrera del techo. La argolla sirve para conectar la línea de vida, y se puede retirar y volver a usar.',
    marca: '',
    ancho: '45 mm',
    peso: '1100 g',
    resistencia: '22.2 kN',
    materiales: ['Aleación de acero'],
    normas: ['ANSI Z359.18-2017'],
    aplicaciones: ['Construcción de techos', 'Reparación y mantenimiento de techos', 'Instalación de paneles solares'],
    aviso: 'Debe instalarlo personal capacitado, sobre una estructura que resista la carga. Revisar antes de cada uso y no reutilizar después de una caída.',
    codigo: 'JE523003A',
    paleta: [
      { nombre: 'Dorado', color: '#c2ab62', foto: 'fotos/anclaje-techo-je523003a.jpg' }
    ],
    foto: 'fotos/anclaje-techo-je523003a.jpg'
  },
  {
    id: 'tripode-de-rescate-je900015',
    relacionados: ['arnes-3-puntos-dielectrico', 'linea-de-vida-retractil-srl-2', 'mosqueton-manual-de-acero-je5017'], // salen primero en "Productos relacionados"
    buscar: 'espacios confinados pozo tanque winche malacate izaje tripie trabajo en alturas', // palabras extra para el buscador; no se muestran
    categoria: 'Protección contra caídas',
    tipo: 'Rescate',
    nombre: 'Trípode de rescate con winche',
    descripcion: 'Anclaje portátil para entrar y salir de pozos, tanques y otros espacios confinados. Tiene patas ajustables unidas con cadena, tres puntos de anclaje en la cabeza y winche para bajar o sacar a una persona.',
    marca: 'JECH',
    alto: '1.5 a 2.5 m, ajustable',
    resistencia: ['Trípode: 750 kg, hasta 3 usuarios', 'Winche: 140 kg, 1 usuario'],
    materiales: ['Aleación de aluminio', 'Acero inoxidable'],
    aplicaciones: ['Pozos y alcantarillas', 'Tanques y silos', 'Espacios confinados', 'Rescate'],
    normas: ['EN 795:2012 Tipo B', 'CEN/TS 16415:2013 Tipo B', 'EN 1496:2017 Clase A'],
    aviso: 'Uso por personal capacitado en espacios confinados, con arnés de cuerpo completo. Medir la atmósfera antes de entrar. Fijar las cadenas y revisar el equipo antes de cada uso.',
    codigo: 'JE900015',
    paleta: [
      { nombre: 'Amarillo con negro y rojo', color: 'linear-gradient(90deg,#fdc905 0 34%,#16171a 34% 67%,#ee3f1f 67%)', foto: 'fotos/tripode-de-rescate-je900015.jpg' }
    ],
    foto: 'fotos/tripode-de-rescate-je900015.jpg'
  },
  {
    id: 'cuerda-dinamica-13mm',
    buscar: 'soga mecate cuerda trabajo en alturas escalada rescate',
    categoria: 'Protección contra caídas',
    tipo: 'Cuerdas',
    nombre: 'Cuerda dinámica de 13 mm',
    descripcion: 'Se estira al recibir una carga y absorbe parte de la energía de una caída. Por eso se usa donde la cuerda puede tener que detenerla.',
    marca: '',
    largo: '50 metros',
    grosor: '13 mm',
    aplicaciones: ['Progresión y ascenso', 'Aseguramiento con riesgo de caída', 'Escalada'],
    aviso: 'No usar para suspenderse ni para izar cargas. Revisar antes de cada uso y retirar después de una caída fuerte.',
    codigo: '',
    paleta: [
      { nombre: 'Azul con blanco', color: '#4a55a8', foto: 'fotos/cuerda-dinamica-13mm.jpg' }
    ],
    foto: 'fotos/cuerda-dinamica-13mm.jpg'
  },
  {
    id: 'cuerda-estatica-13mm',
    buscar: 'soga mecate cuerda trabajo en alturas escalada rescate',
    categoria: 'Protección contra caídas',
    tipo: 'Cuerdas',
    nombre: 'Cuerda estática de 13 mm',
    descripcion: 'Se estira muy poco, lo que da un movimiento controlado al subir, bajar o quedar suspendido.',
    marca: '',
    largo: '50 metros',
    grosor: '13 mm',
    aplicaciones: ['Descenso y ascenso por cuerda', 'Trabajo en suspensión', 'Rescate', 'Líneas de vida verticales'],
    aviso: 'No está hecha para absorber una caída. Revisar antes de cada uso.',
    codigo: '',
    paleta: [
      { nombre: 'Naranja', color: '#f08a1c', foto: 'fotos/cuerda-estatica-13mm.jpg' }
    ],
    foto: 'fotos/cuerda-estatica-13mm.jpg'
  },
  {
    id: 'mosqueton-autoblocante-de-aluminio-je525030',
    buscar: 'mosqueton carabinero conector gancho trabajo en alturas',
    categoria: 'Protección contra caídas',
    tipo: 'Mosquetones',
    nombre: 'Mosquetón autoblocante de aluminio',
    descripcion: 'Conector de aluminio con triple bloqueo y cierre automático: al soltarlo se cierra y se asegura solo.',
    marca: 'JECH',
    peso: '92 g',
    apertura: '22 mm',
    resistencia: ['Eje mayor: 23 kN', 'Eje menor: 7 kN', 'Desbloqueado: 15 kN'],
    materiales: ['Aluminio'],
    normas: ['CE EN 362:2004'],
    aplicaciones: ['Conexión de arneses y líneas de vida', 'Puntos de anclaje', 'Trabajo con cuerdas', 'Rescate'],
    aviso: 'Verificar que quede cerrado y bloqueado, y cargarlo a lo largo, no de lado. Revisar antes de cada uso.',
    codigo: 'JE525030',
    paleta: [
      { nombre: 'Plateado con azul', color: 'linear-gradient(90deg,#c3c7ca 50%,#1f7ec4 50%)', foto: 'fotos/mosqueton-aluminio-je525030.jpg' }
    ],
    foto: 'fotos/mosqueton-aluminio-je525030.jpg'
  },
  {
    id: 'mosqueton-manual-de-acero-je5017',
    buscar: 'mosqueton carabinero conector gancho rosca trabajo en alturas',
    categoria: 'Protección contra caídas',
    tipo: 'Mosquetones',
    nombre: 'Mosquetón manual de acero',
    descripcion: 'Conector ovalado de aleación de acero, con seguro de rosca que se cierra a mano.',
    marca: 'JECH',
    peso: '177 g',
    apertura: '19 mm',
    resistencia: ['Eje mayor: 25 kN', 'Eje menor: 15 kN', 'Desbloqueado: 15 kN'],
    materiales: ['Aleación de acero'],
    normas: ['CE EN 362:2004 Clase B'],
    aplicaciones: ['Conexión de arneses y líneas de vida', 'Puntos de anclaje', 'Trabajo con cuerdas', 'Rescate'],
    aviso: 'Enroscar el seguro por completo antes de usarlo, y cargarlo a lo largo, no de lado. Revisar antes de cada uso.',
    codigo: 'JE5017',
    paleta: [
      { nombre: 'Plateado', color: '#c3c9c8', foto: 'fotos/mosqueton-acero-je5017.jpg' }
    ],
    foto: 'fotos/mosqueton-acero-je5017.jpg'
  },
  {
    id: 'traba-de-aluminio-para-cuerda-je510035',
    buscar: 'agarre de cuerda bloqueador mordaza freno rope grab trabajo en alturas',
    categoria: 'Protección contra caídas',
    tipo: 'Trabas para cuerda',
    nombre: 'Traba de aluminio para cuerda',
    descripcion: 'Agarre que se coloca sobre la cuerda y la sujeta con una leva dentada. Se usa junto con cuerda de seguridad y arnés de cuerpo completo.',
    marca: 'JECH',
    cuerda: '9 a 13 mm de diámetro',
    peso: '176 g',
    resistencia: '15 kN',
    materiales: ['Aluminio'],
    // La página del fabricante dice EN 353-2:2002 y 15 kN; la pieza tiene grabado EN 567: pedir el certificado al proveedor.
    // normas: pendiente hasta tener el certificado
    aplicaciones: ['Andamios', 'Mesas elevadoras', 'Plataformas aéreas de trabajo'],
    aviso: 'Colocar con la flecha en la dirección indicada y solo en cuerdas del diámetro señalado. Uso por personal capacitado, según el manual del fabricante. Revisar antes de cada uso.',
    codigo: 'JE510035',
    paleta: [
      { nombre: 'Azul con plateado', color: 'linear-gradient(90deg,#1c7fd0 50%,#bfc2c4 50%)', foto: 'fotos/traba-para-cuerda-je510035.jpg' }
    ],
    foto: 'fotos/traba-para-cuerda-je510035.jpg'
  },
  {
    id: 'candado-de-ascenso-cable-8mm',
    buscar: 'carro anticaidas deslizante freno cable escalera torre linea de vida vertical trabajo en alturas',
    categoria: 'Protección contra caídas',
    tipo: 'Trabas para cable',
    nombre: 'Candado de ascenso para línea de vida vertical',
    descripcion: 'Dispositivo que acompaña al trabajador por un cable de acero al subir o bajar y se bloquea si hay una caída. Incluye amortiguador y mosquetón con seguro de rosca.',
    marca: 'ADELA',
    cable: 'Acero, 8 mm de diámetro',
    resistencia: '15 kN',
    normas: ['CE EN 353-2:2002', 'EN 362:2004 Clase B (mosquetón)'],
    aplicaciones: ['Escaleras fijas', 'Torres y antenas', 'Postes y silos', 'Mantenimiento en altura'],
    aviso: 'Colocar con la flecha UP hacia arriba y solo en cable de 8 mm. Usar con arnés de cuerpo completo. Revisar antes de cada uso y no reutilizar después de una caída.',
    codigo: 'VH-8208S',
    paleta: [
      { nombre: 'Plateado', color: '#a9b0b4', foto: 'fotos/candado-ascenso-cable-8mm.jpg' }
    ],
    foto: 'fotos/candado-ascenso-cable-8mm.jpg'
  },
  {
    id: 'arnes-3-puntos-dielectrico',
    buscar: 'arnes de seguridad cuerpo completo trabajo en alturas argollas anillos faja electrico',
    categoria: 'Protección contra caídas',
    tipo: 'Arneses',
    nombre: 'Arnés para trabajo en altura de 3 puntos dieléctrico',
    descripcion: 'Arnés dieléctrico de cuerpo completo, para trabajos en altura cerca de instalaciones eléctricas. Tiene tres argollas, en la espalda y a cada lado de la cintura, con faja y respaldo acolchados.',
    marca: '',
    tallas: '',
    normas: ['ANSI'],
    aplicaciones: ['Trabajo eléctrico en altura', 'Postes y líneas eléctricas', 'Telecomunicaciones', 'Mantenimiento en altura'],
    aviso: 'Las argollas de los lados son solo para posicionarse, no para detener caídas. No sustituye a los guantes ni al resto del equipo dieléctrico. Revisar el arnés antes de cada uso.',
    codigo: '',
    paleta: [
      { nombre: 'Amarillo con negro', color: 'linear-gradient(90deg,#f7d51d 50%,#17171a 50%)', foto: 'fotos/arnes-3-puntos-dielectrico-frente.jpg', espalda: 'fotos/arnes-3-puntos-dielectrico-espalda.jpg' }
    ],
    foto: 'fotos/arnes-3-puntos-dielectrico-frente.jpg'
  },
  {
    id: 'arnes-4-puntos',
    buscar: 'arnes de seguridad cuerpo completo trabajo en alturas argollas anillos',
    categoria: 'Protección contra caídas',
    tipo: 'Arneses',
    nombre: 'Arnés para trabajo en altura de 4 puntos',
    descripcion: 'Arnés de cuerpo completo cruzado, con cuatro argollas: espalda, pecho y una a cada lado de la cintura. Tiene correas ajustables con hebilla y piernas acolchadas.',
    marca: 'JECH',
    tallas: '',
    normas: ['ANSI Z359.11'],
    aplicaciones: ['Construcción', 'Torres y estructuras', 'Mantenimiento en altura', 'Trabajo de posicionamiento'],
    aviso: 'Las argollas de los lados son solo para posicionarse, no para detener caídas. Revisar el arnés antes de cada uso.',
    codigo: '',
    paleta: [
      { nombre: 'Amarillo con negro', color: 'linear-gradient(90deg,#fbc916 50%,#1d1d1f 50%)', foto: 'fotos/arnes-4-puntos-frente.jpg', espalda: 'fotos/arnes-4-puntos-espalda.jpg' }
    ],
    foto: 'fotos/arnes-4-puntos-frente.jpg'
  },
  {
    id: 'arnes-5-puntos-soporte-lumbar',
    buscar: 'arnes de seguridad cuerpo completo trabajo en alturas argollas anillos faja', // palabras extra para el buscador; no se muestran
    categoria: 'Protección contra caídas',
    tipo: 'Arneses',
    nombre: 'Arnés para trabajo en altura de 5 puntos con soporte lumbar',
    descripcion: 'Arnés de cuerpo completo con cinco argollas: espalda, pecho, abdomen y una a cada lado de la cintura. Tiene faja lumbar, hombros y piernas acolchados, y correas ajustables.',
    marca: '',
    tallas: '',
    normas: ['ANSI'],
    aplicaciones: ['Construcción', 'Torres y estructuras', 'Mantenimiento en altura', 'Trabajo de posicionamiento'],
    aviso: 'Las argollas de los lados son solo para posicionarse, no para detener caídas. Revisar el arnés antes de cada uso.',
    codigo: '',
    paleta: [
      { nombre: 'Rojo con gris y negro', color: 'linear-gradient(90deg,#c62a2c 0 34%,#b9b5c2 34% 67%,#17171a 67%)', foto: 'fotos/arnes-5-puntos-frente.jpg', espalda: 'fotos/arnes-5-puntos-espalda.jpg' }
    ],
    foto: 'fotos/arnes-5-puntos-frente.jpg'
  },
  {
    id: 'mascara-full-face-ffs680',
    buscar: 'mascarilla respirador cara completa rostro completo gases vapores pintura cartuchos filtros silicona', // palabras extra para el buscador; no se muestran
    portada: 'fotos/mascara-full-face-recorte.webp',
    categoria: 'Mascarillas y redecillas',
    tipo: 'Máscaras',
    nombre: 'Máscara full face de silicón',
    descripcion: 'Respirador reutilizable de cara completa, con visor amplio y dos conexiones para filtros o cartuchos. Protege los ojos, la cara y la respiración a la vez.',
    marca: 'Hollysafety',
    tallas: 'M',
    peso: 'Menos de 700 g',
    materiales: ['Silicón', 'Visor de policarbonato'],
    normas: ['CE EN 136:1998 Clase 2'],
    aplicaciones: ['Pintura', 'Manejo de químicos', 'Limpieza industrial', 'Laboratorios', 'Lijado y esmerilado'],
    aviso: 'Elegir el filtro según el contaminante. No usar donde falte oxígeno ni con concentraciones desconocidas. Debe sellar bien en la cara; la barba impide el sello.',
    codigo: 'FFS680 M',
    paleta: [
      { nombre: 'Negro', color: '#1b1c22', foto: 'fotos/mascara-full-face-ffs680-frente.jpg', espalda: 'fotos/mascara-full-face-ffs680-lado.jpg' }
    ],
    foto: 'fotos/mascara-full-face-ffs680-frente.jpg'
  },
  {
    id: 'redecilla-de-nylon-para-cabello',
    fondo: true, // la foto llena el cuadro
    portada: 'fotos/redecilla-recorte.webp',
    buscar: 'redecillas malla red pelo cofia cocina inocuidad',
    categoria: 'Mascarillas y redecillas',
    tipo: 'Redecillas',
    nombre: 'Redecilla de nylon para cabello',
    descripcion: 'Malla liviana con borde elástico que sujeta el cabello para que no caiga sobre alimentos o productos.',
    marca: '',
    tallas: '',
    materiales: ['Malla de nylon', 'Borde elástico'],
    aplicaciones: ['Industria de alimentos', 'Cocinas y restaurantes', 'Laboratorios', 'Hospitales'],
    codigo: '',
    paleta: [
      { nombre: 'Negro', color: '#1d1d1f', foto: 'fotos/redecilla-nylon-negra.jpg' }
    ],
    foto: 'fotos/redecilla-nylon-negra.jpg'
  },
  {
    id: 'sujetadores-de-carga',
    buscar: 'ratchet trinquete matraca faja cincha eslinga amarre carga camion rache', // palabras extra para el buscador; no se muestran
    portada: 'fotos/sujetador-recorte.webp',
    categoria: 'Sujeción de carga',
    tipo: 'Sujetadores de carga',
    nombre: 'Sujetadores de carga',
    descripcion: 'Fajas con trinquete y ganchos para asegurar la carga en camiones y plataformas durante el transporte. Cada color corresponde a una medida.',
    marca: '',
    medidas: ['Naranja: 1.5" x 3 T x 8 m', 'Amarillo: 2" x 5 T x 9 m', 'Verde: 3" x 8 T x 10 m', 'Rojo: 4" x 10 T x 10 m'],
    aplicaciones: ['Transporte en camiones y plataformas', 'Maquinaria y equipos', 'Materiales de construcción', 'Bodegas y logística'],
    aviso: 'Solo para sujetar carga; no usar para izar ni levantar. No pasar la capacidad indicada en la etiqueta y retirar si la faja está cortada o gastada.',
    codigo: '',
    paleta: [
      { nombre: 'Naranja, 1.5" x 3 T x 8 m', color: '#f0822e', foto: 'fotos/sujetadores-de-carga.jpg' },
      { nombre: 'Amarillo, 2" x 5 T x 9 m', color: '#ecd90f', foto: 'fotos/sujetadores-de-carga.jpg' },
      { nombre: 'Verde, 3" x 8 T x 10 m', color: '#0c9a4c', foto: 'fotos/sujetadores-de-carga.jpg' },
      { nombre: 'Rojo, 4" x 10 T x 10 m', color: '#e02a2f', foto: 'fotos/sujetadores-de-carga.jpg' }
    ],
    foto: 'fotos/sujetadores-de-carga.jpg'
  },
  {
    id: 'cono-de-senalizacion',
    buscar: 'cono de seguridad trafico transito vial', // palabras extra para el buscador; no se muestran
    portada: 'fotos/conos-recorte.webp',
    categoria: 'Señalización vial',
    tipo: 'Conos',
    nombre: 'Conos de señalización',
    descripcion: 'Conos naranja con cinta reflectiva blanca para delimitar áreas de trabajo, desviar el tránsito y advertir peligros. El de 36" lleva doble cinta. El de 28" viene con base negra o naranja.',
    marca: '',
    alto: '18", 28" y 36" (45, 70 y 90 cm aprox.)',
    materiales: ['PVC flexible', 'Cinta reflectiva'],
    aplicaciones: ['Obras y reparaciones en la vía', 'Desvíos de tránsito', 'Estacionamientos', 'Áreas de carga', 'Emergencias'],
    aviso: 'De noche o en vías rápidas, usar conos de 28" o más.',
    codigo: '',
    paleta: [
      { nombre: 'Naranja', color: '#ff5a0a', foto: 'fotos/conos-senalizacion.jpg' }
    ],
    foto: 'fotos/conos-senalizacion.jpg'
  },
  {
    id: 'vinil-reflectivo-dm8900',
    buscar: 'lamina reflectante adhesiva cinta rollo rotulos senales de transito grado platino', // palabras extra para el buscador; no se muestran
    categoria: 'Señalización vial',
    tipo: 'Vinil reflectivo',
    nombre: 'Vinil reflectivo prismático',
    descripcion: 'Lámina autoadhesiva de grado platino, muy reflectiva y resistente a la intemperie. Para señales de tránsito que deben durar años a la vista.',
    marca: 'DM',
    largo: 'Rollo de 45.7 m',
    ancho: '0.61 m y 1.22 m',
    durabilidad: '10 años',
    materiales: ['Capa superficial de PMMA', 'Microprismas en celdas selladas'],
    aplicaciones: ['Señales de tránsito de alta velocidad', 'Señales de tránsito permanentes', 'Señales de intersección'],
    trabajo: 'Serigrafía, troquelado e impresión digital',
    normas: ['ASTM D4956 Tipo XI', 'ETA', 'AS/NZS 1906.1:2017 Clase 1100', 'KS A3507 Tipo 11', 'Fabricante con ISO 9001, ISO 14001 e ISO 45001'],
    codigo: 'DM8900',
    paleta: [
      { nombre: 'Blanco', color: '#f4f4f2', foto: 'fotos/vinil-dm8900-blanco.jpg' },
      { nombre: 'Amarillo', color: '#fdb913', foto: 'fotos/vinil-dm8900-grupo.jpg' },
      { nombre: 'Naranja', color: '#ff7a00', foto: 'fotos/vinil-dm8900-naranja.jpg' },
      { nombre: 'Rojo', color: '#c8140c', foto: 'fotos/vinil-dm8900-rojo.jpg' },
      { nombre: 'Verde', color: '#00694e', foto: 'fotos/vinil-dm8900-grupo.jpg' },
      { nombre: 'Azul', color: '#2b3990', foto: 'fotos/vinil-dm8900-grupo.jpg' },
      { nombre: 'Marrón', color: '#4a2418', foto: 'fotos/vinil-dm8900-grupo.jpg' },
      { nombre: 'Verde amarillo fluorescente', color: '#e6f21a', foto: 'fotos/vinil-dm8900-grupo.jpg' },
      { nombre: 'Naranja fluorescente', color: '#ff5414', foto: 'fotos/vinil-dm8900-grupo.jpg' }
    ],
    foto: 'fotos/vinil-dm8900-grupo.jpg'
  },
  {
    id: 'cintas-de-precaucion',
    buscar: 'cinta peligro amarilla roja barricada delimitar acordonar', // palabras extra para el buscador; no se muestran
    categoria: 'Señalización vial',
    tipo: 'Cintas',
    nombre: 'Cintas de precaución',
    descripcion: 'Cinta plástica impresa para cercar un área y advertir a las personas. La amarilla dice PRECAUCIÓN y la roja dice PELIGRO.',
    marca: '',
    ancho: '3 pulgadas',
    largo: 'Rollo de 300 metros',
    materiales: ['Plástico'],
    aplicaciones: ['Zonas de construcción', 'Excavaciones', 'Mantenimiento y pisos mojados', 'Emergencias', 'Control de acceso'],
    aviso: 'Solo advierte; no detiene a una persona ni a un vehículo.',
    codigo: '',
    paleta: [
      { nombre: 'Amarillo, PRECAUCIÓN', color: '#f0ee1c', foto: 'fotos/cintas-de-precaucion.jpg' },
      { nombre: 'Rojo, PELIGRO', color: '#ee2f45', foto: 'fotos/cintas-de-precaucion.jpg' }
    ],
    foto: 'fotos/cintas-de-precaucion.jpg'
  },
  {
    id: 'malla-de-seguridad',
    buscar: 'red naranja cerco delimitar cercado plastica rollo', // palabras extra para el buscador; no se muestran
    categoria: 'Señalización vial',
    tipo: 'Mallas',
    nombre: 'Malla de seguridad',
    descripcion: 'Malla plástica naranja en rollo para cercar y hacer visible un área de trabajo o de riesgo. Es liviana, se corta a la medida y se puede volver a usar.',
    marca: '',
    materiales: ['Plástico'],
    aplicaciones: ['Zonas de construcción', 'Excavaciones y zanjas', 'Obras en la vía', 'Eventos y control de acceso'],
    aviso: 'Solo delimita y advierte; no sirve para detener caídas de personas ni vehículos.',
    codigo: '',
    paleta: [
      { nombre: 'Naranja', color: '#ee5a12', foto: 'fotos/malla-de-seguridad.jpg' }
    ],
    foto: 'fotos/malla-de-seguridad.jpg'
  },
  {
    id: 'senal-piso-mojado',
    buscar: 'rotulo caballete aviso caution wet floor cuidado limpieza', // palabras extra para el buscador; no se muestran
    categoria: 'Señalización vial',
    tipo: 'Avisos de piso',
    nombre: 'Señal de piso mojado',
    descripcion: 'Caballete plástico plegable con el aviso "Cuidado, piso mojado" en español e inglés. Tiene asa para llevarlo y se guarda plano.',
    marca: '',
    materiales: ['Plástico'],
    aplicaciones: ['Limpieza y mantenimiento', 'Supermercados y tiendas', 'Hospitales y clínicas', 'Oficinas y escuelas', 'Plantas y bodegas'],
    codigo: '',
    paleta: [
      { nombre: 'Amarillo', color: '#fbd008', foto: 'fotos/senal-piso-mojado-frente.jpg', espalda: 'fotos/senal-piso-mojado-abierta.jpg' }
    ],
    foto: 'fotos/senal-piso-mojado-frente.jpg'
  },
  {
    id: 'bastones-luminicos',
    buscar: 'baston luminoso linterna varita transito parqueo senalizacion nocturna luz', // palabras extra para el buscador; no se muestran
    categoria: 'Señalización vial',
    tipo: 'Bastones lumínicos',
    nombre: 'Bastones lumínicos',
    descripcion: 'Bastón con luz para dirigir vehículos y personas de noche o con poca visibilidad. Tiene mango antideslizante y correa para la muñeca.',
    marca: '',
    aplicaciones: ['Control de tránsito', 'Estacionamientos', 'Obras nocturnas en la vía', 'Seguridad y vigilancia', 'Eventos y emergencias'],
    codigo: '',
    paleta: [
      { nombre: 'Naranja', color: '#ff5a1f', foto: 'fotos/bastones-luminicos.jpg' },
      { nombre: 'Blanco', color: '#f3e6df', foto: 'fotos/bastones-luminicos.jpg' }
    ],
    foto: 'fotos/bastones-luminicos.jpg'
  },
  {
    id: 'pertiga-flexible-con-banderola',
    buscar: 'antena bandera buggy whip mina camion camioneta vehiculo minero pertigas', // palabras extra para el buscador; no se muestran
    categoria: 'Señalización vial',
    tipo: 'Pértigas',
    nombre: 'Pértiga flexible con banderola',
    descripcion: 'Vara flexible con banderola naranja y cinta reflectiva en X. Se monta en el vehículo para que otros conductores lo vean desde lejos, sobre todo donde circula maquinaria grande.',
    marca: '',
    largo: '6, 8 y 12 pies (1.8, 2.4 y 3.7 m aprox.)',
    aplicaciones: ['Minas y canteras', 'Camionetas y vehículos livianos', 'Maquinaria pesada', 'Proyectos de construcción'],
    codigo: '',
    paleta: [
      { nombre: 'Naranja con cinta verde amarilla', color: 'linear-gradient(90deg,#ff5a45 50%,#b9c400 50%)', foto: 'fotos/pertiga-banderola.jpg' }
    ],
    foto: 'fotos/pertiga-banderola.jpg',
    foto2: 'fotos/pertiga-banderola-detalle.jpg'
  },
  {
    id: 'barrera-de-senalizacion',
    buscar: 'barrera vial plastica new jersey muro maletin trafico transito', // palabras extra para el buscador; no se muestran
    categoria: 'Señalización vial',
    tipo: 'Barreras',
    nombre: 'Barrera de señalización para carretera',
    descripcion: 'Barrera plástica de color vivo para cerrar el paso, separar carriles y encauzar el tránsito. Las piezas se enganchan por los extremos para formar una línea continua.',
    marca: '',
    materiales: ['Plástico'],
    aplicaciones: ['Obras en carretera', 'Cierre y desvío de carriles', 'Zonas de construcción', 'Estacionamientos', 'Control de acceso en eventos'],
    aviso: 'Sirve para señalizar y encauzar. No sustituye a una barrera de contención de concreto o metal.',
    codigo: '',
    paleta: [
      { nombre: 'Rojo', color: '#ee3338', foto: 'fotos/barrera-vial-roja.jpg' }
    ],
    foto: 'fotos/barrera-vial-roja.jpg'
  },
  {
    id: 'barril-plastico',
    buscar: 'barril vial trafico transito canalizador tambor', // palabras extra para el buscador; no se muestran
    categoria: 'Señalización vial',
    tipo: 'Barriles',
    nombre: 'Barril plástico de señalización',
    descripcion: 'Barril naranja de gran tamaño con tres cintas reflectivas blancas, para canalizar el tránsito y separar carriles. Se ve mejor de lejos que un cono y tiene asa para moverlo.',
    marca: '',
    materiales: ['Plástico', 'Cinta reflectiva'],
    aplicaciones: ['Obras en carretera', 'Cierre y desvío de carriles', 'Zonas de construcción', 'Estacionamientos'],
    codigo: '',
    paleta: [
      { nombre: 'Naranja', color: '#ff4a0d', foto: 'fotos/barril-senalizacion.jpg' }
    ],
    foto: 'fotos/barril-senalizacion.jpg'
  }
];

// Productos destacados: el carrusel que sale en el catálogo después de dos filas de productos.
// Para agregar o cambiar uno: poner el id del producto, el título corto y la foto de ambiente (mejor horizontal).
const DESTACADOS = [
  { id: 'tripode-de-rescate-je900015', titulo: 'Trípode de rescate', imagen: 'fotos/espacio-confinado.jpg', posicion: '42% 60%' },
  { id: 'protector-auditivo-em-5007e', titulo: 'Protector auditivo', imagen: 'fotos/protector-auditivo-en-obra.jpg', posicion: '38% 50%' },
  // los dos siguientes son provisionales, con fotos del inicio
  { id: 'linea-de-vida-retractil-srl-2', titulo: 'Línea de vida retráctil', imagen: 'fotos/trabajo-en-altura.jpg', posicion: '50% 20%' },
  { id: 'barrera-de-senalizacion', titulo: 'Barrera de señalización', imagen: 'fotos/obra-en-la-via.jpg', posicion: '42% 60%' }
];
