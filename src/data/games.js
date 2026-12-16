const img = (fileName) => `${import.meta.env.BASE_URL}images/${fileName}`

export const initialGames = [
  {
    id: 1,
    title: 'The Witcher 3: Wild Hunt',
    genre: 'RPG',
    platform: 'PC',
    price: 29.99,
    featured: true,
    image: img('witcher3.jpg'),
    description: 'Príbehové akčné RPG v otvorenom fantasy svete v úlohe zaklínača Geralta z Rivie.'
  },
  {
    id: 2,
    title: 'Cyberpunk 2077',
    genre: 'Akčná / RPG',
    platform: 'PC',
    price: 49.99,
    featured: true,
    image: img('cyberpunk.jpg'),
    description: 'Futuristické akčné dobrodružstvo v megalopolise Night City plnom technológií a intríg.'
  },
  {
    id: 3,
    title: 'God of War Ragnarök',
    genre: 'Akčná / Dobrodružná',
    platform: 'PS5',
    price: 69.99,
    featured: true,
    image: img('gow-ragnarok.jpg'),
    description: 'Kratos a Atreus sa vydávajú naprieč deviatimi svetmi severskej mytológie pred príchodom Ragnaröku.'
  },
  {
    id: 4,
    title: 'Forza Horizon 5',
    genre: 'Závodná',
    platform: 'Xbox',
    price: 59.99,
    featured: true,
    image: img('forza5.jpg'),
    description: 'Otvorený pretekársky svet v pestrom Mexiku so stovkami licencovaných automobilov.'
  },
  {
    id: 5,
    title: 'Red Dead Redemption 2',
    genre: 'Akčná / Dobrodružná',
    platform: 'PC',
    price: 39.99,
    featured: false,
    image: img('rdr2.jpg'),
    description: 'Epický príbeh zo sklonku éry Divokého západu o vernosti, prežití a gangu Van der Lindeho.'
  },
  {
    id: 6,
    title: 'Elden Ring',
    genre: 'RPG',
    platform: 'PS5',
    price: 59.99,
    featured: false,
    image: img('elden-ring.jpg'),
    description: 'Náročné temné fantasy RPG v rozľahlom otvorenom svete Medzizemia.'
  },
  {
    id: 7,
    title: 'Grand Theft Auto V',
    genre: 'Akčná',
    platform: 'PC',
    price: 24.99,
    featured: false,
    image: img('gtav.jpg'),
    description: 'Akčná klasika v meste Los Santos s prepleteným príbehom troch hlavných hrdinov.'
  },
  {
    id: 8,
    title: 'Marvel’s Spider-Man 2',
    genre: 'Akčná / Dobrodružná',
    platform: 'PS5',
    price: 69.99,
    featured: false,
    image: img('spiderman2.jpg'),
    description: 'Peter Parker a Miles Morales čelia novým hrozbám vrátane Venoma v uliciach New Yorku.'
  },
  {
    id: 9,
    title: 'Halo Infinite',
    genre: 'FPS / Akčná',
    platform: 'Xbox',
    price: 39.99,
    featured: false,
    image: img('halo-infinite.jpg'),
    description: 'Master Chief sa vracia na prstenec Zeta Halo v novej kampani a rýchlom multiplayeri.'
  },
  {
    id: 10,
    title: 'Baldur’s Gate 3',
    genre: 'RPG',
    platform: 'PC',
    price: 59.99,
    featured: false,
    image: img('bg3.jpg'),
    description: 'Taktické príbehové RPG zo sveta Dungeons & Dragons s obrovskou slobodou rozhodovania.'
  },
  {
    id: 11,
    title: 'The Last of Us Part I',
    genre: 'Akčná / Horor',
    platform: 'PS5',
    price: 59.99,
    featured: false,
    image: img('tlou1.jpg'),
    description: 'Emotívny príbeh Joela a Ellie naprieč postapokalyptickými Spojenými štátmi.'
  },
  {
    id: 12,
    title: 'EA Sports FC 25',
    genre: 'Športová',
    platform: 'PS5',
    price: 69.99,
    featured: false,
    image: img('fc25.jpg'),
    description: 'Najpopulárnejší futbalový simulátor s novým režimom Rush a aktuálnymi súpiskami.'
  },
  {
    id: 13,
    title: 'Starfield',
    genre: 'RPG / Sci-Fi',
    platform: 'Xbox',
    price: 54.99,
    featured: false,
    image: img('starfield.jpg'),
    description: 'Vesmírne RPG, v ktorom preskúmaš stovky planét a postavíš si vlastnú vesmírnu loď.'
  },
  {
    id: 14,
    title: 'Phantom Blade Zero',
    genre: 'Akčná / RPG',
    platform: 'PC',
    price: 69.99,
    featured: false,
    image: img('phantom-blade-zero.jpg'),
    description: 'Rýchla kung-fu punková akčná hra s dynamickými súbojmi s mečmi v temnom fantasy svete.'
  },
  {
    id: 15,
    title: 'Resident Evil Requiem',
    genre: 'Horor / Akčná',
    platform: 'PS5',
    price: 69.99,
    featured: false,
    image: img('re-requiem.jpg'),
    description: 'Nový diel kultovej survival hororovej série s temnou atmosférou a napínavým bojom o prežitie.'
  },
  {
    id: 16,
    title: 'Minecraft: Java & Bedrock',
    genre: 'Survival',
    platform: 'PC',
    price: 26.99,
    featured: false,
    image: img('minecraft.jpg'),
    description: 'Nekonečný kockatý svet plný stavania, objavovania a prežitia.'
  },
  {
    id: 17,
    title: 'The Legend of Zelda: Tears of the Kingdom',
    genre: 'Dobrodružná',
    platform: 'Switch',
    price: 59.99,
    featured: false,
    image: img('zelda-totk.jpg'),
    description: 'Preskúmaj zem aj oblohu kráľovstva Hyrule s novými schopnosťami tvorby predmetov.'
  },
  {
    id: 18,
    title: 'Age of Empires IV',
    genre: 'Stratégia',
    platform: 'PC',
    price: 34.99,
    featured: false,
    image: img('aoe4.jpg'),
    description: 'Historická real-time stratégia s ikonickými civilizáciami a veľkolepými bitkami.'
  },
  {
    id: 19,
    title: 'Gears 5',
    genre: 'Akčná',
    platform: 'Xbox',
    price: 29.99,
    featured: false,
    image: img('gears5.jpg'),
    description: 'Intenzívna akčná strieľačka z pohľadu tretej osoby v boji za záchranu planéty Sera.'
  },
  {
    id: 20,
    title: 'Gran Turismo 7',
    genre: 'Závodná',
    platform: 'PS5',
    price: 64.99,
    featured: false,
    image: img('gt7.jpg'),
    description: 'Realistický automobilový simulátor pre fanúšikov okruhového pretekania a tuningu.'
  },
  {
    id: 21,
    title: 'Hades II',
    genre: 'Akčná / Roguelike',
    platform: 'PC',
    price: 28.99,
    featured: false,
    image: img('hades2.jpg'),
    description: 'Rýchla akčná hra z gréckeho podsvetia v úlohe nesmrteľnej princeznej Melinoë.'
  },
  {
    id: 22,
    title: 'Mario Kart 8 Deluxe',
    genre: 'Závodná',
    platform: 'Switch',
    price: 49.99,
    featured: false,
    image: img('mariokart8.jpg'),
    description: 'Zábavné arkádové preteky pre jedného aj viacerých hráčov na desiatkach tratí.'
  },
  {
    id: 23,
    title: 'Sea of Thieves',
    genre: 'Dobrodružná',
    platform: 'Xbox',
    price: 34.99,
    featured: false,
    image: img('sea-of-thieves.jpg'),
    description: 'Pirátske dobrodružstvo na otvorenom mori s hľadaním pokladov a námornými bitkami.'
  },
  {
    id: 24,
    title: 'Civilization VI',
    genre: 'Stratégia',
    platform: 'PC',
    price: 19.99,
    featured: false,
    image: img('civ6.jpg'),
    description: 'Ťahová stratégia, v ktorej vybuduješ impérium od doby kamennej až po vesmírny vek.'
  },
  {
    id: 25,
    title: 'Ghost of Tsushima Director’s Cut',
    genre: 'Akčná / Dobrodružná',
    platform: 'PS5',
    price: 59.99,
    featured: false,
    image: img('ghost-of-tsushima.jpg'),
    description: 'Samurajská výprava za oslobodením ostrova Cušima vo feudálnom Japonsku.'
  }
]