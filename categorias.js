// Categorías del juego. Cada categoría tiene:
//   id, emoji, nombre, frase (cómo lo dice la voz), alias (cómo se la puede elegir hablando), chicos (si entra en "para chicos")
//   palabras: una por línea "PALABRA[/OTRA FORMA]: pista para los chicos", o varias sin pista separadas por coma.
// Si alguien dice una palabra que no está en la lista pero empieza con la letra, el juego la acepta
// y los demás pueden decir "no vale" para anularla.
window.CATEGORIAS = [
{ id: 'animales', emoji: '🐾', nombre: 'Animales', frase: 'un animal', alias: 'animal,animales,bicho,bichos', chicos: true, palabras: `
ABEJA: Zumba y hace miel
ARAÑA: Tiene ocho patas y teje su tela
ÁGUILA: Pájaro grande que vuela muy alto
ARDILLA: Animalito de cola peluda que junta nueces
AVESTRUZ: Pájaro enorme que corre rápido y no vuela
BALLENA: El animal más grande del mar
BÚHO: Pájaro de la noche con ojos enormes
BURRO: Parecido al caballo, con orejas largas, hace i-á
BÚFALO: Toro salvaje con cuernos grandes
CABALLO: Relincha y se puede montar
CONEJO: Tiene orejas largas y come zanahorias
CANGURO: Salta y lleva a su bebé en una bolsa
CABRA: Hace beee y tiene barbita
CERDO/CHANCHO: Hace oink oink y se revuelca en el barro
COCODRILO: Vive en el río y tiene muchos dientes
CEBRA: Caballo con rayas blancas y negras
CARACOL: Lleva su casita en la espalda
CAMELLO: Tiene jorobas y vive en el desierto
DELFÍN: Vive en el mar, es muy inteligente y salta
DINOSAURIO: Animal gigante de hace muchísimo tiempo
DROMEDARIO: Camello de una sola joroba
ELEFANTE: Animal enorme con trompa
ERIZO: Animalito con pinches en la espalda
ESCARABAJO: Bichito con caparazón duro y brillante
FOCA: Vive en el mar y aplaude con las aletas
FLAMENCO: Pájaro rosado que se para en una pata
GATO: Hace miau
GALLINA: Pone huevos y hace coc coc
GALLO: Canta quiquiriquí a la mañana
GORILA: El mono más grande y fuerte
GUSANO: Es largo, finito y vive en la tierra
GIRAFA/JIRAFA: Tiene el cuello larguísimo
HIPOPÓTAMO: Animal enorme y gordo que vive en el río
HORMIGA: Bichito chiquito que trabaja en equipo
HÁMSTER: Mascota chiquita que corre en una ruedita
HIENA: Animal que parece que se ríe
IGUANA: Lagarto verde con cresta
IMPALA: Antílope que salta muy alto en África
JIRAFA: Tiene el cuello larguísimo
JABALÍ: Chancho salvaje con colmillos
JAGUAR/YAGUARETÉ: Felino manchado de la selva
KOALA: Animalito gris que abraza los árboles
KIWI: Pájaro de Nueva Zelanda que no vuela
LEÓN: El rey de la selva
LORO: Pájaro de colores que repite lo que decís
LOBO: Aúlla a la luna
LECHUZA: Pájaro de la noche que gira la cabeza
LAGARTIJA: Animalito que toma sol en las paredes
LANGOSTA: Bicho del mar con pinzas, colorado
MONO: Trepa los árboles y come bananas
MARIPOSA: Bichito con alas de colores
MOSCA: Bichito molesto que zumba en la cocina
MOSQUITO: Zumba y pica de noche
MURCIÉLAGO: Vuela de noche y duerme cabeza abajo
MEDUSA: Animal del mar transparente que pica
NUTRIA: Nada en el río y tiene bigotes
ÑANDÚ: Pájaro grande del campo que corre y no vuela
OSO: Grandote y peludo, duerme todo el invierno
OVEJA: Hace beee y nos da lana
ORCA: Ballena blanca y negra
OCA: Parecida al pato, más grande
ORUGA: Gusanito que después se convierte en mariposa
PERRO: Hace guau guau
PATO: Hace cuac y nada en la laguna
PINGÜINO: Pájaro de traje que vive en el frío
PEZ: Vive en el agua y nada con aletas
PULPO: Animal del mar con ocho tentáculos
PANTERA: Felino negro de la selva
PALOMA: Pájaro gris que anda por las plazas
PUMA: Felino de las montañas
PAVO: Pájaro grande con una cola como abanico
RANA: Salta y hace croac
RATÓN: Chiquito y come queso
RINOCERONTE: Tiene un cuerno en la nariz
RENO: Tira del trineo de Papá Noel
SAPO: Primo de la rana, más gordito
SERPIENTE/VÍBORA: Animal largo sin patas que se arrastra
SALTAMONTES: Bichito verde que salta muchísimo
SURICATA: Animalito que se para en dos patas a vigilar
TIGRE: Felino naranja con rayas negras
TORTUGA: Camina lento y lleva su casa
TIBURÓN: Pez grande con muchos dientes
TORO: Tiene cuernos y es el papá de los terneros
TERO: Pájaro del campo que grita y cuida su nido
TUCÁN: Pájaro con un pico enorme de colores
URRACA: Pájaro blanco y negro que roba cosas que brillan
UNICORNIO: Caballo mágico con un cuerno
VACA: Hace muuu y nos da leche
VAQUITA DE SAN ANTONIO/VAQUITA: Bichito rojo con lunares negros
VENADO: Ciervo con cuernos como ramas
YACARÉ: Parecido al cocodrilo, vive en el norte
YEGUA: La mamá caballo
ZORRO: Astuto, con cola peluda
ZORRINO: Tiene una raya blanca y larga olor feo
ALCE, ALBATROS, ANACONDA, ANGUILA, ANTÍLOPE, ARMADILLO, ATÚN, BAGRE, BISONTE, BOA, BONITO, CABALLITO DE MAR, CACATÚA, CALAMAR, CAMALEÓN, CANARIO, CARACOL, CARPINCHO, CASTOR, CENTOLLA, CHINCHILLA, CHITA, CIERVO, CIGÜEÑA, CISNE, COBRA, CÓNDOR, CORDERO, CORMORÁN, COYOTE, CUERVO, CUIS, DORADO, DRAGÓN DE KOMODO, ESCORPIÓN, ESTRELLA DE MAR, FAISÁN, GACELA, GANSO, GARZA, GAVIOTA, GUACAMAYO, GUEPARDO, GUANACO, GRILLO, HALCÓN, HORNERO, HURÓN, JAIBA, JIRAFA, KANGURO, LANGOSTINO, LEOPARDO, LIEBRE, LINCE, LLAMA, LOMBRIZ, MANATÍ, MAPACHE, MANTARRAYA, MARMOTA, MERLUZA, MOFETA, MORSA, MULA, NARVAL, OCELOTE, ORANGUTÁN, ORNITORRINCO, OSO HORMIGUERO, OSO PANDA, PANDA, PAVO REAL, PECARÍ, PEREZOSO, PERDIZ, PEJERREY, PETIRROJO, PIRAÑA, PICAFLOR, COLIBRÍ, PIOJO, POLLO, POTRO, PULGA, QUIRQUINCHO, QUETZAL, RAYA, RATA, SALAMANDRA, SALMÓN, SARDINA, TAPIR, TARÁNTULA, TERNERO, TOPO, TRUCHA, TÁBANO, VICUÑA, VISÓN, YAK, ZORZAL, ZANCUDO, AVISPA, ABEJORRO, BABOSA, CIEMPIÉS, CUCARACHA, LIBÉLULA, LUCIÉRNAGA, POLILLA, TERMITA, CHIMPANCÉ, GORRIÓN, BENTEVEO, CALANDRIA, CARANCHO, CHAJÁ, MARA, VIZCACHA, COATÍ, TATÚ, LOBO MARINO, ELEFANTE MARINO, BALLENA FRANCA, MOJARRA, SURUBÍ, TIBURÓN BLANCO, BALLENATO, CACHORRO, GATITO, PERRITO, OSITO
`},
{ id: 'frutas', emoji: '🍓', nombre: 'Frutas', frase: 'una fruta', alias: 'fruta,frutas', chicos: true, palabras: `
ANANÁ/PIÑA: Tiene una corona de hojas y es amarillo por dentro
ARÁNDANO: Bolita azul chiquita
BANANA: Amarilla y larga, la comen los monos
CEREZA: Chiquita, roja y vienen de a dos
CIRUELA: Morada por fuera y jugosa
COCO: Duro y peludo por fuera, blanco por dentro
DAMASCO: Naranjita y suave, parecida al durazno
DURAZNO: Tiene pelusita y un carozo grande
FRUTILLA/FRESA: Roja con semillitas
FRAMBUESA: Roja, chiquita y parece hecha de bolitas
GRANADA: Por dentro tiene muchas semillitas rojas
GUAYABA: Fruta tropical rosada por dentro
HIGO: Morado por fuera y lleno de semillitas
KIWI: Verde por dentro y peludito por fuera
LIMÓN: Amarillo y muy ácido
LIMA: Como un limón pero verde
MANZANA: Roja o verde, la del cuento de Blancanieves
MANDARINA: Naranja chiquita que se pela fácil
MANGO: Fruta tropical amarilla y muy dulce
MELÓN: Grande, por dentro es naranja o verde clarito
MORA: Negrita, crece en arbustos con espinas
NARANJA: Fruta y color al mismo tiempo
NÍSPERO: Fruta naranja con carozos grandes
PERA: Verde o amarilla, con forma de gota
PAPAYA/MAMÓN: Fruta tropical naranja con semillas negras
POMELO: Como una naranja grande y amarga
PALTA/AGUACATE: Verde, cremosa, va en las tostadas
SANDÍA: Grande, verde por fuera y roja por dentro
TOMATE: Rojo, va en la ensalada (¡también es una fruta!)
UVA: Chiquita y viene en racimo
ACEROLA, AÇAÍ, ALBARICOQUE, BERGAMOTA, CARAMBOLA, CAQUI, CHIRIMOYA, CLEMENTINA, DÁTIL, FEIJOA, GROSELLA, GUINDA, KUMQUAT, LICHI, MANGOSTÁN, MARACUYÁ, MEMBRILLO, MBURUCUYÁ, NARANJILLA, NECTARINA, PELÓN, PITAHAYA, QUINOTO, TAMARINDO, TUNA, UVA PASA, ZARZAMORA, ACEITUNA
`},
{ id: 'verduras', emoji: '🥕', nombre: 'Verduras', frase: 'una verdura', alias: 'verdura,verduras,hortaliza,hortalizas,vegetal,vegetales', chicos: false, palabras: `
ACELGA: Hoja verde grande, va en las tartas
APIO: Tiene tallos largos y crocantes
ARVEJA: Bolitas verdes que vienen en una vaina
BERENJENA: Violeta por fuera, blanca por dentro
BRÓCOLI: Parece un arbolito verde
BATATA: Parecida a la papa, pero dulce y naranja
CEBOLLA: Te hace llorar cuando la cortás
CHOCLO/MAÍZ: Tiene granitos amarillos
CALABAZA: Grande y naranja, la de Halloween
COLIFLOR: Parece un arbolito blanco
ESPINACA: Hoja verde que comía Popeye
ESPÁRRAGO: Tallo verde y finito
LECHUGA: La hoja verde de la ensalada
NABO: Raíz blanca y redonda
PAPA: Con ella se hacen las papas fritas
PEPINO: Largo, verde y fresquito
PIMIENTO/MORRÓN: Rojo, verde o amarillo, hueco por dentro
PEREJIL: Hojitas verdes para dar sabor
REPOLLO: Bola grande de hojas
RABANITO/RÁBANO: Bolita roja y picante
REMOLACHA: Pinta todo de violeta
TOMATE: Rojo, va en la ensalada
ZANAHORIA: Naranja, la comen los conejos
ZAPALLO: Grande y naranja por dentro
ZAPALLITO: Verde y redondito
AJO, ALCAUCIL, ALCACHOFA, ACHICORIA, AJÍ, ALBAHACA, BERRO, BROTE DE SOJA, CEBOLLÍN, CEBOLLA DE VERDEO, CHAUCHA, ENDIVIA, ESCAROLA, GARBANZO, HABA, HINOJO, JENGIBRE, KALE, LENTEJA, MANDIOCA, MORRÓN, ÑAME, OLLUCO, POROTO, PUERRO, RADICHETA, RÚCULA, SOJA, ZUCCHINI, ZUQUINI
`},
{ id: 'comidas', emoji: '🍕', nombre: 'Comidas', frase: 'una comida', alias: 'comida,comidas,algo para comer,plato', chicos: true, palabras: `
ASADO: Carne a la parrilla del domingo
ALFAJOR: Dos galletitas con dulce de leche en el medio
ARROZ: Granitos blancos que se hierven
BUDÍN: Torta alargada para la merienda
BIFE: Pedazo de carne a la plancha
CHOCOLATE: Golosina marrón y dulce
CARAMELO: Golosina que se chupa
CHURRO: Masa frita y larga con azúcar
CROISSANT/MEDIALUNA: Masita en forma de luna para el desayuno
DULCE DE LECHE: Lo untás en el pan, ¡re argentino!
EMPANADA: Masa rellena con carne o jamón y queso
ENSALADA: Mezcla de lechuga y tomate
FIDEOS: Pasta larga o cortita con salsa
FLAN: Postre que tiembla, con caramelo
GALLETITA: Las comés en la merienda con leche
GUISO: Comida calentita en olla para el invierno
HELADO: Postre frío que se derrite
HAMBURGUESA: Carne redonda adentro de un pan
HUEVO: Lo pone la gallina, frito o duro
JAMÓN: Fiambre rosado para el sándwich
LASAÑA: Capas de pasta con salsa y queso
LOCRO: Guiso del 25 de mayo
MILANESA: Carne empanada, ¡con puré es lo más!
MERMELADA: Dulce de frutas para untar
NOQUIS/ÑOQUIS: Pasta de papa que se come el 29
OMELETTE/TORTILLA: Huevos batidos en la sartén
PIZZA: Masa redonda con salsa y queso
PAN: Lo compramos en la panadería
PANQUEQUE: Finito, redondo y con dulce de leche
POCHOCLO: Lo comés en el cine
PURÉ: Papas aplastadas cremosas
POLLO: Pollo al horno con papas
QUESO: Amarillo, lo comen los ratones
RAVIOLES: Cuadraditos de pasta rellenos
SÁNDWICH/SANGUCHE: Pan con jamón y queso adentro
SOPA: Se toma con cuchara, calentita
SALCHICHA: Va en el pancho
TORTA: La de los cumpleaños con velitas
TARTA: Masa con relleno de verdura
TOSTADA: Pan dorado para el desayuno
TALLARINES: Fideos largos
YOGUR: Postre de leche con cuchara
ALMÓNDIGA/ALBÓNDIGA, ARROZ CON LECHE, BAGEL, BIZCOCHUELO, BOMBÓN, BROWNIE, BURRITO, BUÑUELO, CANELONES, CHIPÁ, CHORIPÁN, CHORIZO, COPOS, CUPCAKE, CHOCOTORTA, DONA, ESCABECHE, ESTOFADO, FACTURA, FAINÁ, FIDEOS, FRITO, FRANUI, GOMITAS, GELATINA, GRISINES, HUMITA, HOT DOG, KETCHUP, LENTEJAS, LECHE, MANÍ, MATAMBRE, MASITAS, MAYONESA, MEDIALUNAS, MOSTAZA, MOLLEJAS, MOUSSE, NACHOS, ÑOQUI, OMELETTE, PANCHO, PAELLA, PASTAFROLA, PASTEL DE PAPA, PEBETE, PICADA, PIONONO, PIZZETA, POSTRE, PROVOLETA, QUESADILLA, RISOTTO, ROGEL, ROSCA, ROSQUITA, RABAS, SALAME, SORRENTINOS, SUSHI, SUPREMA, TACO, TAMAL, TALLARÍN, TIRAMISÚ, TOSTADO, TURRÓN, VITEL TONÉ, WAFLE, WAFFLE, YOGURT, ZAPALLITOS RELLENOS
`},
{ id: 'colores', emoji: '🎨', nombre: 'Colores', frase: 'un color', alias: 'color,colores', chicos: true, palabras: `
AMARILLO: El color del sol y de la banana
AZUL: El color del cielo y del mar
AMATISTA: Violeta clarito como una piedra preciosa
BLANCO: El color de la nieve y de la leche
BORDÓ: Rojo oscuro, como el vino
BEIGE: Color clarito como la arena
CELESTE: Color de la bandera argentina con el blanco
CORAL: Rosado anaranjado como en el fondo del mar
DORADO: El color del oro y de las medallas del primer puesto
FUCSIA: Rosa fuertísimo
GRIS: El color de las nubes de tormenta
GRANATE: Rojo oscuro
LILA: Violeta clarito
MARRÓN: El color del chocolate
MAGENTA: Rosa violeta muy fuerte
NARANJA: El color de la mandarina
NEGRO: El color de la noche
OCRE: Amarillo tirando a marrón
PLATEADO: El color de la plata y de las medallas del segundo puesto
ROJO: El color de la frutilla y del semáforo para frenar
ROSA/ROSADO: El color del chicle y de los flamencos
TURQUESA: Entre verde y celeste, como el mar del Caribe
VERDE: El color del pasto
VIOLETA: El color de la berenjena
AGUAMARINA, AÑIL, ARENA, BERMELLÓN, BRONCE, CARMESÍ, CAFÉ, CREMA, CIAN, CARMÍN, CHOCOLATE, ESMERALDA, ÍNDIGO, JADE, LAVANDA, LIMA, MALVA, MOSTAZA, MORADO, NÁCAR, OLIVA, ORO, PLATA, PÚRPURA, PERLA, SALMÓN, SEPIA, TERRACOTA, TIERRA, UVA, VERDE AGUA, VINO, ZAFIRO
`},
{ id: 'cuerpo', emoji: '🦵', nombre: 'Partes del cuerpo', frase: 'una parte del cuerpo', alias: 'cuerpo,parte del cuerpo,partes del cuerpo', chicos: true, palabras: `
BRAZO: Lo usás para abrazar
BOCA: Con ella comés y hablás
BARRIGA/PANZA: Ahí va la comida que comés
CABEZA: Ahí tenés el pelo
CODO: Está en la mitad del brazo y se dobla
CORAZÓN: Late en tu pecho, pum pum
CUELLO: Une la cabeza con el cuerpo
CEJA: Pelitos arriba de los ojos
CADERA: Donde apoyás las manos cuando estás enojado
DEDO: Tenés cinco en cada mano
DIENTE: Lo cepillás después de comer
ESPALDA: Está atrás, del otro lado de la panza
ESTÓMAGO: Ahí va la comida
FRENTE: Arriba de los ojos, abajo del pelo
GARGANTA: Te duele cuando estás resfriado
HOMBRO: Donde se te sube un nene a caballito
HUESO: Duro, adentro del cuerpo
LABIO: Con ellos das besos
LENGUA: Con ella sentís los sabores
MANO: Con ella agarrás las cosas
MEJILLA/CACHETE: Donde te dan un beso
MUÑECA: Donde va el reloj
NARIZ: Con ella olés
NUCA: Atrás del cuello
OJO: Con ellos ves
OREJA: Con ellas escuchás
OMBLIGO: Un agujerito en la panza
PIE: Con ellos caminás
PIERNA: Con ellas corrés
PELO: Te lo peinás a la mañana
PESTAÑA: Pelitos que rodean los ojos
PULGAR: El dedo gordo de la mano
RODILLA: Te raspás cuando te caés
TALÓN: La parte de atrás del pie
TOBILLO: Une el pie con la pierna
UÑA: En la punta de cada dedo
ANTEBRAZO, AXILA, CEREBRO, COSTILLA, COLUMNA, CRÁNEO, CINTURA, DEDO GORDO, ENCÍA, ESQUELETO, FALANGE, GLÚTEO, HÍGADO, INTESTINO, MANDÍBULA, MENTÓN, MUSLO, MÚSCULO, NUDILLO, PALMA, PANTORRILLA, PÁRPADO, PECHO, PIEL, PULMÓN, RIÑÓN, SANGRE, SIEN, TRASERO, TOBILLO, UÑA, VENA, VIENTRE, YEMA
`},
{ id: 'ropa', emoji: '👕', nombre: 'Ropa', frase: 'algo de ropa', alias: 'ropa,prenda,prendas,vestimenta', chicos: true, palabras: `
ABRIGO/CAMPERA: Te lo ponés cuando hace frío
BUFANDA: Va en el cuello en invierno
BOTA: Zapato alto para la lluvia
BUZO: Abrigado y de manga larga
BERMUDA: Pantalón cortito para el verano
CAMISETA/REMERA: La usás en verano, de manga corta
CAMISA: Tiene botones y cuello
CALZONCILLO: Ropa interior de los varones
CHOMBA: Remera con cuello y botoncitos
CINTURÓN: Sostiene el pantalón
CORBATA: La usa papá en el cuello para ir de traje
GORRO/GORRA: Va en la cabeza
GUANTE: Abrigo para las manos
JEAN: Pantalón azul de tela dura
MEDIA: Va adentro del zapato
MALLA: La usás en la pileta
OJOTAS: Las usás en la playa
PANTALÓN: Tiene dos piernas
PIJAMA: Lo usás para dormir
POLLERA: La usan las nenas, sin piernas como el pantalón
SACO: Abrigo con botones
SOMBRERO: Va en la cabeza, como el del mago
SHORT: Pantaloncito corto
VESTIDO: Lo usan las princesas
ZAPATO/ZAPATILLA: Va en los pies
ANTEOJOS, BABERO, BATA, BIKINI, BLUSA, BOINA, BOMBACHA, BOTINES, CAPA, CAPUCHA, CARDIGAN, CHALECO, CHAQUETA, CHANCLETA, CHAL, CORPIÑO, DELANTAL, ESCARPÍN, ESMOQUIN, FALDA, GABARDINA, IMPERMEABLE, JARDINERO, JOGGING, KIMONO, LEGGINS, MAMELUCO, MOCASÍN, MONO, MUSCULOSA, OVEROL, PANTUFLA, PAÑUELO, PARKA, PILOTO, PONCHO, POLAR, RUANA, SANDALIA, SUÉTER, SWEATER, TAPADO, TOP, TRAJE, TÚNICA, UNIFORME, VINCHA, ZUECO
`},
{ id: 'casa', emoji: '🏠', nombre: 'Cosas de la casa', frase: 'algo que hay en la casa', alias: 'casa,cosas de la casa,algo de la casa,objeto,objetos,cosa,cosas', chicos: true, palabras: `
ALMOHADA: Ahí apoyás la cabeza para dormir
ALFOMBRA: Está en el piso y es suave
ARMARIO/ROPERO: Ahí guardás la ropa
BAÑERA: Te bañás adentro de ella
BALDE: Para cargar agua
CAMA: Ahí dormís a la noche
COLCHÓN: Está arriba de la cama, blandito
CUCHARA: Con ella tomás la sopa
CUCHILLO: Sirve para cortar la comida
CORTINA: Tapa la ventana
COCINA: Ahí se prepara la comida
COMPUTADORA: Sirve para trabajar o jugar con la pantalla
DUCHA: El agua cae desde arriba para bañarte
ESCOBA: Sirve para barrer el piso
ESPEJO: Te muestra tu propia cara
ESCALERA: Sirve para subir, escalón por escalón
FREEZER: Ahí se guarda el helado
FOCO/LÁMPARA: Da luz
FRAZADA/MANTA: Te tapa a la noche
GRIFO/CANILLA: Por ahí sale el agua
HELADERA: Ahí se guarda la comida fría
HORNO: Ahí se cocina la torta
INODORO: Está en el baño, ¡para hacer pis!
JABÓN: Para lavarse las manos
LLAVE: Abre la puerta
LAVARROPAS: Lava la ropa dando vueltas
MESA: Ahí comemos todos juntos
MICROONDAS: Calienta la comida en un ratito
OLLA: Para cocinar el guiso
PUERTA: Por ahí entrás a la casa
PLATO: Ahí servís la comida
PEINE: Para peinarte
RELOJ: Te dice la hora
SILLA: Te sentás en ella
SILLÓN/SOFÁ: Ahí se sienta toda la familia a ver la tele
SARTÉN: Ahí se fríen los huevos
TELEVISOR/TELE: Ahí mirás dibujitos
TAZA: Ahí tomás la leche
TENEDOR: Tiene dientes para pinchar la comida
TOALLA: Te secás después de bañarte
VASO: Ahí tomás agua
VENTANA: Por ahí entra la luz
VELA: La soplás en la torta
ABRELATAS, ADORNO, ALMOHADÓN, ASPIRADORA, BANQUETA, BIBLIOTECA, BOTELLA, BOTIQUÍN, BOMBILLA, CAJÓN, CAFETERA, CANASTA, CEPILLO, CEPILLO DE DIENTES, CUADRO, CUBIERTOS, CENICERO, CORTINA, DESPERTADOR, ESPUMADERA, ESPONJA, ESTUFA, ESTANTE, FUENTE, FLORERO, GARRAFA, HAMACA, HERVIDOR, JARRA, LAVARROPAS, LAVAVAJILLAS, LAVATORIO, LICUADORA, LINTERNA, MACETA, MANTEL, MATE, MESITA, MUEBLE, PAVA, PERCHA, PERSIANA, PILETA, PLANCHA, PLUMERO, PORTARRETRATO, RADIO, REPISA, SÁBANA, SECARROPAS, SERVILLETA, TACHO, TAPA, TECHO, TECLADO, TELÉFONO, TERMO, TETERA, TIJERA, TOSTADORA, VENTILADOR, VELADOR, ZAPATERO
`},
{ id: 'juguetes', emoji: '🧸', nombre: 'Juguetes y juegos', frase: 'un juguete o un juego', alias: 'juguete,juguetes,juego,juegos', chicos: true, palabras: `
AUTITO: Juguete con ruedas que se empuja
AVIONCITO: Juguete que hace como que vuela
BARRILETE: Vuela con el viento atado a un hilo
BICICLETA: Tiene dos ruedas y pedales
BALDE: Para hacer castillos en la playa
BURBUJAS: Se soplan y vuelan redondas
CUBO: Bloque para apilar
CARTAS: Se juega a la escoba o al truco con ellas
CASITA: Una casa chiquita para jugar
DADO: Tiene seis caras con puntitos
DOMINÓ: Fichas con puntitos que se unen
ESCONDIDAS: Uno cuenta y los demás se esconden
GLOBO: Lo inflás y se puede reventar
HAMACA: Va para adelante y para atrás en la plaza
LADRILLITOS/LEGO: Piezas para construir
MUÑECA: Juguete con forma de nena
MASA/PLASTILINA: Se aprieta y se hacen figuritas
MONOPATÍN: Tabla con ruedas y manubrio
OSITO/PELUCHE: Muñeco suave para abrazar
PELOTA: Se patea o se tira
PATINES: Zapatos con ruedas
PIÑATA: Se rompe y caen golosinas
ROMPECABEZAS: Piezas que encastran
RAYUELA: Se salta en cuadrados con números
SUBIBAJA: Uno sube y el otro baja en la plaza
TOBOGÁN: Te tirás desde arriba en la plaza
TRENCITO: Juguete con vagones
TRAMPOLÍN/CAMA ELÁSTICA: Ahí saltás muy alto
TROMPO: Gira y gira sobre una punta
YOYÓ/YOYO: Sube y baja con un hilo
AJEDREZ, BALERO, BLOQUES, BOLITAS, CANICAS, CALESITA, CARRETILLA, CUERDA, DAMAS, DARDOS, DISFRAZ, DRON, FIGURITAS, FUTBOLITO, GENERALA, LOTERÍA, MANCHA, METEGOL, MARIONETA, MEMOTEST, MONOPOLY, NAIPES, PATINETA, PISTOLA DE AGUA, PLAY, PLAYSTATION, POLICÍAS Y LADRONES, ROBOT, SOLDADITOS, SOGA, TA TE TI, TATETÍ, TÍTERE, TRUCO, TUTTI FRUTTI, UNO, VIDEOJUEGO, ZANCOS
`},
{ id: 'transportes', emoji: '🚗', nombre: 'Medios de transporte', frase: 'un medio de transporte', alias: 'transporte,transportes,medio de transporte,vehículo,vehículos', chicos: true, palabras: `
AUTO: En él viajamos de vacaciones
AVIÓN: Vuela por el cielo con pasajeros
AMBULANCIA: Lleva a los enfermos con la sirena
BICICLETA: Tiene dos ruedas y pedales
BARCO: Va por el agua
BOTE: Barquito chiquito con remos
BUS/COLECTIVO: Lleva a mucha gente por la ciudad
CAMIÓN: Grande, lleva cosas pesadas
CAMIONETA: Auto grande con caja atrás
COHETE: Va al espacio
CANOA: Bote angosto con remos
GLOBO AEROSTÁTICO: Vuela con fuego y una canasta
GRÚA: Se lleva los autos mal estacionados
HELICÓPTERO: Vuela con hélices arriba
JEEP: Auto para el campo y el barro
LANCHA: Bote rápido con motor
MOTO: Tiene dos ruedas y motor
MONOPATÍN: Tabla con ruedas y manubrio
NAVE ESPACIAL: La de los astronautas
PATRULLERO: El auto de la policía
SUBTE/SUBTERRÁNEO: Tren que va por abajo de la tierra
SUBMARINO: Viaja debajo del agua
TAXI: Auto amarillo y negro
TREN: Va por las vías
TRACTOR: Va por el campo con ruedas enormes
TRINEO: Lo tiran los renos en la nieve
VELERO: Barco que se mueve con el viento
YATE: Barco lujoso
AERODESLIZADOR, AVIONETA, BALSA, BARCAZA, BOTE INFLABLE, BUQUE, CABALLO, CARRETA, CARRO, CARRUAJE, CATAMARÁN, CICLOMOTOR, COCHE, CRUCERO, CUATRICICLO, DIRIGIBLE, ESCÚTER, FERRY, FRAGATA, FURGONETA, FORMULA UNO, GÓNDOLA, HIDROAVIÓN, JET, KAYAK, LIMUSINA, METRO, MICRO, OMNIBUS, PARACAÍDAS, PATINETA, PIRAGUA, REMIS, SULKY, TANQUE, TELEFÉRICO, TRANVÍA, TRICICLO, TROLEBÚS, UBER, UTILITARIO, VAGÓN, ZEPELÍN
`},
{ id: 'profesiones', emoji: '👩‍🚒', nombre: 'Trabajos', frase: 'un trabajo o profesión', alias: 'trabajo,trabajos,profesión,profesiones,oficio,oficios', chicos: false, palabras: `
ALBAÑIL: Levanta paredes con ladrillos
ASTRONAUTA: Viaja al espacio
ARQUITECTO/ARQUITECTA: Dibuja las casas antes de construirlas
BOMBERO/BOMBERA: Apaga incendios
BAILARÍN/BAILARINA: Baila en el escenario
CARPINTERO/CARPINTERA: Hace muebles de madera
COCINERO/COCINERA: Prepara la comida en un restaurante
CARTERO/CARTERA: Trae las cartas a casa
DOCTOR/DOCTORA: Te revisa cuando estás enfermo
DENTISTA: Te revisa los dientes
ELECTRICISTA: Arregla la luz
ENFERMERO/ENFERMERA: Te pone las vacunas
FUTBOLISTA: Juega a la pelota en un club
GRANJERO/GRANJERA: Cuida las vacas y gallinas
JARDINERO/JARDINERA: Corta el pasto y cuida las plantas
MAESTRO/MAESTRA/SEÑO: Te enseña en la escuela
MÉDICO/MÉDICA: Te cura cuando estás enfermo
MECÁNICO/MECÁNICA: Arregla los autos
MÚSICO/MÚSICA: Toca instrumentos
PANADERO/PANADERA: Hace el pan
PILOTO: Maneja el avión
POLICÍA: Cuida que no pase nada malo
PELUQUERO/PELUQUERA: Te corta el pelo
PINTOR/PINTORA: Pinta paredes o cuadros
PAYASO/PAYASA: Hace reír en el circo
PLOMERO/PLOMERA: Arregla los caños
VETERINARIO/VETERINARIA: Cura a los animales
ABOGADO, ACTOR, ACTRIZ, AGRICULTOR, ARTESANO, AZAFATA, BIBLIOTECARIO, BIÓLOGO, CAJERO, CAMIONERO, CANTANTE, CARNICERO, CHEF, CHOFER, CIENTÍFICO, CONTADOR, CONSTRUCTOR, DIBUJANTE, DISEÑADOR, DIRECTOR, ESCRITOR, ESCULTOR, FARMACÉUTICO, FOTÓGRAFO, GUARDAVIDAS, GUÍA, HERRERO, INGENIERO, INFORMÁTICO, JUEZ, KINESIÓLOGO, LOCUTOR, MARINERO, MAGO, MESERO, MOZO, MINERO, NIÑERA, NUTRICIONISTA, OFTALMÓLOGO, ODONTÓLOGO, PASTOR, PEDIATRA, PERIODISTA, PESCADOR, PROFESOR, PROGRAMADOR, PSICÓLOGO, QUÍMICO, RECEPCIONISTA, REPARTIDOR, SASTRE, SECRETARIO, SOLDADO, TAXISTA, TÉCNICO, TRADUCTOR, VENDEDOR, VERDULERO, YESERO, ZAPATERO, ZOÓLOGO
`},
{ id: 'nombres', emoji: '🙋', nombre: 'Nombres', frase: 'un nombre de persona', alias: 'nombre,nombres,nombre de persona,persona', chicos: true, palabras: `
ABRIL, ADA, ADRIÁN, AGUSTÍN, AGUSTINA, ALAN, ALBA, ALBERTO, ALEJANDRO, ALEJANDRA, ALMA, ALICIA, ANA, ANDRÉS, ÁNGEL, ANTONIA, ANTONELLA, ANTONIO, ARIEL, AURORA, AXEL, BAUTISTA, BEATRIZ, BELÉN, BENJAMÍN, BIANCA, BRENDA, BRUNO, CAMILA, CANDELA, CARLA, CARLOS, CAROLINA, CATALINA, CECILIA, CLARA, CLAUDIA, CRISTIAN, CHRISTOFER, DAMIÁN, DANIEL, DANIELA, DANTE, DAVID, DELFINA, DIEGO, DYLAN, EMMA, EMILIA, EMI, EMMELINE, EDUARDO, ELENA, ELÍAS, ESTEBAN, ESTER, EVA, FACUNDO, FEDERICO, FELIPE, FERNANDO, FERNANDA, FLORENCIA, FRANCISCO, FRANCO, GABRIEL, GABRIELA, GASTÓN, GERMÁN, GONZALO, GRACIELA, GUADALUPE, GUILLERMO, GUSTAVO, HERNÁN, HÉCTOR, HUGO, IGNACIO, INÉS, IRENE, ISABEL, ISABELLA, IVÁN, JAVIER, JAZMÍN, JOAQUÍN, JORGE, JOSÉ, JUAN, JUANA, JULIA, JULIÁN, JULIETA, KAREN, KEVIN, LARA, LAURA, LAUTARO, LEANDRO, LEÓN, LIONEL, LORENZO, LUCAS, LUCÍA, LUCIANA, LUCIANO, LUIS, LUNA, LUZ, MAGDALENA, MALENA, MANUEL, MARCELO, MARCOS, MARÍA, MARIANA, MARTA, MARTÍN, MARTINA, MATEO, MATÍAS, MAXIMILIANO, MÍA, MICAELA, MIGUEL, MILAGROS, MORA, NAHUEL, NATALIA, NICOLÁS, NOELIA, NORA, OLGA, OLIVIA, ÓSCAR, OSVALDO, PABLO, PALOMA, PAOLA, PATRICIA, PAULA, PEDRO, PILAR, QUIQUE, RAFAEL, RAMIRO, RAMÓN, RAQUEL, RENATA, RICARDO, ROBERTO, ROCÍO, RODRIGO, ROMÁN, ROSA, SABRINA, SALVADOR, SANTIAGO, SANTINO, SARA, SEBASTIÁN, SERGIO, SILVIA, SOFÍA, SOL, TADEO, TERESA, TIZIANO, TOBÍAS, TOMÁS, ULISES, ÚRSULA, VALENTÍN, VALENTINA, VALERIA, VERÓNICA, VÍCTOR, VICTORIA, VIOLETA, VIRGINIA, WALTER, WANDA, XIMENA, YAMILA, YANINA, YOLANDA, ZOE, ZULMA, ANNE
`},
{ id: 'paises', emoji: '🌎', nombre: 'Países', frase: 'un país', alias: 'país,países,pais,paises', chicos: false, palabras: `
ARGENTINA: ¡Nuestro país!
BRASIL: País vecino donde se habla portugués y hay carnaval
CHILE: País vecino del otro lado de la cordillera
URUGUAY: País vecino cruzando el río
ESPAÑA: País de Europa donde también se habla castellano
ITALIA: País con forma de bota, el de la pizza
FRANCIA: País de la Torre Eiffel
JAPÓN: País de los samuráis y el sushi
MÉXICO: País de los tacos y los mariachis
AFGANISTÁN, ALBANIA, ALEMANIA, ANDORRA, ANGOLA, ARABIA SAUDITA, ARGELIA, ARMENIA, AUSTRALIA, AUSTRIA, AZERBAIYÁN, BAHAMAS, BANGLADÉS, BARBADOS, BÉLGICA, BELICE, BENÍN, BIELORRUSIA, BOLIVIA, BOSNIA, BOTSUANA, BULGARIA, BURKINA FASO, BURUNDI, BUTÁN, CABO VERDE, CAMBOYA, CAMERÚN, CANADÁ, CATAR, CHAD, CHINA, CHIPRE, COLOMBIA, COMORAS, CONGO, COREA, COREA DEL SUR, COREA DEL NORTE, COSTA DE MARFIL, COSTA RICA, CROACIA, CUBA, DINAMARCA, DOMINICA, ECUADOR, EGIPTO, EL SALVADOR, EMIRATOS ÁRABES, ERITREA, ESLOVAQUIA, ESLOVENIA, ESTADOS UNIDOS, ESTONIA, ETIOPÍA, FILIPINAS, FINLANDIA, FIYI, GABÓN, GAMBIA, GEORGIA, GHANA, GRANADA, GRECIA, GUATEMALA, GUINEA, GUYANA, HAITÍ, HONDURAS, HUNGRÍA, INDIA, INDONESIA, IRAK, IRÁN, IRLANDA, ISLANDIA, ISRAEL, INGLATERRA, JAMAICA, JORDANIA, KAZAJISTÁN, KENIA, KUWAIT, LAOS, LESOTO, LETONIA, LÍBANO, LIBERIA, LIBIA, LIECHTENSTEIN, LITUANIA, LUXEMBURGO, MACEDONIA, MADAGASCAR, MALASIA, MALAUI, MALDIVAS, MALÍ, MALTA, MARRUECOS, MAURICIO, MAURITANIA, MOLDAVIA, MÓNACO, MONGOLIA, MONTENEGRO, MOZAMBIQUE, NAMIBIA, NEPAL, NICARAGUA, NÍGER, NIGERIA, NORUEGA, NUEVA ZELANDA, OMÁN, PAÍSES BAJOS, HOLANDA, PAKISTÁN, PALESTINA, PANAMÁ, PARAGUAY, PERÚ, POLONIA, PORTUGAL, PUERTO RICO, REINO UNIDO, REPÚBLICA DOMINICANA, RUANDA, RUMANIA, RUSIA, SAMOA, SAN MARINO, SENEGAL, SERBIA, SINGAPUR, SIRIA, SOMALIA, SRI LANKA, SUDÁFRICA, SUDÁN, SUECIA, SUIZA, SURINAM, TAILANDIA, TANZANIA, TOGO, TÚNEZ, TURQUÍA, UCRANIA, UGANDA, UZBEKISTÁN, VANUATU, VATICANO, VENEZUELA, VIETNAM, YEMEN, YIBUTI, ZAMBIA, ZIMBABUE, ESCOCIA, GALES
`},
{ id: 'ciudades', emoji: '🏙️', nombre: 'Ciudades', frase: 'una ciudad', alias: 'ciudad,ciudades,pueblo,pueblos', chicos: false, palabras: `
ROSARIO: Ciudad grande y cercana, la del Monumento a la Bandera
SAN NICOLÁS: ¡Nuestra ciudad!
BUENOS AIRES: La capital de Argentina
CÓRDOBA: Ciudad de las sierras
MAR DEL PLATA: Ciudad con playa para el verano
AMSTERDAM, ATENAS, AZUL, BAHÍA BLANCA, BARCELONA, BARILOCHE, BERLÍN, BOGOTÁ, BRASILIA, CAIRO, EL CAIRO, CAMPANA, CARACAS, CATAMARCA, CHACABUCO, CHIVILCOY, COMODORO RIVADAVIA, CONCORDIA, CORRIENTES, CUZCO, DUBÁI, EDIMBURGO, ESQUEL, ESTAMBUL, FORMOSA, FLORENCIA, GINEBRA, GUALEGUAYCHÚ, GRANADA, HAVANA, LA HABANA, HONG KONG, IGUAZÚ, JUJUY, JUNÍN, LA PLATA, LA RIOJA, LIMA, LISBOA, LONDRES, LOS ÁNGELES, LUJÁN, MADRID, MANAOS, MENDOZA, MERLO, MÉXICO, MIAMI, MILÁN, MONTEVIDEO, MOSCÚ, MUNICH, NÁPOLES, NECOCHEA, NEUQUÉN, NUEVA YORK, NUEVA DELHI, OLAVARRÍA, OSAKA, OTTAWA, PARANÁ, PARÍS, PERGAMINO, PINAMAR, PEKÍN, POSADAS, PRAGA, PUNTA DEL ESTE, QUITO, QUILMES, RAMALLO, RAFAELA, RAWSON, RESISTENCIA, RÍO DE JANEIRO, RÍO GALLEGOS, ROMA, SALTA, SAN JUAN, SAN LUIS, SAN PABLO, SAO PAULO, SAN PEDRO, SANTA FE, SANTA ROSA, SANTIAGO, SANTIAGO DEL ESTERO, SEVILLA, SÍDNEY, TANDIL, TIGRE, TOKIO, TORONTO, TUCUMÁN, TRELEW, USHUAIA, VALENCIA, VENECIA, VIEDMA, VILLA CONSTITUCIÓN, VILLA GESELL, VIENA, WASHINGTON, YAPEYÚ, ZÁRATE, ZÚRICH, ZAPALA
`},
{ id: 'deportes', emoji: '⚽', nombre: 'Deportes', frase: 'un deporte', alias: 'deporte,deportes', chicos: false, palabras: `
FÚTBOL: Se juega con una pelota y dos arcos
BÁSQUET/BÁSQUETBOL/BALONCESTO: Hay que meter la pelota en el aro
TENIS: Se juega con raqueta y una pelotita amarilla
NATACIÓN: Se hace en la pileta
VÓLEY/VOLEIBOL: La pelota pasa por arriba de una red
HOCKEY: Se juega con un palo curvo
RUGBY: La pelota tiene forma de huevo
ATLETISMO, AJEDREZ, AUTOMOVILISMO, BÁDMINTON, BEISBOL, BÉISBOL, BOXEO, BOCHAS, BUCEO, CANOTAJE, CICLISMO, CRICKET, ESCALADA, ESGRIMA, ESQUÍ, FÚTBOL AMERICANO, FUTSAL, GIMNASIA, GOLF, HANDBALL, HÁNDBOL, JUDO, KARATE, KAYAK, KITESURF, LUCHA, MARATÓN, MOTOCICLISMO, NATACIÓN, PADEL, PÁDEL, PATÍN, PATINAJE, PATO, PELOTA PALETA, PESCA, PING PONG, POLO, REMO, SKATE, SURF, TAEKWONDO, TENIS DE MESA, TIRO, TRIATLÓN, VELA, WATERPOLO, WINDSURF, YOGA, ZUMBA
`},
{ id: 'instrumentos', emoji: '🎸', nombre: 'Instrumentos', frase: 'un instrumento musical', alias: 'instrumento,instrumentos,instrumento musical,música', chicos: false, palabras: `
GUITARRA: Tiene seis cuerdas
PIANO: Tiene teclas blancas y negras
TAMBOR: Se toca con palillos, bum bum
FLAUTA: Se sopla y tiene agujeritos
TROMPETA: Se sopla y es de metal brillante
VIOLÍN: Se toca con un arco
ARMÓNICA, ARPA, ACORDEÓN, BANDONEÓN, BAJO, BATERÍA, BOMBO, BONGÓ, CAJÓN, CHARANGO, CASTAÑUELAS, CLARINETE, CONTRABAJO, CORNETA, CAMPANA, FAGOT, GAITA, GÜIRO, MARACAS, MARIMBA, ÓRGANO, OBOE, PANDERETA, PLATILLOS, QUENA, SAXOFÓN, SAXO, SINTETIZADOR, SIKU, TECLADO, TIMBAL, TRIÁNGULO, TROMBÓN, TUBA, UKELELE, VIOLA, VIOLONCHELO, XILOFÓN, ZAMPOÑA
`},
{ id: 'plantas', emoji: '🌻', nombre: 'Flores y plantas', frase: 'una flor, planta o árbol', alias: 'flor,flores,planta,plantas,árbol,árboles,arbol', chicos: false, palabras: `
ROSA: Flor con espinas
GIRASOL: Flor amarilla que mira al sol
MARGARITA: Flor blanca con el centro amarillo
PINO: Árbol de Navidad
CACTUS: Planta con pinches del desierto
ACACIA, ALAMO, ÁLAMO, ALGARROBO, AMAPOLA, AZUCENA, AZALEA, BAMBÚ, BEGONIA, CALA, CAMELIA, CEIBO, CEDRO, CLAVEL, CRISANTEMO, CIPRÉS, DALIA, ENCINA, EUCALIPTO, FRESNO, GERANIO, GLADIOLO, HELECHO, HIEDRA, HORTENSIA, JACARANDÁ, JAZMÍN, LAUREL, LAVANDA, LILA, LIRIO, MAGNOLIA, MALVÓN, MANZANILLA, NARCISO, NOMEOLVIDES, OLIVO, OMBÚ, ORQUÍDEA, PALMERA, PENSAMIENTO, PETUNIA, PLÁTANO, QUEBRACHO, ROBLE, ROMERO, SAUCE, SEIBO, TULIPÁN, TRÉBOL, VIOLETA, YUYO, ZARZA
`},
];
