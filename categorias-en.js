// Rosco en inglés: cada categoría con su nombre, cómo lo dice la voz, alias para elegirla hablando
// y las palabras con pista. Formato: "PALABRA EN CASTELLANO = WORD[/OTHER]: clue in English".
// La palabra en castellano sirve para mostrar las dos (y traducir pistas en el modo "Los dos").
window.CATEGORIAS_EN = {
animales: { nombre: 'Animals', frase: 'an animal', alias: 'animal,animals,critter', w: `
ABEJA = BEE: It buzzes and makes honey
ARAÑA = SPIDER: It has eight legs and spins a web
ÁGUILA = EAGLE: A big bird that flies very high
ARDILLA = SQUIRREL: A fluffy-tailed animal that gathers nuts
AVESTRUZ = OSTRICH: A huge bird that runs fast and can't fly
BALLENA = WHALE: The biggest animal in the sea
BÚHO = OWL: A night bird with huge eyes
BURRO = DONKEY: Like a horse with long ears, it says hee-haw
BÚFALO = BUFFALO: A wild bull with big horns
CABALLO = HORSE: It neighs and you can ride it
CONEJO = RABBIT/BUNNY: It has long ears and eats carrots
CANGURO = KANGAROO: It hops and carries its baby in a pouch
CABRA = GOAT: It says baa and has a little beard
CERDO = PIG: It says oink oink and rolls in the mud
COCODRILO = CROCODILE: It lives in the river and has lots of teeth
CEBRA = ZEBRA: A horse with black and white stripes
CARACOL = SNAIL: It carries its little house on its back
CAMELLO = CAMEL: It has humps and lives in the desert
DELFÍN = DOLPHIN: It lives in the sea, it's very smart and it jumps
DINOSAURIO = DINOSAUR: A giant animal from long, long ago
ELEFANTE = ELEPHANT: A huge animal with a trunk
ERIZO = HEDGEHOG: A little animal with spikes on its back
ESCARABAJO = BEETLE: A bug with a hard, shiny shell
FOCA = SEAL: It lives in the sea and claps its flippers
FLAMENCO = FLAMINGO: A pink bird that stands on one leg
GATO = CAT: It says meow
GALLINA = HEN/CHICKEN: It lays eggs and says cluck cluck
GALLO = ROOSTER: It crows cock-a-doodle-doo in the morning
GORILA = GORILLA: The biggest and strongest ape
GUSANO = WORM: It's long and thin and lives in the dirt
JIRAFA = GIRAFFE: It has a super long neck
HIPOPÓTAMO = HIPPO/HIPPOPOTAMUS: A huge, chubby animal that lives in the river
HORMIGA = ANT: A tiny bug that works as a team
HÁMSTER = HAMSTER: A little pet that runs on a wheel
HIENA = HYENA: An animal that sounds like it's laughing
IGUANA = IGUANA: A green lizard with a crest
IMPALA = IMPALA: An antelope that jumps very high in Africa
JABALÍ = BOAR: A wild pig with tusks
JAGUAR = JAGUAR: A spotted wild cat from the jungle
KOALA = KOALA: A little gray animal that hugs trees
KIWI = KIWI: A bird from New Zealand that can't fly
LEÓN = LION: The king of the jungle
LORO = PARROT: A colorful bird that repeats what you say
LOBO = WOLF: It howls at the moon
LAGARTIJA = LIZARD: A little animal that sunbathes on walls
LANGOSTA = LOBSTER: A red sea creature with claws
MONO = MONKEY: It climbs trees and eats bananas
MARIPOSA = BUTTERFLY: A bug with colorful wings
MOSCA = FLY: An annoying bug that buzzes in the kitchen
MOSQUITO = MOSQUITO: It buzzes and bites at night
MURCIÉLAGO = BAT: It flies at night and sleeps upside down
MEDUSA = JELLYFISH: A see-through sea animal that stings
NUTRIA = OTTER: It swims in the river and has whiskers
OSO = BEAR: Big and furry, it sleeps all winter
OVEJA = SHEEP: It says baa and gives us wool
ORCA = ORCA: A black and white whale
OCA = GOOSE: Like a duck, but bigger
ORUGA = CATERPILLAR: A little worm that turns into a butterfly
PERRO = DOG/PUPPY: It says woof woof
PATO = DUCK: It says quack and swims in the pond
PINGÜINO = PENGUIN: A bird in a tuxedo that lives in the cold
PEZ = FISH: It lives in water and swims with fins
PULPO = OCTOPUS: A sea animal with eight arms
PANTERA = PANTHER: A black wild cat from the jungle
PALOMA = PIGEON/DOVE: A gray bird that walks around the park
PUMA = PUMA/COUGAR: A wild cat from the mountains
PAVO = TURKEY: A big bird with a tail like a fan
RANA = FROG: It hops and says ribbit
RATÓN = MOUSE: It's tiny and eats cheese
RINOCERONTE = RHINO/RHINOCEROS: It has a horn on its nose
RENO = REINDEER: It pulls Santa's sleigh
SAPO = TOAD: The frog's chubbier cousin
SERPIENTE = SNAKE: A long animal with no legs that slithers
SALTAMONTES = GRASSHOPPER: A green bug that jumps a lot
SURICATA = MEERKAT: A little animal that stands on two legs to keep watch
TIGRE = TIGER: An orange wild cat with black stripes
TORTUGA = TURTLE: It walks slowly and carries its house
TIBURÓN = SHARK: A big fish with lots of teeth
TORO = BULL: It has horns and is the calves' dad
TUCÁN = TOUCAN: A bird with a huge colorful beak
URRACA = MAGPIE: A black and white bird that steals shiny things
UNICORNIO = UNICORN: A magic horse with one horn
VACA = COW: It says moo and gives us milk
VAQUITA DE SAN ANTONIO = LADYBUG: A red bug with black spots
VENADO = DEER: It has antlers like branches
YEGUA = MARE: A mommy horse
ZORRO = FOX: Clever, with a bushy tail
ZORRINO = SKUNK: It has a white stripe and a stinky smell
` },
frutas: { nombre: 'Fruits', frase: 'a fruit', alias: 'fruit,fruits', w: `
ANANÁ = PINEAPPLE: It has a crown of leaves and is yellow inside
ARÁNDANO = BLUEBERRY: A tiny blue ball
BANANA = BANANA: Yellow and long, monkeys eat it
CEREZA = CHERRY: Small, red and they come in pairs
CIRUELA = PLUM: Purple outside and juicy
COCO = COCONUT: Hard and hairy outside, white inside
DAMASCO = APRICOT: Small, orange and soft, like a peach
DURAZNO = PEACH: It's fuzzy and has a big pit
FRUTILLA = STRAWBERRY: Red with little seeds
FRAMBUESA = RASPBERRY: Red, small and looks made of tiny balls
GRANADA = POMEGRANATE: Inside it has lots of little red seeds
GUAYABA = GUAVA: A tropical fruit that's pink inside
HIGO = FIG: Purple outside and full of little seeds
KIWI = KIWI: Green inside and fuzzy outside
LIMÓN = LEMON: Yellow and very sour
LIMA = LIME: Like a lemon but green
MANZANA = APPLE: Red or green, the one from Snow White
MANDARINA = TANGERINE: A small orange that's easy to peel
MANGO = MANGO: A yellow tropical fruit, very sweet
MELÓN = MELON: Big, orange or light green inside
MORA = BLACKBERRY: Dark, it grows on thorny bushes
NARANJA = ORANGE: A fruit and a color at the same time
PERA = PEAR: Green or yellow, shaped like a drop
PAPAYA = PAPAYA: An orange tropical fruit with black seeds
POMELO = GRAPEFRUIT: Like a big, bitter orange
PALTA = AVOCADO: Green and creamy, it goes on toast
SANDÍA = WATERMELON: Big, green outside and red inside
TOMATE = TOMATO: Red, it goes in salads (it's a fruit too!)
UVA = GRAPE: Small and comes in a bunch
` },
verduras: { nombre: 'Vegetables', frase: 'a vegetable', alias: 'vegetable,vegetables,veggie,veggies', w: `
ACELGA = CHARD: A big green leaf for pies
APIO = CELERY: It has long, crunchy stalks
ARVEJA = PEA: Little green balls in a pod
BERENJENA = EGGPLANT: Purple outside, white inside
BRÓCOLI = BROCCOLI: It looks like a little green tree
BATATA = SWEET POTATO: Like a potato, but sweet and orange
CEBOLLA = ONION: It makes you cry when you cut it
CHOCLO = CORN: It has little yellow kernels
CALABAZA = PUMPKIN: Big and orange, the Halloween one
COLIFLOR = CAULIFLOWER: It looks like a little white tree
ESPINACA = SPINACH: The green leaf Popeye ate
ESPÁRRAGO = ASPARAGUS: A thin green stalk
LECHUGA = LETTUCE: The green leaf in salads
NABO = TURNIP: A white, round root
PAPA = POTATO: You make French fries with it
PEPINO = CUCUMBER: Long, green and cool
PIMIENTO = PEPPER: Red, green or yellow, hollow inside
PEREJIL = PARSLEY: Little green leaves for flavor
REPOLLO = CABBAGE: A big ball of leaves
RABANITO = RADISH: A small, red, spicy ball
REMOLACHA = BEET: It stains everything purple
ZANAHORIA = CARROT: Orange, rabbits eat it
ZAPALLO = SQUASH: Big and orange inside
ZAPALLITO = ZUCCHINI: Green and roundish
` },
comidas: { nombre: 'Food', frase: 'a food', alias: 'food,foods,something to eat,dish,meal', w: `
ASADO = BARBECUE: Grilled meat on Sunday
ALFAJOR = ALFAJOR: Two cookies with dulce de leche in the middle
ARROZ = RICE: Little white grains you boil
BUDÍN = POUND CAKE: A long cake for snack time
BIFE = STEAK: A piece of grilled meat
CHOCOLATE = CHOCOLATE: A sweet brown treat
CARAMELO = CANDY: A treat you suck on
CHURRO = CHURRO: Long fried dough with sugar
MEDIALUNA = CROISSANT: A moon-shaped pastry for breakfast
DULCE DE LECHE = DULCE DE LECHE: You spread it on bread, so Argentine!
EMPANADA = EMPANADA: Dough filled with meat or ham and cheese
ENSALADA = SALAD: A mix of lettuce and tomato
FIDEOS = NOODLES/PASTA: Long or short pasta with sauce
FLAN = FLAN: A wobbly dessert with caramel
GALLETITA = COOKIE: You eat them at snack time with milk
GUISO = STEW: A warm pot meal for winter
HELADO = ICE CREAM: A cold dessert that melts
HAMBURGUESA = HAMBURGER/BURGER: Round meat inside a bun
HUEVO = EGG: The hen lays it, fried or boiled
JAMÓN = HAM: Pink deli meat for sandwiches
LASAÑA = LASAGNA: Layers of pasta with sauce and cheese
MILANESA = SCHNITZEL: Breaded meat, the best with mashed potatoes!
MERMELADA = JAM: Fruit spread for toast
ÑOQUIS = GNOCCHI: Potato pasta eaten on the 29th
TORTILLA = OMELET: Beaten eggs in the pan
PIZZA = PIZZA: Round dough with sauce and cheese
PAN = BREAD: We buy it at the bakery
PANQUEQUE = PANCAKE: Thin, round and with dulce de leche
POCHOCLO = POPCORN: You eat it at the movies
PURÉ = MASHED POTATOES: Creamy smashed potatoes
POLLO = CHICKEN: Roast chicken with potatoes
QUESO = CHEESE: Yellow, mice eat it
RAVIOLES = RAVIOLI: Little stuffed pasta squares
SÁNDWICH = SANDWICH: Bread with ham and cheese inside
SOPA = SOUP: You eat it with a spoon, nice and warm
SALCHICHA = SAUSAGE/HOT DOG: It goes in a hot dog bun
TORTA = CAKE: The birthday one with candles
TARTA = PIE: Dough with a vegetable filling
TOSTADA = TOAST: Golden bread for breakfast
YOGUR = YOGURT: A milk dessert you eat with a spoon
` },
colores: { nombre: 'Colors', frase: 'a color', alias: 'color,colors,colour,colours', w: `
AMARILLO = YELLOW: The color of the sun and bananas
AZUL = BLUE: The color of the sky and the sea
AMATISTA = AMETHYST: Light purple like a gemstone
BLANCO = WHITE: The color of snow and milk
BORDÓ = MAROON: Dark red, like wine
BEIGE = BEIGE: A light color like sand
CELESTE = SKY BLUE: The Argentine flag's color, with white
CORAL = CORAL: Orangey pink like the bottom of the sea
DORADO = GOLD/GOLDEN: The color of gold and first-place medals
FUCSIA = FUCHSIA: Super bright pink
GRIS = GRAY/GREY: The color of storm clouds
GRANATE = GARNET: Dark red
LILA = LILAC: Light purple
MARRÓN = BROWN: The color of chocolate
MAGENTA = MAGENTA: Very bright purplish pink
NARANJA = ORANGE: The color of tangerines
NEGRO = BLACK: The color of the night
OCRE = OCHRE: Yellowish brown
PLATEADO = SILVER: The color of silver and second-place medals
ROJO = RED: The color of strawberries and the stop light
ROSA = PINK: The color of bubble gum and flamingos
TURQUESA = TURQUOISE: Between green and light blue, like the Caribbean sea
VERDE = GREEN: The color of grass
VIOLETA = PURPLE/VIOLET: The color of eggplants
` },
cuerpo: { nombre: 'Body parts', frase: 'a part of the body', alias: 'body,body part,body parts', w: `
BRAZO = ARM: You use it to hug
BOCA = MOUTH: You eat and talk with it
PANZA = BELLY/TUMMY: Where the food you eat goes
CABEZA = HEAD: Your hair is on it
CODO = ELBOW: It's in the middle of your arm and bends
CORAZÓN = HEART: It beats in your chest, thump thump
CUELLO = NECK: It joins your head to your body
CEJA = EYEBROW: Little hairs above your eyes
CADERA = HIP: Where you put your hands when you're mad
DEDO = FINGER: You have five on each hand
DIENTE = TOOTH: You brush it after eating
ESPALDA = BACK: It's behind you, on the other side of your tummy
ESTÓMAGO = STOMACH: Where food goes
FRENTE = FOREHEAD: Above your eyes, below your hair
GARGANTA = THROAT: It hurts when you have a cold
HOMBRO = SHOULDER: Where a kid rides piggyback
HUESO = BONE: Hard, inside your body
LABIO = LIP: You give kisses with them
LENGUA = TONGUE: You taste flavors with it
MANO = HAND: You grab things with it
CACHETE = CHEEK: Where you get a kiss
MUÑECA = WRIST: Where your watch goes
NARIZ = NOSE: You smell with it
NUCA = NAPE: The back of your neck
OJO = EYE: You see with them
OREJA = EAR: You hear with them
OMBLIGO = BELLY BUTTON: A little hole in your tummy
PIE = FOOT: You walk with them
PIERNA = LEG: You run with them
PELO = HAIR: You comb it in the morning
PESTAÑA = EYELASH: Little hairs around your eyes
PULGAR = THUMB: The big finger on your hand
RODILLA = KNEE: You scrape it when you fall
TALÓN = HEEL: The back part of your foot
TOBILLO = ANKLE: It joins your foot to your leg
UÑA = NAIL: At the tip of each finger
` },
ropa: { nombre: 'Clothes', frase: 'a piece of clothing', alias: 'clothes,clothing,outfit', w: `
CAMPERA = JACKET/COAT: You wear it when it's cold
BUFANDA = SCARF: It goes around your neck in winter
BOTA = BOOT: A tall shoe for the rain
BUZO = SWEATSHIRT/HOODIE: Warm and long-sleeved
BERMUDA = SHORTS: Short pants for summer
REMERA = T-SHIRT: You wear it in summer, short-sleeved
CAMISA = SHIRT: It has buttons and a collar
CALZONCILLO = UNDERWEAR: Boys' underwear
CHOMBA = POLO SHIRT: A T-shirt with a collar and little buttons
CINTURÓN = BELT: It holds up your pants
CORBATA = TIE: Dad wears it around his neck with a suit
GORRO = HAT/CAP: It goes on your head
GUANTE = GLOVE: It keeps your hands warm
JEAN = JEANS: Blue pants made of tough fabric
MEDIA = SOCK: It goes inside your shoe
MALLA = SWIMSUIT: You wear it at the pool
OJOTAS = FLIP-FLOPS: You wear them at the beach
PANTALÓN = PANTS/TROUSERS: It has two legs
PIJAMA = PAJAMAS: You wear them to sleep
POLLERA = SKIRT: Like pants without the legs
SACO = BLAZER: A jacket with buttons
SOMBRERO = HAT: It goes on your head, like a magician's
VESTIDO = DRESS: Princesses wear it
ZAPATO = SHOE/SNEAKER: It goes on your feet
` },
casa: { nombre: 'Things at home', frase: 'something in the house', alias: 'house,home,things at home,object,objects,thing,things', w: `
ALMOHADA = PILLOW: You rest your head on it to sleep
ALFOMBRA = RUG/CARPET: It's on the floor and it's soft
ROPERO = WARDROBE/CLOSET: Where you keep your clothes
BAÑERA = BATHTUB: You take a bath in it
BALDE = BUCKET: For carrying water
CAMA = BED: Where you sleep at night
COLCHÓN = MATTRESS: It's on the bed, nice and soft
CUCHARA = SPOON: You eat soup with it
CUCHILLO = KNIFE: It cuts the food
CORTINA = CURTAIN: It covers the window
COCINA = KITCHEN: Where food is made
COMPUTADORA = COMPUTER: For working or playing with a screen
DUCHA = SHOWER: Water falls from above to wash you
ESCOBA = BROOM: For sweeping the floor
ESPEJO = MIRROR: It shows you your own face
ESCALERA = STAIRS/LADDER: For going up, step by step
FREEZER = FREEZER: Where the ice cream is kept
LÁMPARA = LAMP: It gives light
FRAZADA = BLANKET: It covers you at night
CANILLA = FAUCET/TAP: Water comes out of it
HELADERA = FRIDGE/REFRIGERATOR: Where cold food is kept
HORNO = OVEN: Where the cake is baked
INODORO = TOILET: It's in the bathroom, for going pee!
JABÓN = SOAP: For washing your hands
LLAVE = KEY: It opens the door
LAVARROPAS = WASHING MACHINE: It washes clothes by spinning
MESA = TABLE: Where we all eat together
MICROONDAS = MICROWAVE: It heats food in a moment
OLLA = POT: For cooking stew
PUERTA = DOOR: You come into the house through it
PLATO = PLATE: Where you serve the food
PEINE = COMB: For combing your hair
RELOJ = CLOCK: It tells you the time
SILLA = CHAIR: You sit on it
SILLÓN = SOFA/COUCH: The whole family sits there to watch TV
SARTÉN = PAN: Where you fry eggs
TELE = TV/TELEVISION: Where you watch cartoons
TAZA = MUG/CUP: You drink milk from it
TENEDOR = FORK: It has prongs to poke food
TOALLA = TOWEL: You dry off with it after a bath
VASO = GLASS: You drink water from it
VENTANA = WINDOW: Light comes in through it
VELA = CANDLE: You blow it out on the cake
` },
juguetes: { nombre: 'Toys and games', frase: 'a toy or a game', alias: 'toy,toys,game,games', w: `
AUTITO = TOY CAR: A toy with wheels you push
AVIONCITO = TOY PLANE: A toy that pretends to fly
BARRILETE = KITE: It flies in the wind on a string
BICICLETA = BIKE/BICYCLE: It has two wheels and pedals
BALDE = BUCKET: For building sandcastles at the beach
BURBUJAS = BUBBLES: You blow them and they float, round
CUBO = BLOCK: A cube for stacking
CARTAS = CARDS: You play card games with them
CASITA = PLAYHOUSE: A little house to play in
DADO = DICE: It has six sides with dots
DOMINÓ = DOMINOES: Tiles with dots that you match
ESCONDIDAS = HIDE AND SEEK: One counts and the others hide
GLOBO = BALLOON: You blow it up and it can pop
HAMACA = SWING: It goes back and forth at the park
LEGO = LEGO/BRICKS: Pieces for building
MUÑECA = DOLL: A toy shaped like a girl
PLASTILINA = PLAY DOUGH/CLAY: You squeeze it and make shapes
MONOPATÍN = SCOOTER: A board with wheels and a handlebar
OSITO = TEDDY BEAR: A soft toy to hug
PELOTA = BALL: You kick it or throw it
PATINES = SKATES: Shoes with wheels
PIÑATA = PIÑATA: You break it and candy falls out
ROMPECABEZAS = PUZZLE: Pieces that fit together
RAYUELA = HOPSCOTCH: You hop on squares with numbers
SUBIBAJA = SEESAW: One goes up and the other goes down at the park
TOBOGÁN = SLIDE: You slide down from the top at the park
TRENCITO = TOY TRAIN: A toy with train cars
CAMA ELÁSTICA = TRAMPOLINE: You jump really high on it
TROMPO = SPINNING TOP: It spins and spins on a point
YOYO = YOYO/YO-YO: It goes up and down on a string
` },
transportes: { nombre: 'Transportation', frase: 'a way to travel', alias: 'transport,transportation,vehicle,vehicles', w: `
AUTO = CAR: We go on vacation in it
AVIÓN = PLANE/AIRPLANE: It flies through the sky with passengers
AMBULANCIA = AMBULANCE: It takes sick people, with its siren on
BICICLETA = BIKE/BICYCLE: It has two wheels and pedals
BARCO = SHIP/BOAT: It goes on the water
BOTE = ROWBOAT: A little boat with oars
COLECTIVO = BUS: It carries lots of people around the city
CAMIÓN = TRUCK: Big, it carries heavy things
CAMIONETA = PICKUP: A big car with a bed in the back
COHETE = ROCKET: It goes to space
CANOA = CANOE: A narrow boat with paddles
GLOBO AEROSTÁTICO = HOT AIR BALLOON: It flies with fire and a basket
GRÚA = TOW TRUCK: It takes away badly parked cars
HELICÓPTERO = HELICOPTER: It flies with blades on top
JEEP = JEEP: A car for the countryside and mud
LANCHA = MOTORBOAT/SPEEDBOAT: A fast boat with a motor
MOTO = MOTORCYCLE/MOTORBIKE: It has two wheels and a motor
MONOPATÍN = SCOOTER: A board with wheels and a handlebar
NAVE ESPACIAL = SPACESHIP: The astronauts' ship
PATRULLERO = POLICE CAR: The police car
SUBTE = SUBWAY: A train that goes under the ground
SUBMARINO = SUBMARINE: It travels under the water
TAXI = TAXI/CAB: A yellow and black car
TREN = TRAIN: It goes on the tracks
TRACTOR = TRACTOR: It drives in the fields with huge wheels
TRINEO = SLED/SLEIGH: Reindeer pull it in the snow
VELERO = SAILBOAT: A boat moved by the wind
YATE = YACHT: A fancy boat
` },
profesiones: { nombre: 'Jobs', frase: 'a job', alias: 'job,jobs,work,profession,professions', w: `
ALBAÑIL = BUILDER/BRICKLAYER: Builds walls with bricks
ASTRONAUTA = ASTRONAUT: Travels to space
ARQUITECTO = ARCHITECT: Draws houses before they're built
BOMBERO = FIREFIGHTER: Puts out fires
BAILARÍN = DANCER: Dances on stage
CARPINTERO = CARPENTER: Makes wooden furniture
COCINERO = COOK/CHEF: Makes food in a restaurant
CARTERO = MAIL CARRIER/MAILMAN: Brings letters to your house
DOCTOR = DOCTOR: Checks you when you're sick
DENTISTA = DENTIST: Checks your teeth
ELECTRICISTA = ELECTRICIAN: Fixes the lights
ENFERMERO = NURSE: Gives you your shots
FUTBOLISTA = SOCCER PLAYER/FOOTBALLER: Plays soccer for a club
GRANJERO = FARMER: Takes care of the cows and hens
JARDINERO = GARDENER: Cuts the grass and cares for plants
MAESTRA = TEACHER: Teaches you at school
MECÁNICO = MECHANIC: Fixes cars
MÚSICO = MUSICIAN: Plays instruments
PANADERO = BAKER: Makes bread
PILOTO = PILOT: Flies the plane
POLICÍA = POLICE OFFICER: Keeps us safe
PELUQUERO = HAIRDRESSER/BARBER: Cuts your hair
PINTOR = PAINTER: Paints walls or pictures
PAYASO = CLOWN: Makes people laugh at the circus
PLOMERO = PLUMBER: Fixes the pipes
VETERINARIO = VET/VETERINARIAN: Takes care of animals
` },
paises: { nombre: 'Countries', frase: 'a country', alias: 'country,countries', w: `
ARGENTINA = ARGENTINA: Our country!
BRASIL = BRAZIL: A neighbor country where they speak Portuguese and have carnival
CHILE = CHILE: A neighbor country on the other side of the Andes
URUGUAY = URUGUAY: A neighbor country across the river
ESPAÑA = SPAIN: A country in Europe where they also speak Spanish
ITALIA = ITALY: A boot-shaped country, the home of pizza
FRANCIA = FRANCE: The country of the Eiffel Tower
JAPÓN = JAPAN: The country of samurai and sushi
MÉXICO = MEXICO: The country of tacos and mariachis
` , extra: 'AUSTRALIA, AUSTRIA, BELGIUM, BOLIVIA, CANADA, CHINA, COLOMBIA, CUBA, DENMARK, ECUADOR, EGYPT, ENGLAND, FINLAND, GERMANY, GREECE, HOLLAND, INDIA, IRELAND, ISRAEL, JAMAICA, KENYA, KOREA, MOROCCO, NETHERLANDS, NEW ZEALAND, NORWAY, PARAGUAY, PERU, POLAND, PORTUGAL, RUSSIA, SCOTLAND, SWEDEN, SWITZERLAND, THAILAND, TURKEY, UKRAINE, UNITED STATES, VENEZUELA, VIETNAM, WALES, YEMEN, ZAMBIA, ZIMBABWE' },
ciudades: { nombre: 'Cities', frase: 'a city', alias: 'city,cities,town,towns', w: `
ROSARIO = ROSARIO: A big city nearby, with the Flag Monument
SAN NICOLÁS = SAN NICOLAS: Our city!
BUENOS AIRES = BUENOS AIRES: The capital of Argentina
CÓRDOBA = CORDOBA: The city in the hills
MAR DEL PLATA = MAR DEL PLATA: A beach city for the summer
` , extra: 'AMSTERDAM, ATHENS, BARCELONA, BERLIN, BOSTON, CAIRO, CHICAGO, DUBLIN, EDINBURGH, FLORENCE, GLASGOW, HAVANA, HONG KONG, ISTANBUL, JERUSALEM, KYOTO, LIMA, LISBON, LONDON, LOS ANGELES, MADRID, MIAMI, MILAN, MONTEVIDEO, MOSCOW, NEW YORK, OSLO, PARIS, QUEBEC, QUITO, RIO DE JANEIRO, ROME, SANTIAGO, SEATTLE, SYDNEY, TOKYO, TORONTO, UTRECHT, VANCOUVER, VENICE, VIENNA, WASHINGTON, YORK, ZURICH' },
deportes: { nombre: 'Sports', frase: 'a sport', alias: 'sport,sports', w: `
FÚTBOL = SOCCER/FOOTBALL: You play it with a ball and two goals
BÁSQUET = BASKETBALL: You have to get the ball in the hoop
TENIS = TENNIS: You play it with a racket and a little yellow ball
NATACIÓN = SWIMMING: You do it in the pool
VÓLEY = VOLLEYBALL: The ball goes over a net
HOCKEY = HOCKEY: You play it with a curved stick
RUGBY = RUGBY: The ball is shaped like an egg
` , extra: 'ARCHERY, BASEBALL, BADMINTON, BOXING, CRICKET, CYCLING, DIVING, FENCING, GOLF, GYMNASTICS, HANDBALL, JUDO, KARATE, KAYAKING, POLO, ROWING, RUNNING, SAILING, SKATING, SKIING, SURFING, TABLE TENNIS, TAEKWONDO, WRESTLING, YOGA' },
instrumentos: { nombre: 'Instruments', frase: 'a musical instrument', alias: 'instrument,instruments,musical instrument,music', w: `
GUITARRA = GUITAR: It has six strings
PIANO = PIANO: It has black and white keys
TAMBOR = DRUM: You play it with sticks, boom boom
FLAUTA = FLUTE: You blow it and it has little holes
TROMPETA = TRUMPET: You blow it and it's made of shiny metal
VIOLÍN = VIOLIN: You play it with a bow
` , extra: 'ACCORDION, BAGPIPES, BANJO, BASS, BELL, CELLO, CLARINET, CYMBALS, DRUMS, HARMONICA, HARP, KEYBOARD, MARACAS, OBOE, ORGAN, SAXOPHONE, TAMBOURINE, TRIANGLE, TROMBONE, TUBA, UKULELE, VIOLA, XYLOPHONE' },
plantas: { nombre: 'Flowers and plants', frase: 'a flower, plant or tree', alias: 'flower,flowers,plant,plants,tree,trees', w: `
ROSA = ROSE: A flower with thorns
GIRASOL = SUNFLOWER: A yellow flower that faces the sun
MARGARITA = DAISY: A white flower with a yellow center
PINO = PINE: The Christmas tree
CACTUS = CACTUS: A spiky desert plant
` , extra: 'ASH, BAMBOO, BIRCH, BUSH, CARNATION, CEDAR, CHERRY TREE, CLOVER, DANDELION, ELM, FERN, GRASS, HYDRANGEA, IVY, JASMINE, LAVENDER, LILY, MAPLE, MINT, OAK, ORCHID, PALM, POPPY, TULIP, VIOLET, WILLOW, YEW' },
nombres: { nombre: 'Names', frase: 'a person\'s name', alias: 'name,names,person', w: '', extra: 'ALICE, AMY, ANNA, BEN, BELLA, CHARLIE, CHLOE, DANIEL, DAVID, EMILY, EMMA, ETHAN, FINN, GRACE, HANNAH, HARRY, ISABEL, ISAAC, JACK, JAMES, JULIA, KATE, KEVIN, LILY, LUKE, MARY, MIA, NOAH, NORA, OLIVER, OLIVIA, PAUL, PETER, QUINN, RUBY, SAM, SOPHIE, TOM, UMA, VICTOR, VIOLET, WILL, XAVIER, YARA, ZOE' },
};
// Arma, para el juego, la misma estructura que window.CATEGORIAS pero en inglés,
// y un mapa palabra en castellano → { w, clue } para mostrar/decir las dos.
window.ROSCO_EN = (function () {
  var out = [], esToEn = {}, enToEs = {};
  // igual que norm() del juego: sin tildes, en mayúsculas, la Ñ se queda
  var nk = function (t) { return String(t).normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/g, '').normalize('NFC').toUpperCase().trim(); };
  (window.CATEGORIAS || []).forEach(function (c) {
    var e = window.CATEGORIAS_EN[c.id];
    if (!e) return;
    var lines = [];
    (e.w || '').split('\n').forEach(function (line) {
      var t = line.trim(); if (!t) return;
      var m = t.match(/^(.+?)\s*=\s*([^:]+):\s*(.+)$/);
      if (!m) return;
      lines.push(m[2].trim() + ': ' + m[3].trim());
      esToEn[c.id + '|' + nk(m[1])] = { w: m[2].split('/')[0].trim(), clue: m[3].trim() };
      m[2].split('/').forEach(function (f) { enToEs[c.id + '|' + nk(f)] = m[1].trim(); });
    });
    if (e.extra) lines.push(e.extra);
    if (c.id === 'nombres' || c.id === 'ciudades') lines.push(c.palabras.split('\n').map(function (l) { return l.replace(/:.*$/, ''); }).join(', ').replace(/(^|,)\s*,/g, '$1'));
    out.push({ id: c.id, emoji: c.emoji, nombre: e.nombre, frase: e.frase, alias: e.alias, chicos: c.chicos, palabras: lines.join('\n') });
  });
  return { cats: out, esToEn: esToEn, enToEs: enToEs };
})();
