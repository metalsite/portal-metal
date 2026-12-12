/* Portal Metal — dados das bandas.
   Base de bandas por país/continente, associação banda -> código ISO do
   país de formação (bandeiras), álbuns representativos, videoclipes
   oficiais e as fontes de áudio do Archive.org de cada faixa das
   tracklists (item + arquivo .mp3). Consumido por player.js,
   continentes.js e main.js via window.PortalMetalDados. */
(function () {
  "use strict";
  var CODES = {
    "Estados Unidos": "US", "Canadá": "CA", "México": "MX", "Costa Rica": "CR",
    "Brasil": "BR", "Argentina": "AR", "Chile": "CL", "Colômbia": "CO", "Peru": "PE",
    "Venezuela": "VE", "Uruguai": "UY", "Equador": "EC", "Bolívia": "BO", "Paraguai": "PY",
    "Alemanha": "DE", "Reino Unido": "GB", "Suíça": "CH", "Dinamarca": "DK", "Suécia": "SE",
    "Polônia": "PL", "Itália": "IT", "França": "FR", "Espanha": "ES", "Países Baixos": "NL",
    "Grécia": "GR", "Portugal": "PT", "República Tcheca": "CZ", "Eslováquia": "SK",
    "Áustria": "AT", "Hungria": "HU", "Bélgica": "BE", "Finlândia": "FI", "Noruega": "NO",
    "Rússia": "RU", "Ucrânia": "UA", "Sérvia": "RS", "Croácia": "HR", "Eslovênia": "SI",
    "Bulgária": "BG", "Romênia": "RO", "Japão": "JP", "Indonésia": "ID", "Malásia": "MY",
    "Singapura": "SG", "Filipinas": "PH", "Índia": "IN", "Israel": "IL", "Turquia": "TR",
    "China": "CN", "Taiwan": "TW", "Coreia do Sul": "KR", "Tailândia": "TH",
    "Bangladesh": "BD", "Nepal": "NP", "Paquistão": "PK", "Hong Kong": "HK",
    "Austrália": "AU", "Nova Zelândia": "NZ", "África do Sul": "ZA", "Egito": "EG",
    "Madagascar": "MG", "Botsuana": "BW", "Irlanda": "IE", "Ilhas Faroé": "FO",
    "Malta": "MT", "Líbano": "LB", "Islândia": "IS",
    "Jordânia": "JO", "Bielorrússia": "BY"
  };
  /* Mapa reverso: código ISO 3166-1 alpha-2 → nome do país (rótulo da bandeira) */
  var CODE_NAME = {};
  Object.keys(CODES).forEach(function (nome) { CODE_NAME[CODES[nome]] = nome; });
  var NOTES = {
    "Estados Unidos": "O berço do thrash metal: a Bay Area de São Francisco, Los Angeles e a Costa Leste de Nova York criaram, em poucos anos, quase todas as vertentes do estilo — e o Big Four (Metallica, Slayer, Megadeth e Anthrax) saiu daqui. Também é o berço do death metal: a Flórida de Death, Morbid Angel, Obituary e Deicide e Nova York de Cannibal Corpse e Suffocation definiram o estilo.",
    "Canadá": "Cena enxuta e influente, dividida entre o Quebec francófono do Voivod e a Ontário de Razor e Exciter, com forte veia progressiva e técnica — e uma nova geração de speed/heavy metal tradicional em Toronto e Edmonton (Skull Fist, Cauldron e Striker), ao lado do thrash do Warsenal, de Joliette.",
    "Brasil": "Uma das cenas mais extremas e respeitadas do mundo, nascida em Belo Horizonte e São Paulo nos anos 80 e exportada para o planeta pelo Sepultura — e, no death metal, pelo Krisiun, de Ijuí, e pelo NervoChaos, de São Paulo.",
    "Suécia": "A Suécia é a capital europeia do death metal: Estocolmo criou o som sueco de Entombed, Dismember, Grave e Unleashed, e Gotemburgo respondeu com o death melódico do At the Gates, que influenciou o metal moderno inteiro.",
    "Alemanha": "O lar do thrash teutônico: som mais áspero e violento que o americano, concentrado nas cidades industriais do Vale do Ruhr.",
    "Reino Unido": "O thrash britânico herdou a energia da NWOBHM e floresceu no fim dos anos 80, com Onslaught, Sabbat e Xentrix à frente.",
    "Suíça": "Poucas bandas, impacto enorme: a técnica do Coroner e a escuridão do Celtic Frost influenciaram gerações inteiras do metal extremo.",
    "Japão": "Cena fervorosa e extrema, ativa desde o início dos anos 80, com forte tradição de black/thrash e de thrash clássico.",
    "Argentina": "A Argentina construiu a cena mais organizada da América do Sul espanhola, do pioneirismo do V8 ao thrash de Hermética e Horcas.",
    "Chile": "O Chile sustenta uma das plateias mais fiéis do metal mundial e uma cena thrash ativa desde os anos 80, em torno de Santiago.",
    "Austrália": "Isolada geograficamente, a Austrália manteve uma cena thrash fiel desde os anos 80, com Sydney e Melbourne como polos.",
    "Finlândia": "A Finlândia é uma potência do metal melódico: power metal do Stratovarius, metal sinfônico do Nightwish, melodic death de Children of Bodom, Kalmah e Insomnium, folk metal de Finntroll e Korpiklaani e o funeral doom do Skepticism.",
    "Noruega": "A Noruega é a terra do black metal: Mayhem, Darkthrone, Immortal, Emperor, Satyricon e Dimmu Borgir criaram o som e a estética do gênero nos anos 90, ao lado do viking metal do Enslaved e do progressivo do Leprous.",
    "Países Baixos": "Os Países Baixos unem o death metal clássico de Asphyx, Gorefest e Sinister ao metal sinfônico e gótico de Epica, Within Temptation, Delain e The Gathering.",
    "Polônia": "A Polônia mistura o death metal de Vader, Behemoth e Decapitated com o black metal do Mgła, de Cracóvia, um dos nomes mais respeitados do black metal moderno.",
    "Itália": "A Itália vai do thrash de Bulldozer e Necrodeath ao power sinfônico do Rhapsody of Fire, ao gótico do Lacuna Coil e ao death sinfônico do Fleshgod Apocalypse.",
    "Grécia": "A Grécia é a casa do black metal melódico do Rotting Christ, de Atenas, e do death sinfônico do Septicflesh, além da cena thrash de Suicidal Angels e Bio-Cancer.",
    "Portugal": "Portugal tem no Moonspell, da Amadora, seu maior nome internacional, pioneiro do metal gótico, ao lado da cena thrash de Sacred Sin, R.A.M.P. e Switchtense.",
    "Rússia": "A Rússia aparece no portal com o thrash de Aspid e Shah e com o folk/pagan metal do Arkona, de Moscou, que canta em russo as tradições eslavas.",
    "Hungria": "A Hungria é representada pelo thrash do Moby Dick e do Tormentor e pelo groove metal do Ektomorf, de Mezőkovácsháza.",
    "Bélgica": "A Bélgica vai do thrash de Cyclone e Evil Invaders ao death metal do Aborted e ao speed/black metal do Bütcher, de Antuérpia.",
    "Dinamarca": "A Dinamarca, do thrash do Artillery ao melodic death do Illdisposed, é uma cena pequena e muito respeitada no metal europeu.",
    "França": "A França une o thrash de Loudblast e Massacra ao death progressivo do Gojira, de Bayonne, um dos maiores nomes do metal moderno.",
    "Espanha": "A Espanha tem cena thrash forte, com Legion, Crisix e Angelus Apatrida, e o death metal do Avulsed, de Madri.",
    "África do Sul": "A África do Sul lidera a cena africana do portal, com o thrash do Agro e o brutal death do Vulvodynia, de Durban.",
    "México": "O México, com Transmetal e Strike Master no thrash e o Cenotaph no death metal, é um dos pilares do metal latino-americano.",
    "Irlanda": "A Irlanda deu ao metal o pagan/black metal do Primordial, de Skerries, que mistura a história e a mitologia irlandesas com o metal extremo desde 1987.",
    "Ilhas Faroé": "Do arquipélago atlântico das Ilhas Faroé veio o Týr, de Tórshavn, que levou o folk e o viking metal das sagas nórdicas para o mundo inteiro.",
    "Malta": "Malta entra no portal com o death metal do Beheaded, de Fgura, ativo desde 1991 e nome mais conhecido da cena extrema maltesa.",
    "Líbano": "O Líbano é representado pelo Kaoteon, de Beirute, banda de blackened death metal formada em 1998 e pioneira do metal extremo libanês.",
  };
  /* Nome;País;Cidade/região;Continente;Ano (vazio = não informado);Vertentes */
  var RAW = [
"Metallica;Estados Unidos;Bay Area, Califórnia;na;1981;Bay Area Thrash Metal|Traditional Thrash Metal",
"Exodus;Estados Unidos;Bay Area, Califórnia;na;1979;Bay Area Thrash Metal",
"Testament;Estados Unidos;Bay Area, Califórnia;na;1983;Bay Area Thrash Metal",
"Death Angel;Estados Unidos;Bay Area, Califórnia;na;1982;Bay Area Thrash Metal",
"Vio-lence;Estados Unidos;Bay Area, Califórnia;na;1985;Bay Area Thrash Metal",
"Forbidden;Estados Unidos;Bay Area, Califórnia;na;1985;Bay Area Thrash Metal|Technical Thrash Metal",
"Heathen;Estados Unidos;Bay Area, Califórnia;na;1984;Bay Area Thrash Metal",
"Lääz Rockit;Estados Unidos;Bay Area, Califórnia;na;1982;Bay Area Thrash Metal",
"Sadus;Estados Unidos;Bay Area, Califórnia;na;1985;Bay Area Thrash Metal|Technical Thrash Metal",
"Defiance;Estados Unidos;Bay Area, Califórnia;na;1985;Bay Area Thrash Metal",
"Slayer;Estados Unidos;Los Angeles, Califórnia;na;1981;Los Angeles Thrash Metal",
"Pantera;Estados Unidos;Arlington, Texas;na;1981;Groove Metal",
"Megadeth;Estados Unidos;Los Angeles, Califórnia;na;1983;Los Angeles Thrash Metal|Technical Thrash Metal",
"Dark Angel;Estados Unidos;Los Angeles, Califórnia;na;1981;Los Angeles Thrash Metal",
"Hirax;Estados Unidos;Los Angeles, Califórnia;na;1984;Los Angeles Thrash Metal|Speed/Thrash Metal",
"Suicidal Tendencies;Estados Unidos;Los Angeles, Califórnia;na;1980;Crossover Thrash",
"Holy Terror;Estados Unidos;Los Angeles, Califórnia;na;1985;Los Angeles Thrash Metal|Speed/Thrash Metal",
"Anthrax;Estados Unidos;Nova York;na;1981;East Coast Thrash Metal",
"Overkill;Estados Unidos;Nova York;na;1980;East Coast Thrash Metal",
"Nuclear Assault;Estados Unidos;Nova York;na;1984;East Coast Thrash Metal|Crossover Thrash",
"Demolition Hammer;Estados Unidos;Nova York;na;1986;East Coast Thrash Metal",
"Whiplash;Estados Unidos;Nova Jersey;na;1984;East Coast Thrash Metal",
"Hades;Estados Unidos;Nova Jersey;na;1978;East Coast Thrash Metal",
"Toxik;Estados Unidos;Nova Jersey;na;1985;East Coast Thrash Metal|Technical Thrash Metal|Progressive Thrash Metal",
"Attacker;Estados Unidos;Nova Jersey;na;1983;East Coast Thrash Metal|Speed/Thrash Metal",
"Watchtower;Estados Unidos;Texas;na;1982;Technical Thrash Metal|Progressive Thrash Metal",
"Rigor Mortis;Estados Unidos;Texas;na;1983;Traditional Thrash Metal",
"Juggernaut;Estados Unidos;Texas;na;1985;Progressive Thrash Metal",
"D.R.I.;Estados Unidos;Texas;na;1982;Crossover Thrash",
"Nasty Savage;Estados Unidos;Flórida;na;1983;Traditional Thrash Metal",
"Atheist;Estados Unidos;Flórida;na;1984;Technical Thrash Metal|Progressive Thrash Metal|Death Metal|Technical Death Metal",
"Solstice;Estados Unidos;Flórida;na;1990;Traditional Thrash Metal",
"Sacred Reich;Estados Unidos;Arizona;na;1985;Traditional Thrash Metal",
"Flotsam and Jetsam;Estados Unidos;Arizona;na;1981;Traditional Thrash Metal|Speed/Thrash Metal",
"Metal Church;Estados Unidos;Washington;na;1980;Traditional Thrash Metal|Speed/Thrash Metal",
"Sanctuary;Estados Unidos;Washington;na;1985;Traditional Thrash Metal",
"Wargasm;Estados Unidos;Massachusetts;na;1982;Traditional Thrash Metal",
"Meliah Rage;Estados Unidos;Massachusetts;na;1985;Traditional Thrash Metal|Speed/Thrash Metal",
"Voivod;Canadá;Jonquière, Quebec;na;1982;Canadian Thrash Metal|Progressive Thrash Metal",
"Obliveon;Canadá;Montreal, Quebec;na;1987;Canadian Thrash Metal|Technical Thrash Metal",
"Anonymus;Canadá;Montreal, Quebec;na;1989;Canadian Thrash Metal",
"D.B.C.;Canadá;Montreal, Quebec;na;1985;Canadian Thrash Metal",
"Annihilator;Canadá;Ottawa, Ontário;na;1984;Canadian Thrash Metal|Technical Thrash Metal",
"Exciter;Canadá;Ottawa, Ontário;na;1978;Canadian Thrash Metal|Speed/Thrash Metal",
"Razor;Canadá;Guelph, Ontário;na;1983;Canadian Thrash Metal|Speed/Thrash Metal",
"Anvil;Canadá;Toronto, Ontário;na;1978;Canadian Thrash Metal|Speed/Thrash Metal",
"Sacrifice;Canadá;Toronto, Ontário;na;1983;Canadian Thrash Metal",
"Slaughter;Canadá;Toronto, Ontário;na;1984;Canadian Thrash Metal",
"Piledriver;Canadá;Toronto, Ontário;na;1984;Canadian Thrash Metal",
"Beyond Possession;Canadá;Calgary, Alberta;na;1985;Canadian Thrash Metal|Crossover Thrash",
"Warsenal;Canadá;Joliette, Quebec;na;2012;Canadian Thrash Metal|Speed/Thrash Metal",
"Striker;Canadá;Edmonton, Alberta;na;2007;Speed/Thrash Metal",
"Skull Fist;Canadá;Toronto, Ontário;na;2006;Speed Metal",
"Cauldron;Canadá;Toronto, Ontário;na;2006;Heavy Metal",
"Transmetal;México;Cidade do México;ca;1987;Traditional Thrash Metal",
"Strike Master;México;Cidade do México;ca;2005;Traditional Thrash Metal",
"Chemicide;Costa Rica;San José;ca;;Traditional Thrash Metal",
"Sepultura;Brasil;Belo Horizonte, Minas Gerais;sa;1984;Brazilian Thrash Metal",
"Sarcófago;Brasil;Belo Horizonte, Minas Gerais;sa;1985;Brazilian Thrash Metal|Blackened Thrash Metal",
"Chakal;Brasil;Belo Horizonte, Minas Gerais;sa;1987;Brazilian Thrash Metal",
"Mutilator;Brasil;Belo Horizonte, Minas Gerais;sa;1985;Brazilian Thrash Metal",
"Holocausto;Brasil;Belo Horizonte, Minas Gerais;sa;1985;Brazilian Thrash Metal",
"Overdose;Brasil;Belo Horizonte, Minas Gerais;sa;1983;Brazilian Thrash Metal|Speed/Thrash Metal",
"Witchhammer;Brasil;Belo Horizonte, Minas Gerais;sa;1986;Brazilian Thrash Metal",
"Korzus;Brasil;São Paulo, São Paulo;sa;1983;Brazilian Thrash Metal",
"Executer;Brasil;Amparo, São Paulo;sa;1987;Brazilian Thrash Metal",
"Anthares;Brasil;São Paulo, São Paulo;sa;1985;Brazilian Thrash Metal",
"Vulcano;Brasil;Santos, São Paulo;sa;1981;Brazilian Thrash Metal|Blackened Thrash Metal",
"Acid Storm;Brasil;São Paulo, São Paulo;sa;1986;Brazilian Thrash Metal",
"Ratos de Porão;Brasil;São Paulo, São Paulo;sa;1981;Brazilian Thrash Metal|Crossover Thrash",
"Dorsal Atlântica;Brasil;Rio de Janeiro, Rio de Janeiro;sa;1981;Brazilian Thrash Metal",
"Taurus;Brasil;Rio de Janeiro, Rio de Janeiro;sa;1985;Brazilian Thrash Metal",
"Metralion;Brasil;Rio de Janeiro, Rio de Janeiro;sa;1984;Brazilian Thrash Metal",
"Azul Limão;Brasil;Rio de Janeiro, Rio de Janeiro;sa;1981;Brazilian Thrash Metal|Speed/Thrash Metal",
"Distraught;Brasil;Porto Alegre, Rio Grande do Sul;sa;1990;Brazilian Thrash Metal",
"Leviaethan;Brasil;Porto Alegre, Rio Grande do Sul;sa;1983;Brazilian Thrash Metal",
"Violator;Brasil;Brasília, Distrito Federal;sa;2002;Brazilian Thrash Metal",
"Woslom;Brasil;São Paulo, São Paulo;sa;1997;Brazilian Thrash Metal",
"Claustrofobia;Brasil;São Paulo, São Paulo;sa;1993;Brazilian Thrash Metal",
"Torture Squad;Brasil;São Paulo, São Paulo;sa;1990;Brazilian Thrash Metal",
"Bywar;Brasil;São Paulo, São Paulo;sa;1997;Brazilian Thrash Metal",
"V8;Argentina;Buenos Aires;sa;1979;Traditional Thrash Metal|Speed/Thrash Metal",
"Hermética;Argentina;Buenos Aires;sa;1988;Traditional Thrash Metal",
"Horcas;Argentina;Buenos Aires;sa;1988;Traditional Thrash Metal",
"Lethal;Argentina;Buenos Aires;sa;1987;Traditional Thrash Metal",
"Nepal;Argentina;Buenos Aires;sa;1984;Traditional Thrash Metal",
"Malón;Argentina;Buenos Aires;sa;1995;Traditional Thrash Metal",
"Serpentor;Argentina;;sa;1998;Traditional Thrash Metal",
"Criminal;Chile;Santiago;sa;1991;Traditional Thrash Metal",
"Pentagram Chile;Chile;Santiago;sa;1985;Traditional Thrash Metal",
"Necrosis;Chile;Santiago;sa;1985;Traditional Thrash Metal",
"Dorso;Chile;Santiago;sa;1984;Traditional Thrash Metal",
"Massakre;Chile;;sa;1986;Traditional Thrash Metal",
"Execrator;Chile;;sa;;Traditional Thrash Metal",
"Neurosis;Colômbia;Bogotá;sa;1987;Traditional Thrash Metal",
"Darkness;Colômbia;;sa;;Traditional Thrash Metal",
"Armagedon;Peru;Lima;sa;;Traditional Thrash Metal",
"Curriculum Mortis;Peru;;sa;;Traditional Thrash Metal",
"Krueger;Venezuela;;sa;;Traditional Thrash Metal",
"Chopper;Uruguai;Montevidéu;sa;;Traditional Thrash Metal",
"Alvacast;Uruguai;Montevidéu;sa;1985;Traditional Thrash Metal",
"Basca;Equador;Cuenca;sa;;Traditional Thrash Metal",
"Total Death;Equador;Quito;sa;;Traditional Thrash Metal",
"Alcoholika La Christo;Bolívia;La Paz;sa;;Traditional Thrash Metal",
"Rushmore;Paraguai;;sa;;Traditional Thrash Metal",
"Patriarca;Paraguai;Assunção;sa;;Traditional Thrash Metal",
"Kreator;Alemanha;Essen;eu;1982;Teutonic Thrash Metal",
"Sodom;Alemanha;Gelsenkirchen;eu;1981;Teutonic Thrash Metal",
"Destruction;Alemanha;Weil am Rhein;eu;1982;Teutonic Thrash Metal",
"Tankard;Alemanha;Frankfurt;eu;1982;Teutonic Thrash Metal",
"Holy Moses;Alemanha;Aachen;eu;1980;Teutonic Thrash Metal",
"Exumer;Alemanha;Wiesbaden;eu;1985;Teutonic Thrash Metal",
"Assassin;Alemanha;Düsseldorf;eu;1985;Teutonic Thrash Metal",
"Living Death;Alemanha;Velbert;eu;1980;Teutonic Thrash Metal|Speed/Thrash Metal",
"Darkness;Alemanha;Essen;eu;1984;Teutonic Thrash Metal",
"Paradox;Alemanha;Würzburg;eu;1986;Teutonic Thrash Metal",
"Protector;Alemanha;Wolfsburg;eu;1986;Teutonic Thrash Metal",
"Vendetta;Alemanha;Schweinfurt;eu;1984;Teutonic Thrash Metal",
"Mekong Delta;Alemanha;;eu;1985;Teutonic Thrash Metal|Technical Thrash Metal|Progressive Thrash Metal",
"Onslaught;Reino Unido;Bristol, Inglaterra;eu;1982;British Thrash Metal",
"Sabbat;Reino Unido;Nottingham, Inglaterra;eu;1985;British Thrash Metal",
"Xentrix;Reino Unido;Preston, Inglaterra;eu;1985;British Thrash Metal",
"Acid Reign;Reino Unido;Inglaterra;eu;1985;British Thrash Metal",
"Re-Animator;Reino Unido;Leeds, Inglaterra;eu;1987;British Thrash Metal",
"Slammer;Reino Unido;Inglaterra;eu;;British Thrash Metal",
"Atomkraft;Reino Unido;Newcastle, Inglaterra;eu;1981;British Thrash Metal|Speed/Thrash Metal",
"Sacrilege;Reino Unido;Birmingham, Inglaterra;eu;1984;British Thrash Metal",
"Gama Bomb;Reino Unido;Irlanda do Norte;eu;2002;British Thrash Metal",
"Coroner;Suíça;Zurique;eu;1983;Swiss Thrash Metal|Technical Thrash Metal",
"Celtic Frost;Suíça;Zurique;eu;1984;Swiss Thrash Metal|Blackened Thrash Metal",
"Messiah;Suíça;Zurique;eu;1984;Swiss Thrash Metal",
"Poltergeist;Suíça;;eu;1985;Swiss Thrash Metal",
"Artillery;Dinamarca;Copenhague;eu;1982;Technical Thrash Metal",
"Invocator;Dinamarca;Esbjerg;eu;1986;Technical Thrash Metal",
"Hatesphere;Dinamarca;Aarhus;eu;1998;Traditional Thrash Metal",
"Essence;Dinamarca;Vejle;eu;2005;Traditional Thrash Metal",
"Mezzrow;Suécia;Nyköping;eu;1988;Traditional Thrash Metal",
"Merciless;Suécia;Strängnäs;eu;1986;Traditional Thrash Metal",
"The Haunted;Suécia;Gotemburgo;eu;1996;Traditional Thrash Metal",
"Witchery;Suécia;Linköping;eu;1997;Blackened Thrash Metal",
"Carnal Forge;Suécia;Sala;eu;1997;Traditional Thrash Metal",
"F.K.Ü.;Suécia;Uppsala;eu;1987;Traditional Thrash Metal|Crossover Thrash",
"Kat;Polônia;Katowice;eu;1979;Traditional Thrash Metal",
"Acid Drinkers;Polônia;Poznań;eu;1986;Traditional Thrash Metal|Crossover Thrash",
"Turbo;Polônia;Poznań;eu;1980;Speed/Thrash Metal",
"Alastor;Polônia;Kutno;eu;1986;Traditional Thrash Metal",
"Bulldozer;Itália;Milão;eu;1980;Traditional Thrash Metal",
"Necrodeath;Itália;Gênova;eu;1984;Traditional Thrash Metal",
"Schizo;Itália;Catânia;eu;1984;Traditional Thrash Metal",
"Extrema;Itália;Milão;eu;1986;Traditional Thrash Metal",
"Loudblast;França;Lille;eu;1985;Traditional Thrash Metal",
"Massacra;França;;eu;1986;Traditional Thrash Metal",
"Agressor;França;Antibes;eu;1986;Traditional Thrash Metal",
"No Return;França;Paris;eu;1989;Traditional Thrash Metal",
"Legion;Espanha;Barcelona;eu;1986;Traditional Thrash Metal",
"Crisix;Espanha;Igualada;eu;2008;Traditional Thrash Metal",
"Muro;Espanha;Madri;eu;1981;Speed/Thrash Metal",
"Soziedad Alkoholika;Espanha;Vitoria-Gasteiz;eu;1988;Crossover Thrash",
"Angelus Apatrida;Espanha;Albacete;eu;2000;Traditional Thrash Metal",
"Pestilence;Países Baixos;Enschede;eu;1986;Technical Thrash Metal|Death Metal|Technical Death Metal",
"Thanatos;Países Baixos;Roterdã;eu;1984;Traditional Thrash Metal",
"Mandator;Países Baixos;;eu;1983;Traditional Thrash Metal",
"Dead Head;Países Baixos;Kampen;eu;1989;Traditional Thrash Metal",
"Suicidal Angels;Grécia;Atenas;eu;2001;Traditional Thrash Metal",
"Bio-Cancer;Grécia;Atenas;eu;2010;Traditional Thrash Metal",
"Flames;Grécia;Atenas;eu;1984;Traditional Thrash Metal",
"Sacred Sin;Portugal;;eu;1991;Traditional Thrash Metal",
"R.A.M.P.;Portugal;Seixal;eu;1989;Traditional Thrash Metal",
"Switchtense;Portugal;;eu;2002;Traditional Thrash Metal",
"Debustrol;República Tcheca;Mladá Boleslav;eu;1986;Traditional Thrash Metal",
"Törr;República Tcheca;Praga;eu;1977;Blackened Thrash Metal",
"Catastrofy;Eslováquia;Bratislava;eu;2005;Traditional Thrash Metal",
"Disharmonic Orchestra;Áustria;Klagenfurt;eu;1987;Progressive Thrash Metal",
"Moby Dick;Hungria;Sopron;eu;1980;Traditional Thrash Metal",
"Tormentor;Hungria;Budapeste;eu;1986;Blackened Thrash Metal",
"Cyclone;Bélgica;;eu;1981;Traditional Thrash Metal",
"Channel Zero;Bélgica;Bruxelas;eu;1990;Traditional Thrash Metal",
"Evil Invaders;Bélgica;Leopoldsburg;eu;2007;Speed/Thrash Metal",
"Stone;Finlândia;Helsinque;eu;1985;Traditional Thrash Metal",
"Prestige;Finlândia;Tampere;eu;1987;Traditional Thrash Metal",
"A.R.G.;Finlândia;Kuusamo;eu;1987;Traditional Thrash Metal",
"Aura Noir;Noruega;Oslo;eu;1993;Blackened Thrash Metal",
"Nocturnal Breed;Noruega;Oslo;eu;1993;Blackened Thrash Metal",
"Aspid;Rússia;;eu;1988;Technical Thrash Metal",
"Shah;Rússia;Moscou;eu;1985;Traditional Thrash Metal",
"Master;Rússia;Moscou;eu;1987;Traditional Thrash Metal",
"Hell:On;Ucrânia;Zaporizhzhia;eu;2005;Traditional Thrash Metal",
"Reabilitator;Ucrânia;;eu;2010;Traditional Thrash Metal",
"Heller;Sérvia;Belgrado;eu;1984;Traditional Thrash Metal",
"Quasarborn;Sérvia;Belgrado;eu;2016;Technical Thrash Metal",
"Evil Blood;Croácia;Zagreb;eu;1982;Traditional Thrash Metal",
"War-Head;Croácia;Osijek;eu;2002;Traditional Thrash Metal",
"Sarcasm;Eslovênia;;eu;1987;Traditional Thrash Metal",
"Er Malak;Bulgária;;eu;;Traditional Thrash Metal",
"Altar;Romênia;Cluj-Napoca;eu;1991;Traditional Thrash Metal",
"Trooper;Romênia;Târgoviște;eu;1995;Traditional Thrash Metal",
"Sabbat;Japão;Tóquio;as;1983;Japanese Thrash Metal|Blackened Thrash Metal",
"United;Japão;Tóquio;as;1981;Japanese Thrash Metal",
"Ritual Carnage;Japão;Tóquio;as;1993;Japanese Thrash Metal",
"Fastkill;Japão;Tóquio;as;1996;Japanese Thrash Metal",
"Abigail;Japão;Tóquio;as;1992;Japanese Thrash Metal|Blackened Thrash Metal",
"Outrage;Japão;Nagoya;as;1982;Japanese Thrash Metal",
"Gargoyle;Japão;Osaka;as;1987;Japanese Thrash Metal",
"Jurassic Jade;Japão;Osaka;as;1985;Japanese Thrash Metal",
"Metalucifer;Japão;;as;1995;Japanese Thrash Metal",
"Rosenfeld;Japão;;as;1986;Japanese Thrash Metal",
"Seringai;Indonésia;Jacarta;as;2002;Traditional Thrash Metal",
"Forgotten;Indonésia;Bandung;as;1994;Traditional Thrash Metal",
"Cromok;Malásia;;as;1987;Traditional Thrash Metal",
"Sil Khannaz;Malásia;;as;1987;Traditional Thrash Metal",
"Langsuyr;Malásia;;as;1991;Blackened Thrash Metal",
"Impiety;Singapura;Singapura;as;1988;Blackened Thrash Metal",
"Rudra;Singapura;Singapura;as;1992;Traditional Thrash Metal",
"Deus Ex Machina;Singapura;Singapura;as;2004;Progressive Thrash Metal",
"Mass Hypnosia;Filipinas;;as;2009;Traditional Thrash Metal",
"Intolerant;Filipinas;;as;;Traditional Thrash Metal",
"Kryptos;Índia;Bangalore;as;1998;Traditional Thrash Metal",
"Chaos;Índia;Thiruvananthapuram;as;2005;Traditional Thrash Metal",
"Inner Sanctum;Índia;Bangalore;as;2006;Traditional Thrash Metal",
"Hammercult;Israel;Tel Aviv;as;2010;Traditional Thrash Metal",
"Shredhead;Israel;;as;2009;Traditional Thrash Metal",
"Pentagram (Mezarkabul);Turquia;Istambul;as;1986;Traditional Thrash Metal",
"Suffocated;China;Pequim;as;1997;Traditional Thrash Metal",
"Explosicum;China;;as;2008;Traditional Thrash Metal",
"Chthonic;Taiwan;Taipei;as;1995;Blackened Thrash Metal",
"Anthelion;Taiwan;;as;2001;Traditional Thrash Metal",
"Crash;Coreia do Sul;Seul;as;1991;Traditional Thrash Metal",
"Method;Coreia do Sul;;as;2002;Traditional Thrash Metal",
"Surrender of Divinity;Tailândia;Bangcoc;as;1996;Blackened Thrash Metal",
"Powersurge;Bangladesh;Daca;as;2006;Traditional Thrash Metal",
"Ugra Karma;Nepal;Catmandu;as;2000;Traditional Thrash Metal",
"Takatak;Paquistão;Lahore;as;2009;Progressive Thrash Metal",
"King Ly Chee;Hong Kong;Hong Kong;as;1999;Crossover Thrash",
"Mortal Sin;Austrália;Sydney;oc;1985;Traditional Thrash Metal",
"Addictive;Austrália;Sydney;oc;1988;Traditional Thrash Metal",
"Armoured Angel;Austrália;Camberra;oc;1982;Traditional Thrash Metal",
"Hobbs' Angel of Death;Austrália;Melbourne;oc;1987;Traditional Thrash Metal",
"Nothing Sacred;Austrália;Melbourne;oc;1983;Traditional Thrash Metal",
"Harlott;Austrália;Melbourne;oc;2006;Traditional Thrash Metal",
"In Malice's Wake;Austrália;Melbourne;oc;2002;Traditional Thrash Metal",
"Desecrator;Austrália;Melbourne;oc;2008;Traditional Thrash Metal",
"Hidden Intent;Austrália;Adelaide;oc;2011;Traditional Thrash Metal",
"Demoniac;Nova Zelândia;;oc;1993;Blackened Thrash Metal",
"Subtract;Nova Zelândia;Auckland;oc;;Traditional Thrash Metal",
"Sacrifist;África do Sul;;af;;Traditional Thrash Metal",
"Agro;África do Sul;Joanesburgo;af;1992;Traditional Thrash Metal",
"Voice of Destruction;África do Sul;Cidade do Cabo;af;;Traditional Thrash Metal",
"Terminatryx;África do Sul;Cidade do Cabo;af;2002;Traditional Thrash Metal",
"Wrust;Botsuana;Gaborone;af;2000;Traditional Thrash Metal",
"Scarab;Egito;Cairo;af;2006;Death Metal|Old School Death Metal",
"Tselatra;Madagascar;;af;;Traditional Thrash Metal",
/* Death metal — América do Norte */
"Death;Estados Unidos;Orlando, Flórida;na;1983;Death Metal|Progressive Death Metal",
"Morbid Angel;Estados Unidos;Tampa, Flórida;na;1983;Death Metal|Old School Death Metal",
"Obituary;Estados Unidos;Tampa, Flórida;na;1984;Death Metal|Old School Death Metal",
"Deicide;Estados Unidos;Tampa, Flórida;na;1987;Death Metal|Old School Death Metal",
"Cannibal Corpse;Estados Unidos;Buffalo, Nova York;na;1988;Death Metal|Brutal Death Metal",
"Suffocation;Estados Unidos;Centereach, Nova York;na;1988;Death Metal|Brutal Death Metal|Technical Death Metal",
"Immolation;Estados Unidos;Yonkers, Nova York;na;1986;Death Metal|Old School Death Metal",
"Incantation;Estados Unidos;Johnstown, Pensilvânia;na;1989;Death Metal|Old School Death Metal",
"Autopsy;Estados Unidos;Concord, Califórnia;na;1987;Death Metal|Death/Doom Metal",
"Possessed;Estados Unidos;El Sobrante, Califórnia;na;1982;Death Metal|Death/Thrash Metal",
"Nile;Estados Unidos;Greenville, Carolina do Sul;na;1993;Death Metal|Technical Death Metal",
"Dying Fetus;Estados Unidos;Upper Marlboro, Maryland;na;1991;Death Metal|Brutal Death Metal",
"Cryptopsy;Canadá;Montreal, Quebec;na;1988;Death Metal|Technical Death Metal",
"Kataklysm;Canadá;Montreal, Quebec;na;1991;Death Metal|Melodic Death Metal",
"Gorguts;Canadá;Sherbrooke, Quebec;na;1989;Death Metal|Technical Death Metal|Progressive Death Metal",
/* Death metal — América Central e Caribe */
"Cenotaph;México;Cidade do México;ca;1988;Death Metal|Old School Death Metal",
/* Death metal — América do Sul */
"Krisiun;Brasil;Ijuí, Rio Grande do Sul;sa;1990;Death Metal|Brutal Death Metal",
"NervoChaos;Brasil;São Paulo, São Paulo;sa;1996;Death Metal|Old School Death Metal",
"Headhunter D.C.;Brasil;Salvador, Bahia;sa;1987;Death Metal|Old School Death Metal",
"Mystifier;Brasil;Salvador, Bahia;sa;1989;Death Metal|Blackened Death Metal",
"Masacre;Colômbia;Medellín;sa;1988;Death Metal|Old School Death Metal",
"Mortem;Peru;Lima;sa;1986;Death Metal|Blackened Death Metal",
"Atomic Aggressor;Chile;Santiago;sa;1985;Death Metal|Old School Death Metal",
/* Death metal — Europa */
"Entombed;Suécia;Estocolmo;eu;1987;Death Metal|Swedish Death Metal",
"Dismember;Suécia;Estocolmo;eu;1988;Death Metal|Swedish Death Metal",
"Grave;Suécia;Visby, Gotland;eu;1986;Death Metal|Swedish Death Metal",
"Unleashed;Suécia;Estocolmo;eu;1989;Death Metal|Swedish Death Metal",
"At the Gates;Suécia;Gotemburgo;eu;1990;Death Metal|Melodic Death Metal",
"Arch Enemy;Suécia;Halmstad;eu;1995;Death Metal|Melodic Death Metal",
"Amon Amarth;Suécia;Tumba;eu;1992;Death Metal|Melodic Death Metal",
"Bloodbath;Suécia;Estocolmo;eu;1998;Death Metal|Swedish Death Metal",
"Amorphis;Finlândia;Helsinque;eu;1990;Death Metal|Melodic Death Metal|Progressive Metal",
"Children of Bodom;Finlândia;Espoo;eu;1993;Death Metal|Melodic Death Metal",
"Insomnium;Finlândia;Joensuu;eu;1997;Death Metal|Melodic Death Metal",
"Cadaver;Noruega;Råde;eu;1988;Death Metal|Old School Death Metal",
"Illdisposed;Dinamarca;Aarhus;eu;1991;Death Metal|Melodic Death Metal",
"Bolt Thrower;Reino Unido;Coventry, Inglaterra;eu;1986;Death Metal|Old School Death Metal",
"Carcass;Reino Unido;Liverpool, Inglaterra;eu;1985;Death Metal|Melodic Death Metal|Grindcore",
"Napalm Death;Reino Unido;Meriden, Inglaterra;eu;1981;Death Metal|Grindcore",
"Benediction;Reino Unido;Birmingham, Inglaterra;eu;1989;Death Metal|Old School Death Metal",
"Asphyx;Países Baixos;Oldenzaal;eu;1987;Death Metal|Death/Doom Metal",
"Gorefest;Países Baixos;Goes;eu;1989;Death Metal|Old School Death Metal",
"Sinister;Países Baixos;Schiedam;eu;1988;Death Metal|Old School Death Metal",
"Morgoth;Alemanha;Meschede;eu;1985;Death Metal|Old School Death Metal",
"Necrophagist;Alemanha;Karlsruhe;eu;1992;Death Metal|Technical Death Metal",
"Obscura;Alemanha;Landshut;eu;2002;Death Metal|Technical Death Metal|Progressive Death Metal",
"Vader;Polônia;Olsztyn;eu;1983;Death Metal|Death/Thrash Metal",
"Behemoth;Polônia;Gdańsk;eu;1991;Death Metal|Blackened Death Metal",
"Decapitated;Polônia;Krosno;eu;1996;Death Metal|Technical Death Metal",
"Gojira;França;Bayonne;eu;1996;Death Metal|Progressive Death Metal",
"Benighted;França;Saint-Étienne;eu;1998;Death Metal|Brutal Death Metal",
"Fleshgod Apocalypse;Itália;Perugia;eu;2007;Death Metal|Symphonic Death Metal|Technical Death Metal",
"Avulsed;Espanha;Madri;eu;1991;Death Metal|Old School Death Metal",
"Septicflesh;Grécia;Atenas;eu;1990;Death Metal|Symphonic Death Metal",
"Aborted;Bélgica;Waregem;eu;1995;Death Metal|Brutal Death Metal",
"Belphegor;Áustria;Salzburgo;eu;1991;Death Metal|Blackened Death Metal",
"Krabathor;República Tcheca;Uherské Hradiště;eu;1984;Death Metal|Old School Death Metal",
/* Death metal — Ásia */
"Defiled;Japão;Tóquio;as;1992;Death Metal|Brutal Death Metal",
"Coffins;Japão;Tóquio;as;1996;Death Metal|Death/Doom Metal",
"Jasad;Indonésia;Bandung;as;1990;Death Metal|Brutal Death Metal",
"Deadsquad;Indonésia;Jacarta;as;2006;Death Metal|Technical Death Metal",
"Demonic Resurrection;Índia;Mumbai;as;2000;Death Metal|Blackened Death Metal|Symphonic Death Metal",
"Melechesh;Israel;Jerusalém;as;1993;Death Metal|Blackened Death Metal",
/* Death metal — Oceania */
"Psycroptic;Austrália;Hobart, Tasmânia;oc;1999;Death Metal|Technical Death Metal",
"Disembowelment;Austrália;Melbourne;oc;1989;Death Metal|Death/Doom Metal",
"Ulcerate;Nova Zelândia;Auckland;oc;2000;Death Metal|Technical Death Metal|Progressive Death Metal",
/* Death metal — África */
"Vulvodynia;África do Sul;Durban;af;2013;Death Metal|Brutal Death Metal",
/* Black metal */
"Mayhem;Noruega;Langhus;eu;1984;Black Metal",
"Darkthrone;Noruega;Kolbotn;eu;1986;Black Metal",
"Immortal;Noruega;Bergen;eu;1991;Black Metal",
"Emperor;Noruega;Notodden;eu;1991;Black Metal|Metal Sinfônico|Symphonic Metal",
"Satyricon;Noruega;Oslo;eu;1991;Black Metal",
"Dimmu Borgir;Noruega;Oslo;eu;1993;Black Metal|Metal Sinfônico|Symphonic Metal",
"Marduk;Suécia;Norrköping;eu;1990;Black Metal",
"Watain;Suécia;Uppsala;eu;1998;Black Metal",
"Dissection;Suécia;Strömstad;eu;1989;Black Metal|Melodic Death Metal",
"Rotting Christ;Grécia;Atenas;eu;1987;Black Metal",
"Mgła;Polônia;Cracóvia;eu;2000;Black Metal",
"Amen Corner;Brasil;Curitiba, Paraná;sa;1992;Black Metal",
"Wolves in the Throne Room;Estados Unidos;Olympia, Washington;na;2002;Black Metal",
/* Doom metal — tradicional */
"Black Sabbath;Reino Unido;Birmingham, Inglaterra;eu;1968;Doom Metal|Doom Tradicional|Heavy Metal Tradicional",
"Candlemass;Suécia;Estocolmo;eu;1984;Doom Metal|Doom Tradicional|Epic Doom Metal",
"Saint Vitus;Estados Unidos;Los Angeles, Califórnia;na;1979;Doom Metal|Doom Tradicional",
"Pentagram;Estados Unidos;Alexandria, Virgínia;na;1971;Doom Metal|Doom Tradicional",
"Trouble;Estados Unidos;Chicago, Illinois;na;1979;Doom Metal|Doom Tradicional",
/* Doom metal — death-doom */
"Paradise Lost;Reino Unido;Halifax, Inglaterra;eu;1988;Death-Doom|Doom Metal|Metal Gótico|Gothic Metal",
"My Dying Bride;Reino Unido;Bradford, Inglaterra;eu;1990;Death-Doom|Doom Metal|Metal Gótico|Gothic Metal",
"Anathema;Reino Unido;Liverpool, Inglaterra;eu;1990;Death-Doom|Doom Metal|Metal Progressivo|Progressive Metal",
"Katatonia;Suécia;Estocolmo;eu;1991;Death-Doom|Doom Metal|Metal Progressivo|Progressive Metal",
"Swallow the Sun;Finlândia;Jyväskylä;eu;2000;Death-Doom|Doom Metal",
/* Doom metal — funeral doom */
"Skepticism;Finlândia;Riihimäki;eu;1991;Funeral Doom|Doom Metal",
"Esoteric;Reino Unido;Birmingham, Inglaterra;eu;1992;Funeral Doom|Doom Metal",
"Evoken;Estados Unidos;Lyndhurst, Nova Jersey;na;1994;Funeral Doom|Doom Metal|Death-Doom",
"Ahab;Alemanha;Heidelberg;eu;2004;Funeral Doom|Doom Metal",
/* Doom metal — stoner doom */
"Electric Wizard;Reino Unido;Wimborne, Inglaterra;eu;1993;Stoner Doom|Doom Metal",
"Sleep;Estados Unidos;San Jose, Califórnia;na;1990;Stoner Doom|Doom Metal",
"Kyuss;Estados Unidos;Palm Desert, Califórnia;na;1987;Stoner Doom|Doom Metal|Stoner Metal",
"Monolord;Suécia;Gotemburgo;eu;2013;Stoner Doom|Doom Metal",
/* Doom metal — sludge */
"Eyehategod;Estados Unidos;Nova Orleans, Louisiana;na;1988;Sludge Metal|Doom Metal",
"Crowbar;Estados Unidos;Nova Orleans, Louisiana;na;1990;Sludge Metal|Doom Metal",
"Acid Bath;Estados Unidos;Houma, Louisiana;na;1991;Sludge Metal|Doom Metal",
"Mastodon;Estados Unidos;Atlanta, Geórgia;na;2000;Sludge Metal|Doom Metal|Metal Progressivo|Progressive Metal",
/* Heavy metal tradicional e NWOBHM */
"Iron Maiden;Reino Unido;Londres, Inglaterra;eu;1975;NWOBHM|Heavy Metal Tradicional",
"Judas Priest;Reino Unido;Birmingham, Inglaterra;eu;1969;Heavy Metal Tradicional|NWOBHM",
"Saxon;Reino Unido;Barnsley, Inglaterra;eu;1977;NWOBHM|Heavy Metal Tradicional",
"Diamond Head;Reino Unido;Stourbridge, Inglaterra;eu;1976;NWOBHM|Heavy Metal Tradicional",
"Raven;Reino Unido;Newcastle upon Tyne, Inglaterra;eu;1974;NWOBHM|Heavy Metal Tradicional|Speed Metal",
"Accept;Alemanha;Solingen;eu;1976;Heavy Metal Tradicional",
"Running Wild;Alemanha;Hamburgo;eu;1976;Heavy Metal Tradicional|Speed Metal|Power Metal",
"Motörhead;Reino Unido;Londres, Inglaterra;eu;1975;Heavy Metal Tradicional|Speed Metal",
"Dio;Estados Unidos;Los Angeles, Califórnia;na;1982;Heavy Metal Tradicional",
"Manowar;Estados Unidos;Auburn, Nova York;na;1980;Heavy Metal Tradicional|Power Metal",
"Stress;Brasil;Belém, Pará;sa;1974;Heavy Metal Tradicional",
"Loudness;Japão;Osaka;as;1981;Heavy Metal Tradicional",
/* Power metal */
"Helloween;Alemanha;Hamburgo;eu;1984;Power Metal",
"Gamma Ray;Alemanha;Hamburgo;eu;1989;Power Metal",
"Blind Guardian;Alemanha;Krefeld;eu;1984;Power Metal",
"Stratovarius;Finlândia;Helsinque;eu;1984;Power Metal",
"Rhapsody of Fire;Itália;Trieste;eu;1993;Power Metal|Metal Sinfônico|Symphonic Metal",
"HammerFall;Suécia;Gotemburgo;eu;1993;Power Metal",
"Sabaton;Suécia;Falun;eu;1999;Power Metal",
"Angra;Brasil;São Paulo, São Paulo;sa;1991;Power Metal|Metal Progressivo|Progressive Metal",
"Shaman;Brasil;São Paulo, São Paulo;sa;2000;Power Metal",
"Viper;Brasil;São Paulo, São Paulo;sa;1985;Power Metal|Heavy Metal Tradicional",
"DragonForce;Reino Unido;Londres, Inglaterra;eu;1999;Power Metal",
/* Speed metal */
"Agent Steel;Estados Unidos;Los Angeles, Califórnia;na;1984;Speed Metal",
"Savage Grace;Estados Unidos;Los Angeles, Califórnia;na;1981;Speed Metal|Power Metal",
"Enforcer;Suécia;Arvika;eu;2004;Speed Metal|Heavy Metal Tradicional",
"Ranger;Finlândia;Helsinque;eu;2009;Speed Metal",
"Midnight;Estados Unidos;Cleveland, Ohio;na;2003;Speed Metal|Black Metal",
"Bütcher;Bélgica;Antuérpia;eu;2002;Speed Metal|Black Metal",
/* Groove metal */
"Machine Head;Estados Unidos;Oakland, Califórnia;na;1991;Groove Metal",
"Lamb of God;Estados Unidos;Richmond, Virgínia;na;1994;Groove Metal|Metalcore",
"Soulfly;Estados Unidos;Phoenix, Arizona;na;1997;Groove Metal|Nu Metal",
"Chimaira;Estados Unidos;Cleveland, Ohio;na;1998;Groove Metal|Metalcore",
"DevilDriver;Estados Unidos;Santa Barbara, Califórnia;na;2002;Groove Metal|Melodic Death Metal",
"Ektomorf;Hungria;Mezőkovácsháza;eu;1993;Groove Metal",
/* Melodic death metal */
"In Flames;Suécia;Gotemburgo;eu;1990;Melodic Death Metal|Death Metal Melódico",
"Dark Tranquillity;Suécia;Gotemburgo;eu;1989;Melodic Death Metal|Death Metal Melódico",
"Soilwork;Suécia;Helsingborg;eu;1995;Melodic Death Metal|Death Metal Melódico",
"Kalmah;Finlândia;Oulu;eu;1998;Melodic Death Metal|Death Metal Melódico",
"Omnium Gatherum;Finlândia;Kotka;eu;1996;Melodic Death Metal|Death Metal Melódico",
"Be'lakor;Austrália;Melbourne;oc;2004;Melodic Death Metal|Death Metal Melódico",
"The Black Dahlia Murder;Estados Unidos;Waterford, Michigan;na;2001;Melodic Death Metal|Death Metal Melódico",
/* Grindcore e deathgrind */
"Brutal Truth;Estados Unidos;Rochester, Nova York;na;1990;Grindcore",
"Terrorizer;Estados Unidos;Los Angeles, Califórnia;na;1987;Grindcore|Deathgrind",
"Nasum;Suécia;Örebro;eu;1992;Grindcore",
"Pig Destroyer;Estados Unidos;Alexandria, Virgínia;na;1997;Grindcore",
"Wormrot;Singapura;Singapura;as;2007;Grindcore",
"Cattle Decapitation;Estados Unidos;San Diego, Califórnia;na;1996;Deathgrind|Grindcore",
"Misery Index;Estados Unidos;Baltimore, Maryland;na;2001;Deathgrind|Grindcore",
/* Metal progressivo */
"Dream Theater;Estados Unidos;Boston, Massachusetts;na;1985;Metal Progressivo|Progressive Metal",
"Fates Warning;Estados Unidos;Hartford, Connecticut;na;1982;Metal Progressivo|Progressive Metal",
"Queensrÿche;Estados Unidos;Bellevue, Washington;na;1982;Metal Progressivo|Progressive Metal",
"Opeth;Suécia;Estocolmo;eu;1990;Metal Progressivo|Progressive Metal|Death Metal",
"Tool;Estados Unidos;Los Angeles, Califórnia;na;1990;Metal Progressivo|Progressive Metal",
"Between the Buried and Me;Estados Unidos;Raleigh, Carolina do Norte;na;2000;Metal Progressivo|Progressive Metal|Metalcore",
"Haken;Reino Unido;Londres, Inglaterra;eu;2007;Metal Progressivo|Progressive Metal",
"Leprous;Noruega;Notodden;eu;2001;Metal Progressivo|Progressive Metal",
/* Folk, pagan e viking metal */
"Bathory;Suécia;Estocolmo;eu;1983;Viking Metal|Black Metal|Folk Metal",
"Enslaved;Noruega;Haugesund;eu;1991;Viking Metal|Black Metal|Folk Metal|Metal Progressivo|Progressive Metal",
"Finntroll;Finlândia;Helsinque;eu;1997;Folk Metal|Black Metal",
"Korpiklaani;Finlândia;Lahti;eu;1993;Folk Metal",
"Eluveitie;Suíça;Winterthur;eu;2002;Folk Metal|Melodic Death Metal",
"Týr;Ilhas Faroé;Tórshavn;eu;1998;Folk Metal|Viking Metal",
"Arkona;Rússia;Moscou;eu;2002;Folk Metal|Pagan Metal",
"Moonsorrow;Finlândia;Helsinque;eu;1995;Pagan Metal|Folk Metal|Black Metal",
"Primordial;Irlanda;Skerries;eu;1987;Pagan Metal|Black Metal|Folk Metal",
"Tuatha de Danann;Brasil;Varginha, Minas Gerais;sa;1995;Folk Metal",
/* Metal sinfônico */
"Nightwish;Finlândia;Kitee;eu;1996;Metal Sinfônico|Symphonic Metal|Power Metal",
"Epica;Países Baixos;Reuver;eu;2002;Metal Sinfônico|Symphonic Metal",
"Within Temptation;Países Baixos;Waddinxveen;eu;1996;Metal Sinfônico|Symphonic Metal|Metal Gótico|Gothic Metal",
"Kamelot;Estados Unidos;Tampa, Flórida;na;1987;Metal Sinfônico|Symphonic Metal|Power Metal",
"Therion;Suécia;Upplands Väsby;eu;1987;Metal Sinfônico|Symphonic Metal",
"Xandria;Alemanha;Bielefeld;eu;1997;Metal Sinfônico|Symphonic Metal",
"Delain;Países Baixos;Zwolle;eu;2002;Metal Sinfônico|Symphonic Metal",
/* Metal gótico */
"Type O Negative;Estados Unidos;Brooklyn, Nova York;na;1989;Metal Gótico|Gothic Metal|Doom Metal",
"Lacuna Coil;Itália;Milão;eu;1994;Metal Gótico|Gothic Metal",
"Moonspell;Portugal;Amadora;eu;1989;Metal Gótico|Gothic Metal",
"Tiamat;Suécia;Täby;eu;1987;Metal Gótico|Gothic Metal|Death-Doom",
"The Gathering;Países Baixos;Oss;eu;1989;Metal Gótico|Gothic Metal|Metal Progressivo|Progressive Metal",
"Tristania;Noruega;Stavanger;eu;1996;Metal Gótico|Gothic Metal|Metal Sinfônico|Symphonic Metal",
"HIM;Finlândia;Helsinque;eu;1991;Metal Gótico|Gothic Metal",
/* Nu metal */
"Korn;Estados Unidos;Bakersfield, Califórnia;na;1993;Nu Metal",
"Deftones;Estados Unidos;Sacramento, Califórnia;na;1988;Nu Metal",
"Slipknot;Estados Unidos;Des Moines, Iowa;na;1995;Nu Metal|Groove Metal",
"Limp Bizkit;Estados Unidos;Jacksonville, Flórida;na;1994;Nu Metal",
"Linkin Park;Estados Unidos;Agoura Hills, Califórnia;na;1996;Nu Metal",
"System of a Down;Estados Unidos;Glendale, Califórnia;na;1994;Nu Metal",
"Disturbed;Estados Unidos;Chicago, Illinois;na;1994;Nu Metal",
"Mudvayne;Estados Unidos;Peoria, Illinois;na;1996;Nu Metal",
/* Metalcore */
"Killswitch Engage;Estados Unidos;Westfield, Massachusetts;na;1999;Metalcore",
"As I Lay Dying;Estados Unidos;San Diego, Califórnia;na;2000;Metalcore",
"Trivium;Estados Unidos;Orlando, Flórida;na;1999;Metalcore",
"Bullet for My Valentine;Reino Unido;Bridgend, País de Gales;eu;1998;Metalcore",
"Parkway Drive;Austrália;Byron Bay;oc;2003;Metalcore",
"August Burns Red;Estados Unidos;Lancaster, Pensilvânia;na;2003;Metalcore",
"Architects;Reino Unido;Brighton, Inglaterra;eu;2004;Metalcore",
"Bring Me the Horizon;Reino Unido;Sheffield, Inglaterra;eu;2004;Metalcore",
/* Expansão Death Metal: 178 bandas novas, organizadas por continente e país */
"Archspire;Canadá;Vancouver;na;2007;Death Metal|Technical Death Metal",
"Augury;Canadá;Montreal, Quebec;na;2002;Death Metal|Progressive Death Metal",
"Beyond Creation;Canadá;Montreal, Quebec;na;2005;Death Metal|Technical Death Metal",
"Ex Deo;Canadá;Montreal, Quebec;na;2008;Death Metal|Symphonic Death Metal",
"Tomb Mold;Canadá;Toronto, Ontário;na;2015;Death Metal",
"Abnormality;Estados Unidos;Boston, Massachusetts;na;2005;Death Metal",
"Abysmal Dawn;Estados Unidos;Los Angeles, Califórnia;na;2003;Death Metal",
"Acheron;Estados Unidos;Pittsburgh, Pensilvânia;na;1988;Death Metal",
"Angelcorpse;Estados Unidos;Kansas City, Missouri;na;1995;Death Metal|Blackened Death Metal",
"Blood Incantation;Estados Unidos;Denver, Colorado;na;2011;Death Metal|Technical Death Metal",
"Brodequin;Estados Unidos;Knoxville, Tennessee;na;1998;Death Metal|Brutal Death Metal",
"Broken Flesh;Estados Unidos;Oklahoma City, Oklahoma;na;2004;Death Metal|Brutal Death Metal",
"Broken Hope;Estados Unidos;Chicago, Illinois;na;1988;Death Metal",
"Brutality;Estados Unidos;Tampa, Flórida;na;1986;Death Metal",
"Capharnaum;Estados Unidos;Avon, Connecticut;na;1993;Death Metal|Technical Death Metal",
"Deceased;Estados Unidos;Arlington, Virginia;na;1985;Death Metal",
"Decrepit Birth;Estados Unidos;Santa Cruz, Califórnia;na;2001;Death Metal|Technical Death Metal",
"Deeds of Flesh;Estados Unidos;Los Osos, Califórnia;na;1993;Death Metal|Technical Death Metal|Brutal Death Metal",
"Devourment;Estados Unidos;Dallas, Texas;na;1995;Death Metal|Brutal Death Metal|Slam Death Metal",
"Diabolic;Estados Unidos;Tampa, Flórida;na;1996;Death Metal",
"Disgorge;Estados Unidos;San Diego, Califórnia;na;1992;Death Metal|Brutal Death Metal",
"Exhumed;Estados Unidos;San José, Califórnia;na;1990;Death Metal",
"Frozen Soul;Estados Unidos;Fort Worth, Texas;na;2018;Death Metal",
"Gatecreeper;Estados Unidos;Phoenix, Arizona;na;2013;Death Metal",
"Goatwhore;Estados Unidos;Nova Orleans, Louisiana;na;1991;Death Metal|Blackened Death Metal",
"Goreaphobia;Estados Unidos;Filadélfia, Pensilvânia;na;1988;Death Metal",
"Gorgasm;Estados Unidos;Chicago, Illinois;na;1994;Death Metal|Brutal Death Metal",
"Hate Eternal;Estados Unidos;St. Petersburg, Flórida;na;1997;Death Metal",
"Horrendous;Estados Unidos;Filadélfia, Pensilvânia;na;2009;Death Metal",
"Immortal Bird;Estados Unidos;Chicago, Illinois;na;2013;Death Metal|Blackened Death Metal",
"Internal Bleeding;Estados Unidos;Long Island, Nova York;na;1991;Death Metal|Brutal Death Metal|Slam Death Metal",
"Jungle Rot;Estados Unidos;Kenosha, Wisconsin;na;1992;Death Metal",
"Malevolent Creation;Estados Unidos;Buffalo, Nova York;na;1987;Death Metal",
"Malignancy;Estados Unidos;Yonkers, Nova York;na;1992;Death Metal|Technical Death Metal|Brutal Death Metal",
"Monstrosity;Estados Unidos;Fort Lauderdale, Flórida;na;1990;Death Metal|Technical Death Metal",
"Morpheus Descends;Estados Unidos;Middletown, Nova York;na;1990;Death Metal",
"Necrophagia;Estados Unidos;Wellsville, Ohio;na;1983;Death Metal",
"Necrot;Estados Unidos;Oakland, Califórnia;na;2011;Death Metal",
"Nocturnus;Estados Unidos;Tampa, Flórida;na;1987;Death Metal|Technical Death Metal|Progressive Death Metal",
"Opprobrium;Estados Unidos;Metairie, Louisiana;na;1986;Death Metal",
"Order from Chaos;Estados Unidos;Kansas City, Missouri;na;1987;Death Metal",
"Origin;Estados Unidos;Topeka, Kansas;na;1997;Death Metal|Technical Death Metal",
"Pissgrave;Estados Unidos;Filadélfia, Pensilvânia;na;2013;Death Metal",
"Pyrexia;Estados Unidos;Long Island, Nova York;na;1990;Death Metal|Brutal Death Metal",
"Pyrrhon;Estados Unidos;Brooklyn, Nova York;na;2008;Death Metal|Technical Death Metal",
"Revocation;Estados Unidos;Boston, Massachusetts;na;2000;Death Metal|Technical Death Metal|Progressive Death Metal",
"Rivers of Nihil;Estados Unidos;Reading, Pensilvânia;na;2009;Death Metal|Technical Death Metal|Progressive Death Metal",
"Sanguisugabogg;Estados Unidos;Columbus, Ohio;na;2019;Death Metal|Brutal Death Metal|Slam Death Metal",
"Skeletal Remains;Estados Unidos;Whittier, Califórnia;na;2011;Death Metal",
"Skinless;Estados Unidos;South Glens Falls, Nova York;na;1992;Death Metal|Brutal Death Metal",
"The Faceless;Estados Unidos;Encino, Los Angeles, Califórnia;na;2004;Death Metal|Technical Death Metal",
"The Zenith Passage;Estados Unidos;Los Angeles, Califórnia;na;2012;Death Metal|Technical Death Metal",
"Undeath;Estados Unidos;Rochester, Nova York;na;2018;Death Metal",
"Vastum;Estados Unidos;São Francisco, Califórnia;na;2009;Death Metal",
"Vital Remains;Estados Unidos;Providence, Rhode Island;na;1988;Death Metal",
"Advent of Bedlam;Costa Rica;Heredia;ca;2007;Death Metal",
"Corpse Garden;Costa Rica;San José;ca;2009;Death Metal",
"The Chasm;México;Cidade do México;ca;1992;Death Metal",
"Crypta;Brasil;São Paulo;sa;2019;Death Metal",
"Funeratus;Brasil;Mococa, São Paulo;sa;1993;Death Metal",
"Imperious Malevolence;Brasil;Curitiba, Paraná;sa;1995;Death Metal",
"Lacerated and Carbonized;Brasil;Rio de Janeiro;sa;2006;Death Metal",
"Mental Horror;Brasil;Porto Alegre, Rio Grande do Sul;sa;1993;Death Metal|Brutal Death Metal",
"Nephasth;Brasil;Porto Alegre, Rio Grande do Sul;sa;1997;Death Metal|Brutal Death Metal",
"Nervosa;Brasil;São Paulo;sa;2010;Death Metal",
"Ophiolatry;Brasil;Pindamonhangaba, São Paulo;sa;1998;Death Metal",
"Queiron;Brasil;Capivari, São Paulo;sa;1995;Death Metal",
"Rebaelliun;Brasil;Porto Alegre, Rio Grande do Sul;sa;1998;Death Metal",
"Coprofago;Chile;Santiago;sa;1993;Death Metal|Technical Death Metal",
"Internal Suffering;Colômbia;Pereira;sa;1996;Death Metal|Brutal Death Metal",
"Anal Vomit;Peru;Lima;sa;1992;Death Metal|Blackened Death Metal",
"Goat Semen;Peru;Lima;sa;2000;Death Metal|Blackened Death Metal",
"Hadez;Peru;Lima;sa;1986;Death Metal",
"Debauchery;Alemanha;Stuttgart;eu;2000;Death Metal",
"Defeated Sanity;Alemanha;Dachsbach, Baviera;eu;1993;Death Metal|Technical Death Metal|Brutal Death Metal",
"Deserted Fear;Alemanha;Eisenberg;eu;2007;Death Metal",
"Endseeker;Alemanha;Hamburg;eu;2014;Death Metal",
"Fleshcrawl;Alemanha;Illertissen;eu;1987;Death Metal",
"Obscenity;Alemanha;Oldenburg;eu;1989;Death Metal",
"Pavor;Alemanha;Bonn, Renânia;eu;1987;Death Metal|Technical Death Metal",
"Revel in Flesh;Alemanha;Schorndorf;eu;2011;Death Metal",
"Baest;Dinamarca;Aarhus;eu;2015;Death Metal",
"Iniquity;Dinamarca;Copenhague;eu;1989;Death Metal|Technical Death Metal|Brutal Death Metal",
"Panzerchrist;Dinamarca;Aarhus;eu;1993;Death Metal|Blackened Death Metal",
"Dementor;Eslováquia;Púchov;eu;1988;Death Metal",
"Depresy;Eslováquia;Trenčín;eu;1998;Death Metal",
"Teitanblood;Espanha;Madrid;eu;2003;Death Metal",
"Wormed;Espanha;Madrid;eu;1998;Death Metal|Technical Death Metal|Brutal Death Metal",
"Demigod;Finlândia;Loimaa;eu;1990;Death Metal",
"Demilich;Finlândia;Kuopio;eu;1990;Death Metal|Technical Death Metal",
"Sotajumala;Finlândia;Jyväskylä;eu;1998;Death Metal",
"Torture Killer;Finlândia;Turku;eu;2002;Death Metal",
"Exocrine;França;Bordeaux;eu;2013;Death Metal|Technical Death Metal",
"Gorod;França;Bordeaux;eu;1997;Death Metal|Technical Death Metal",
"Mercyless;França;Mulhouse;eu;1987;Death Metal",
"Necrowretch;França;Valence;eu;2008;Death Metal|Blackened Death Metal",
"Svart Crown;França;Nice;eu;2004;Death Metal|Blackened Death Metal",
"Acid Death;Grécia;Athens;eu;1989;Death Metal|Technical Death Metal",
"Dead Congregation;Grécia;Athens;eu;2004;Death Metal",
"Inveracity;Grécia;Athens;eu;1997;Death Metal|Brutal Death Metal",
"Mass Infection;Grécia;Livadeia;eu;2003;Death Metal|Technical Death Metal|Brutal Death Metal",
"Sickening Horror;Grécia;Athens;eu;2002;Death Metal|Technical Death Metal",
"Terrordrome;Grécia;Thessaloniki;eu;2005;Death Metal|Technical Death Metal|Brutal Death Metal",
"Antropofagus;Itália;Gênova;eu;1997;Death Metal|Technical Death Metal|Brutal Death Metal",
"Devangelic;Itália;Roma;eu;2012;Death Metal|Brutal Death Metal",
"Gory Blister;Itália;Milão;eu;1991;Death Metal|Technical Death Metal",
"Hour of Penance;Itália;Roma;eu;1999;Death Metal|Technical Death Metal|Brutal Death Metal",
"Putridity;Itália;Alessandria;eu;2005;Death Metal|Brutal Death Metal",
"Sadist;Itália;Gênova;eu;1991;Death Metal|Technical Death Metal",
"Vomit the Soul;Itália;Varese;eu;1999;Death Metal|Brutal Death Metal|Slam Death Metal",
"Beheaded;Malta;Fgura;eu;1991;Death Metal",
"Aeternus;Noruega;Bergen;eu;1993;Death Metal|Blackened Death Metal",
"Blood Red Throne;Noruega;Kristiansand;eu;1998;Death Metal",
"Zyklon;Noruega;Notodden;eu;1998;Death Metal|Blackened Death Metal",
"God Dethroned;Países Baixos;Beilen;eu;1990;Death Metal|Blackened Death Metal",
"Hail of Bullets;Países Baixos;Rotterdam;eu;2006;Death Metal",
"Severe Torture;Países Baixos;Boxtel;eu;1997;Death Metal|Brutal Death Metal",
"Azarath;Polônia;Tczew;eu;1998;Death Metal|Blackened Death Metal",
"Deivos;Polônia;Lublin;eu;1997;Death Metal|Technical Death Metal|Brutal Death Metal",
"Dies Irae;Polônia;Olsztyn;eu;1992;Death Metal",
"Hate;Polônia;Varsóvia;eu;1990;Death Metal|Blackened Death Metal",
"Lost Soul;Polônia;Breslávia;eu;1990;Death Metal|Technical Death Metal",
"Sceptic;Polônia;Cracóvia;eu;1994;Death Metal|Technical Death Metal",
"Trauma;Polônia;Elbląg;eu;1986;Death Metal",
"Analepsy;Portugal;Lisboa;eu;2013;Death Metal|Brutal Death Metal|Slam Death Metal",
"Akercocke;Reino Unido;Londres, Inglaterra;eu;1997;Death Metal|Blackened Death Metal",
"Cerebral Bore;Reino Unido;Glasgow, Escócia;eu;2006;Death Metal|Brutal Death Metal",
"Desecration;Reino Unido;Newport, País de Gales;eu;1992;Death Metal",
"Dyscarnate;Reino Unido;Horsham, England;eu;2004;Death Metal",
"Ingested;Reino Unido;Manchester, Inglaterra;eu;2006;Death Metal|Brutal Death Metal|Slam Death Metal",
"Man Must Die;Reino Unido;Glasgow, Escócia;eu;2002;Death Metal|Technical Death Metal",
"Memoriam;Reino Unido;Birmingham, Inglaterra;eu;2015;Death Metal",
"Venom Prison;Reino Unido;Bridgend, País de Gales;eu;2015;Death Metal",
"Brutally Deceased;República Tcheca;Praga;eu;2007;Death Metal",
"Hypnos;República Tcheca;Staré Město;eu;1999;Death Metal",
"Abominable Putridity;Rússia;Moscou;eu;2003;Death Metal|Brutal Death Metal|Slam Death Metal",
"Katalepsy;Rússia;Moscou;eu;2003;Death Metal|Technical Death Metal|Brutal Death Metal",
"Pyre;Rússia;São Petersburgo;eu;2011;Death Metal",
"Aeon;Suécia;Östersund;eu;1999;Death Metal|Swedish Death Metal",
"Anata;Suécia;Varberg;eu;1993;Death Metal|Technical Death Metal|Swedish Death Metal",
"Carbonized;Suécia;Saltsjöbaden;eu;1988;Death Metal|Technical Death Metal|Swedish Death Metal",
"Comecon;Suécia;Estocolmo;eu;1990;Death Metal|Swedish Death Metal",
"Death Breath;Suécia;Estocolmo;eu;2005;Death Metal|Swedish Death Metal",
"Demonical;Suécia;Avesta;eu;2006;Death Metal|Swedish Death Metal",
"Deranged;Suécia;Hjärup;eu;1991;Death Metal|Brutal Death Metal|Swedish Death Metal",
"Desultory;Suécia;Estocolmo;eu;1989;Death Metal|Swedish Death Metal",
"Entrails;Suécia;Linneryd;eu;1990;Death Metal|Swedish Death Metal",
"God Macabre;Suécia;Vålberg;eu;1988;Death Metal|Swedish Death Metal",
"Hypocrisy;Suécia;Ludvika;eu;1990;Death Metal|Swedish Death Metal",
"Insision;Suécia;Estocolmo;eu;1997;Death Metal|Brutal Death Metal|Swedish Death Metal",
"Kaamos;Suécia;Estocolmo;eu;1998;Death Metal|Swedish Death Metal",
"Necrophobic;Suécia;Estocolmo;eu;1989;Death Metal|Blackened Death Metal|Swedish Death Metal",
"Paganizer;Suécia;Västervik;eu;1998;Death Metal|Swedish Death Metal",
"Repugnant;Suécia;Norsborg, Estocolmo;eu;1998;Death Metal|Swedish Death Metal",
"Ribspreader;Suécia;Gamleby;eu;2003;Death Metal|Swedish Death Metal",
"Seance;Suécia;Linköping;eu;1990;Death Metal|Swedish Death Metal",
"Soreption;Suécia;Sundsvall;eu;2005;Death Metal|Technical Death Metal|Swedish Death Metal",
"Spawn of Possession;Suécia;Kalmar;eu;1997;Death Metal|Technical Death Metal|Swedish Death Metal",
"Visceral Bleeding;Suécia;Kalmar;eu;1999;Death Metal|Technical Death Metal|Swedish Death Metal",
"Vomitory;Suécia;Forshaga;eu;1989;Death Metal|Swedish Death Metal",
"Wombbath;Suécia;Sala;eu;1990;Death Metal|Swedish Death Metal",
"Bölzer;Suíça;Zurique;eu;2008;Death Metal|Blackened Death Metal",
"Overthrust;Botsuana;Ghanzi;af;2008;Death Metal",
"Crescent;Egito;Cairo;af;1999;Death Metal|Blackened Death Metal",
"Severe Dementia;Bangladesh;Daca;as;2004;Death Metal",
"Deiphago;Filipinas;Manila;as;1989;Death Metal|Blackened Death Metal",
"Pathogen;Filipinas;San Pablo, Laguna;as;2001;Death Metal",
"Desecravity;Japão;Tóquio;as;2007;Death Metal|Technical Death Metal",
"Intestine Baalism;Japão;Tóquio;as;1991;Death Metal",
"Kaoteon;Líbano;Beirute;as;1998;Death Metal|Blackened Death Metal",
"Dusk;Paquistão;Carachi;as;1994;Death Metal",
"Abominator;Austrália;Melbourne;oc;1994;Death Metal|Blackened Death Metal",
"Abramelin;Austrália;Melbourne, Victoria;oc;1988;Death Metal",
"Disentomb;Austrália;Brisbane, Queensland;oc;2009;Death Metal",
"Revulsed;Austrália;Melbourne;oc;2010;Death Metal|Technical Death Metal|Brutal Death Metal",
"Sadistik Exekution;Austrália;Sydney;oc;1985;Death Metal",
"Blindfolded and Led to the Woods;Nova Zelândia;Christchurch;oc;2010;Death Metal|Technical Death Metal",
"Organectomy;Nova Zelândia;Christchurch;oc;2010;Death Metal|Brutal Death Metal|Slam Death Metal",
    /* Expansão Doom Metal — tradicional e épico (82 bandas) */
    "Against Nature;Estados Unidos;Baltimore, Maryland;na;1986;Doom Metal|Doom Tradicional",
    "Ashen Mortality;Reino Unido;Halesowen/Birmingham;eu;1993;Doom Metal|Doom Tradicional",
    "Ashes You Leave;Croácia;Rijeka;eu;1995;Doom Metal|Doom Tradicional",
    "Atlantean Kodex;Alemanha;Vilseck, Bavaria;eu;2005;Doom Metal|Doom Tradicional|Epic Doom Metal",
    "Ava Inferi;Portugal;Almada;eu;2005;Doom Metal|Doom Tradicional",
    "Avatarium;Suécia;Stockholm;eu;2013;Doom Metal|Doom Tradicional",
    "Baroness;Estados Unidos;Savannah, Georgia;na;2003;Doom Metal|Doom Tradicional",
    "Bedemon;Estados Unidos;Alexandria, Virginia;na;1971;Doom Metal|Doom Tradicional",
    "Capilla Ardiente;Chile;Santiago;sa;2006;Doom Metal|Doom Tradicional|Epic Doom Metal",
    "Cemetery of Scream;Polônia;Kraków;eu;1993;Doom Metal|Doom Tradicional",
    "Cirith Ungol;Estados Unidos;Ventura, California;na;1971;Doom Metal|Doom Tradicional",
    "Confessor;Estados Unidos;Raleigh, North Carolina;na;1986;Doom Metal|Doom Tradicional",
    "Cough;Estados Unidos;Richmond, Virginia;na;2005;Doom Metal|Doom Tradicional",
    "Count Raven;Suécia;Stockholm;eu;1989;Doom Metal|Doom Tradicional",
    "Crypt Sermon;Estados Unidos;Philadelphia, Pennsylvania;na;2013;Doom Metal|Doom Tradicional",
    "Cryptal Darkness;Austrália;Melbourne;oc;1993;Doom Metal|Doom Tradicional",
    "Dolorian;Finlândia;Oulu;eu;1997;Doom Metal|Doom Tradicional",
    "Doomocracy;Grécia;Heraklion, Creta;eu;2011;Doom Metal|Doom Tradicional",
    "Doomsword;Itália;Varese;eu;1997;Doom Metal|Doom Tradicional|Epic Doom Metal",
    "Draconian;Suécia;Säffle;eu;1994;Doom Metal|Doom Tradicional",
    "Earth;Estados Unidos;Olympia, Washington;na;1989;Doom Metal|Drone Doom",
    "Faith;Suécia;;eu;1984;Doom Metal|Doom Tradicional",
    "Fall of the Idols;Finlândia;Tornio;eu;2000;Doom Metal|Doom Tradicional",
    "Forgotten Tomb;Itália;Piacenza;eu;1999;Doom Metal|Doom Tradicional",
    "Gallhammer;Japão;Tokyo;as;2003;Doom Metal|Doom Tradicional",
    "Goatlord;Estados Unidos;Las Vegas, Nevada;na;1985;Doom Metal|Doom Tradicional",
    "Green Carnation;Noruega;Kristiansand;eu;1990;Doom Metal|Doom Tradicional",
    "Hour of 13;Estados Unidos;Hickory, North Carolina;na;2006;Doom Metal|Doom Tradicional",
    "Inter Arma;Estados Unidos;Richmond, Virginia;na;2006;Doom Metal|Doom Tradicional",
    "Iron Man;Estados Unidos;Maryland;na;1988;Doom Metal|Doom Tradicional",
    "Isole;Suécia;Gävle;eu;1990;Doom Metal|Doom Tradicional|Epic Doom Metal",
    "Jesu;Reino Unido;Abergele;eu;2003;Doom Metal|Drone Doom",
    "Jex Thoth;Estados Unidos;Madison, Wisconsin;na;2007;Doom Metal|Doom Tradicional",
    "Khanate;Estados Unidos;New York City;na;2000;Doom Metal|Drone Doom",
    "Khemmis;Estados Unidos;Denver, Colorado;na;2012;Doom Metal|Doom Tradicional|Epic Doom Metal",
    "Krux;Suécia;Estocolmo;eu;2002;Doom Metal|Doom Tradicional",
    "KYPCK;Finlândia;Tampere;eu;2007;Doom Metal|Doom Tradicional",
    "Lord Vicar;Finlândia;Turku;eu;2007;Doom Metal|Doom Tradicional",
    "Mael Mórdha;Irlanda;Dublin;eu;1998;Doom Metal|Doom Tradicional",
    "Memento Mori;Suécia;Stockholm;eu;1992;Doom Metal|Doom Tradicional|Epic Doom Metal",
    "Memory Garden;Suécia;Kumla;eu;1992;Doom Metal|Doom Tradicional",
    "Minotauri;Finlândia;Äänekoski;eu;1995;Doom Metal|Doom Tradicional",
    "Mirror of Deception;Alemanha;Göppingen;eu;1990;Doom Metal|Doom Tradicional",
    "Monumentum;Itália;;eu;1987;Doom Metal|Doom Tradicional",
    "Morgion;Estados Unidos;Orange County, California;na;1990;Doom Metal|Doom Tradicional",
    "Morphia;Países Baixos;;eu;1995;Doom Metal|Doom Tradicional",
    "My Shameful;Finlândia;;eu;1999;Doom Metal|Doom Tradicional",
    "Ningen-Isu;Japão;Hirosaki;as;1987;Doom Metal|Doom Tradicional",
    "Ophthalamia;Suécia;Stockholm;eu;1989;Doom Metal|Doom Tradicional",
    "Orchid;Estados Unidos;San Francisco, California;na;2007;Doom Metal|Doom Tradicional",
    "Orodruin;Estados Unidos;Rochester, New York;na;1998;Doom Metal|Doom Tradicional",
    "Pagan Altar;Reino Unido;Brockley, London;eu;1978;Doom Metal|Doom Tradicional",
    "Pallbearer;Estados Unidos;Little Rock, Arkansas;na;2008;Doom Metal|Doom Tradicional",
    "Penance;Estados Unidos;Pittsburgh, Pennsylvania;na;1990;Doom Metal|Doom Tradicional",
    "Place of Skulls;Estados Unidos;Knoxville, Tennessee;na;2000;Doom Metal|Doom Tradicional",
    "Poema Arcanus;Chile;Santiago;sa;1991;Doom Metal|Doom Tradicional",
    "Rapture;Finlândia;Helsinki;eu;1997;Doom Metal|Doom Tradicional",
    "Revelation;Estados Unidos;Baltimore, Maryland;na;1986;Doom Metal|Doom Tradicional",
    "Reverend Bizarre;Finlândia;Lohja;eu;1995;Doom Metal|Doom Tradicional",
    "Salem;Israel;Giv'atayim;as;1985;Doom Metal|Doom Tradicional",
    "Solitude Aeturnus;Estados Unidos;Arlington, Texas;na;1987;Doom Metal|Doom Tradicional|Epic Doom Metal",
    "Sorcerer;Suécia;Stockholm;eu;1988;Doom Metal|Doom Tradicional|Epic Doom Metal",
    "Spirit Adrift;Estados Unidos;Phoenix, Arizona;na;2015;Doom Metal|Doom Tradicional",
    "Spiritus Mortis;Finlândia;Alavus;eu;1987;Doom Metal|Doom Tradicional",
    "Stabat Mater;Finlândia;Lahti;eu;1998;Doom Metal|Doom Tradicional",
    "Sunn O)));Estados Unidos;Seattle, Washington;na;1998;Doom Metal|Drone Doom",
    "The 3rd and the Mortal;Noruega;Trondheim;eu;1992;Doom Metal|Doom Tradicional",
    "The Body;Estados Unidos;Providence, Rhode Island;na;1999;Doom Metal|Doom Tradicional",
    "The Foreshadowing;Itália;Rome;eu;2005;Doom Metal|Doom Tradicional",
    "The Gates of Slumber;Estados Unidos;Indianapolis, Indiana;na;1997;Doom Metal|Doom Tradicional",
    "Thrones;Estados Unidos;Seattle, Washington;na;1994;Doom Metal|Doom Tradicional",
    "Thunderstorm;Itália;Bergamo;eu;1992;Doom Metal|Doom Tradicional",
    "Triptykon;Suíça;Zürich;eu;2008;Doom Metal|Doom Tradicional",
    "Valhall;Noruega;Oslo;eu;1987;Doom Metal|Doom Tradicional",
    "Valkyrie;Estados Unidos;Harrisonburg, Virginia;na;2002;Doom Metal|Doom Tradicional",
    "Veni Domine;Suécia;Sollentuna;eu;1987;Doom Metal|Doom Tradicional",
    "Virgin Black;Austrália;Adelaide;oc;1995;Doom Metal|Doom Tradicional",
    "Warning;Reino Unido;Harlow;eu;1994;Doom Metal|Doom Tradicional",
    "Witchcraft;Suécia;Örebro;eu;2000;Doom Metal|Doom Tradicional",
    "Witchfinder General;Reino Unido;Stourbridge;eu;1979;Doom Metal|Doom Tradicional",
    "Woods of Ypres;Canadá;Windsor, Ontario;na;2002;Doom Metal|Doom Tradicional",
    "Yearning;Finlândia;Riihimäki;eu;1994;Doom Metal|Doom Tradicional",
    /* Expansão Doom Metal — death-doom (23 bandas) */
    "Bilocate;Jordânia;Amã;as;2002;Death-Doom|Doom Metal",
    "Daylight Dies;Estados Unidos;Asheville, North Carolina;na;1996;Death-Doom|Doom Metal",
    "Deinonychus;Países Baixos;Brunssum;eu;1992;Death-Doom|Doom Metal",
    "Hamferð;Ilhas Faroé;Tórshavn;eu;2008;Death-Doom|Doom Metal",
    "Hooded Menace;Finlândia;Joensuu;eu;2007;Death-Doom|Doom Metal",
    "Lake of Tears;Suécia;Borås;eu;1994;Death-Doom|Doom Metal",
    "Mar de Grises;Chile;Santiago;sa;2000;Death-Doom|Doom Metal",
    "Mindrot;Estados Unidos;Westminster, California;na;1989;Death-Doom|Doom Metal",
    "Mourning Beloveth;Irlanda;Athy;eu;1992;Death-Doom|Doom Metal",
    "Mythological Cold Towers;Brasil;Osasco, São Paulo;sa;1994;Death-Doom|Doom Metal",
    "Novembers Doom;Estados Unidos;Chicago, Illinois;na;1992;Death-Doom|Doom Metal",
    "Novembre;Itália;Catania, Sicily;eu;1990;Death-Doom|Doom Metal",
    "October Tide;Suécia;Stockholm;eu;1994;Death-Doom|Doom Metal",
    "Officium Triste;Países Baixos;Rotterdam;eu;1994;Death-Doom|Doom Metal",
    "On Thorns I Lay;Grécia;Athens;eu;1992;Death-Doom|Doom Metal",
    "Orphaned Land;Israel;Petah Tikva/Bat Yam;as;1991;Death-Doom|Doom Metal",
    "Paramaecium;Austrália;Melbourne, Victoria;oc;1991;Death-Doom|Doom Metal",
    "Runemagick;Suécia;Gothenburg;eu;1990;Death-Doom|Doom Metal",
    "Saturnus;Dinamarca;Copenhagen;eu;1991;Death-Doom|Doom Metal",
    "Silent Stream of Godless Elegy;República Tcheca;Hranice;eu;1995;Death-Doom|Doom Metal",
    "The Prophecy;Reino Unido;Halifax;eu;2001;Death-Doom|Doom Metal",
    "Tristitia;Suécia;Halmstad;eu;1992;Death-Doom|Doom Metal",
    "Winter;Estados Unidos;New York City;na;1988;Death-Doom|Doom Metal",
    /* Expansão Doom Metal — funeral doom (19 bandas) */
    "Bell Witch;Estados Unidos;Seattle, Washington;na;2010;Funeral Doom|Doom Metal",
    "Catacombs;Estados Unidos;Arizona;na;2000;Funeral Doom|Doom Metal",
    "Celestiial;Estados Unidos;Minnesota;na;2004;Funeral Doom|Doom Metal",
    "Depressed Mode;Finlândia;;eu;2005;Funeral Doom|Doom Metal",
    "Funeral;Noruega;Drammen;eu;1991;Funeral Doom|Doom Metal",
    "Longing for Dawn;Canadá;Montreal, Quebec;na;2002;Funeral Doom|Doom Metal",
    "Lycus;Estados Unidos;Sacramento, California;na;2008;Funeral Doom|Doom Metal",
    "Mournful Congregation;Austrália;Adelaide, South Australia;oc;1993;Funeral Doom|Doom Metal",
    "Nortt;Dinamarca;Odense;eu;1995;Funeral Doom|Doom Metal",
    "Pantheist;Bélgica;Antwerp;eu;2000;Funeral Doom|Doom Metal",
    "Primitive Man;Estados Unidos;Denver, Colorado;na;2012;Funeral Doom|Doom Metal",
    "Reido;Bielorrússia;Minsk;eu;2002;Funeral Doom|Doom Metal",
    "Rigor Sardonicous;Estados Unidos;Long Island, New York;na;1988;Funeral Doom|Doom Metal",
    "Shape of Despair;Finlândia;Helsinki;eu;1995;Funeral Doom|Doom Metal",
    "The Funeral Orchestra;Suécia;Gothenburg and Ljungskile;eu;2002;Funeral Doom|Doom Metal",
    "Thergothon;Finlândia;Kaarina;eu;1990;Funeral Doom|Doom Metal",
    "Uaral;Chile;;sa;1996;Funeral Doom|Doom Metal",
    "Unholy;Finlândia;Imatra;eu;1990;Funeral Doom|Doom Metal",
    "Wreck of the Hesperus;Irlanda;Dublin;eu;2004;Funeral Doom|Doom Metal",
    /* Expansão Doom Metal — stoner doom (36 bandas) */
    "Acid King;Estados Unidos;San Francisco, California;na;1993;Stoner Doom|Doom Metal",
    "Acrimony;Reino Unido;Swansea, Wales;eu;1991;Stoner Doom|Doom Metal",
    "Ancestors;Estados Unidos;Los Angeles, California;na;2006;Stoner Doom|Doom Metal",
    "Belzebong;Polônia;Kielce;eu;2008;Stoner Doom|Doom Metal",
    "Blood Ceremony;Canadá;Toronto, Ontario;na;2006;Stoner Doom|Doom Metal",
    "Bongripper;Estados Unidos;Chicago, Illinois;na;2005;Stoner Doom|Doom Metal",
    "Boris;Japão;Tokyo;as;1992;Stoner Doom|Doom Metal",
    "Cathedral;Reino Unido;Coventry;eu;1989;Stoner Doom|Doom Metal",
    "Church of Misery;Japão;Tokyo;as;1995;Stoner Doom|Doom Metal",
    "Dopelord;Polônia;Lublin;eu;2010;Stoner Doom|Doom Metal",
    "Eternal Elysium;Japão;Nagoya;as;1991;Stoner Doom|Doom Metal",
    "Goatsnake;Estados Unidos;Los Angeles, California;na;1996;Stoner Doom|Doom Metal",
    "Grand Magus;Suécia;Stockholm;eu;1999;Stoner Doom|Doom Metal",
    "Green Lung;Reino Unido;South London;eu;2017;Stoner Doom|Doom Metal",
    "Internal Void;Estados Unidos;Frederick, Maryland;na;1987;Stoner Doom|Doom Metal",
    "Kadavar;Alemanha;Berlin;eu;2010;Stoner Doom|Doom Metal",
    "Los Natas;Argentina;Martínez, Buenos Aires;sa;1993;Stoner Doom|Doom Metal",
    "Om;Estados Unidos;San Francisco, California;na;2003;Stoner Doom|Doom Metal",
    "Orange Goblin;Reino Unido;London;eu;1995;Stoner Doom|Doom Metal",
    "Pod People;Austrália;Canberra;oc;1991;Stoner Doom|Doom Metal",
    "Sahg;Noruega;Bergen;eu;2004;Stoner Doom|Doom Metal",
    "Saturndust;Brasil;São Paulo;sa;2010;Stoner Doom|Doom Metal",
    "Sheavy;Canadá;St. John's, Newfoundland and Labrador;na;1993;Stoner Doom|Doom Metal",
    "Solace;Estados Unidos;New Jersey;na;1996;Stoner Doom|Doom Metal",
    "Sons of Otis;Canadá;Toronto, Ontario;na;1992;Stoner Doom|Doom Metal",
    "Spirit Caravan;Estados Unidos;Potomac, Maryland;na;1996;Stoner Doom|Doom Metal",
    "Stoned Jesus;Ucrânia;Kyiv;eu;2009;Stoner Doom|Doom Metal",
    "The Hidden Hand;Estados Unidos;Potomac, Maryland;na;2002;Stoner Doom|Doom Metal",
    "The Obsessed;Estados Unidos;Potomac, Maryland;na;1979;Stoner Doom|Doom Metal",
    "The Sword;Estados Unidos;Austin, Texas;na;2003;Stoner Doom|Doom Metal",
    "Uncle Acid & the Deadbeats;Reino Unido;Cambridge;eu;2009;Stoner Doom|Doom Metal",
    "Unorthodox;Estados Unidos;Baltimore, Maryland;na;1992;Stoner Doom|Doom Metal",
    "Windhand;Estados Unidos;Richmond, Virginia;na;2008;Stoner Doom|Doom Metal",
    "Witch;Estados Unidos;Brattleboro, Vermont;na;2005;Stoner Doom|Doom Metal",
    "Wretched;Estados Unidos;Maryland;na;1993;Stoner Doom|Doom Metal",
    "Yob;Estados Unidos;Eugene, Oregon;na;1996;Stoner Doom|Doom Metal",
    /* Expansão Doom Metal — sludge e post-metal (61 bandas) */
    "16;Estados Unidos;Los Angeles, California;na;1992;Sludge Metal|Doom Metal",
    "40 Watt Sun;Reino Unido;London;eu;2009;Sludge Metal|Doom Metal|Post-Metal",
    "Agrimonia;Suécia;Gothenburg;eu;2005;Sludge Metal|Doom Metal|Post-Metal",
    "Amenra;Bélgica;Kortrijk, West Flanders;eu;1999;Sludge Metal|Doom Metal|Post-Metal",
    "Beastwars;Nova Zelândia;Wellington/The Hutt;oc;2006;Sludge Metal|Doom Metal",
    "Big Business;Estados Unidos;Seattle, Washington;na;2004;Sludge Metal|Doom Metal",
    "Bison B.C.;Canadá;Vancouver, British Columbia;na;2006;Sludge Metal|Doom Metal",
    "Black Tusk;Estados Unidos;Savannah, Georgia;na;2004;Sludge Metal|Doom Metal",
    "Body Void;Estados Unidos;San Francisco, California, Winooski, Vermont;na;2014;Sludge Metal|Doom Metal",
    "Bongzilla;Estados Unidos;Madison, Wisconsin;na;1995;Sludge Metal|Doom Metal",
    "Burning Witch;Estados Unidos;Seattle, Washington;na;1995;Sludge Metal|Doom Metal",
    "Buzzov*en;Estados Unidos;Salisbury, North Carolina;na;1990;Sludge Metal|Doom Metal",
    "Cavity;Estados Unidos;Miami, Florida;na;1992;Sludge Metal|Doom Metal",
    "Celeste;França;Lyon;eu;2005;Sludge Metal|Doom Metal",
    "Chat Pile;Estados Unidos;Oklahoma City, Oklahoma;na;2019;Sludge Metal|Doom Metal",
    "Conan;Reino Unido;Liverpool;eu;2006;Sludge Metal|Doom Metal",
    "Conjurer;Reino Unido;Rugby, Warwickshire;eu;2014;Sludge Metal|Doom Metal|Post-Metal",
    "Corrosion of Conformity;Estados Unidos;Raleigh, North Carolina;na;1982;Sludge Metal|Doom Metal",
    "Corrupted;Japão;Osaka;as;1994;Sludge Metal|Doom Metal",
    "Cult of Luna;Suécia;Umeå;eu;1998;Sludge Metal|Doom Metal|Post-Metal",
    "Cultura Tres;Venezuela;Maracay;sa;2006;Sludge Metal|Doom Metal",
    "Dirge;França;Paris;eu;1994;Sludge Metal|Doom Metal|Post-Metal",
    "Down;Estados Unidos;New Orleans, Louisiana;na;1991;Sludge Metal|Doom Metal",
    "Dystopia;Estados Unidos;Orange County, California;na;1991;Sludge Metal|Doom Metal",
    "Elder;Estados Unidos;Boston, Massachusetts;na;2006;Sludge Metal|Doom Metal",
    "Floor;Estados Unidos;Miami, Florida;na;1992;Sludge Metal|Doom Metal",
    "Fudge Tunnel;Reino Unido;Nottingham;eu;1989;Sludge Metal|Doom Metal",
    "Greenmachine;Japão;;as;1995;Sludge Metal|Doom Metal",
    "Grief;Estados Unidos;Boston, Massachusetts;na;1991;Sludge Metal|Doom Metal",
    "Hangman's Chair;França;Paris;eu;2005;Sludge Metal|Doom Metal",
    "Harvey Milk;Estados Unidos;Athens, Georgia;na;1992;Sludge Metal|Doom Metal",
    "High on Fire;Estados Unidos;Oakland, California;na;1998;Sludge Metal|Doom Metal",
    "Iron Monkey;Reino Unido;Nottingham;eu;1994;Sludge Metal|Doom Metal",
    "Isis;Estados Unidos;Boston, Massachusetts;na;1997;Sludge Metal|Doom Metal|Post-Metal",
    "Jucifer;Estados Unidos;Athens, Georgia;na;1993;Sludge Metal|Doom Metal",
    "Jupiterian;Brasil;São Paulo;sa;2014;Sludge Metal|Doom Metal",
    "Knut;Suíça;Geneva;eu;1994;Sludge Metal|Doom Metal",
    "Kylesa;Estados Unidos;Savannah, Georgia;na;2001;Sludge Metal|Doom Metal",
    "Mantar;Alemanha;Bremen;eu;2012;Sludge Metal|Doom Metal",
    "Melvins;Estados Unidos;Montesano, Washington;na;1983;Sludge Metal|Doom Metal",
    "Minsk;Estados Unidos;Peoria, Illinois;na;2002;Sludge Metal|Doom Metal|Post-Metal",
    "Mistress;Reino Unido;Birmingham;eu;1999;Sludge Metal|Doom Metal",
    "Moss;Reino Unido;Southampton;eu;2001;Sludge Metal|Doom Metal",
    "Old Man Gloom;Estados Unidos;Santa Fe, New Mexico;na;1999;Sludge Metal|Doom Metal|Post-Metal",
    "Pelican;Estados Unidos;Chicago, Illinois;na;2001;Sludge Metal|Doom Metal|Post-Metal",
    "Raging Speedhorn;Reino Unido;Corby, Northamptonshire;eu;1998;Sludge Metal|Doom Metal",
    "Ramesses;Reino Unido;Dorset;eu;2003;Sludge Metal|Doom Metal",
    "Red Fang;Estados Unidos;Portland, Oregon;na;2005;Sludge Metal|Doom Metal",
    "Rwake;Estados Unidos;North Little Rock, Arkansas;na;1996;Sludge Metal|Doom Metal",
    "Soilent Green;Estados Unidos;New Orleans, Louisiana;na;1988;Sludge Metal|Doom Metal",
    "SubRosa;Estados Unidos;Salt Lake City, Utah;na;2005;Sludge Metal|Doom Metal",
    "Sumac;Estados Unidos;Vancouver, British Columbia, Canada, Vashon, Washington;na;2014;Sludge Metal|Doom Metal|Post-Metal",
    "Sólstafir;Islândia;Reykjavík;eu;1995;Sludge Metal|Doom Metal|Post-Metal",
    "The Ocean Collective;Alemanha;Berlin;eu;2001;Sludge Metal|Doom Metal|Post-Metal",
    "Thou;Estados Unidos;Baton Rouge, Louisiana;na;2005;Sludge Metal|Doom Metal",
    "Torche;Estados Unidos;Miami, Florida;na;2004;Sludge Metal|Doom Metal",
    "Unearthly Trance;Estados Unidos;Long Island, New York;na;2000;Sludge Metal|Doom Metal",
    "Weedeater;Estados Unidos;Wilmington, North Carolina;na;1998;Sludge Metal|Doom Metal",
    "Will Haven;Estados Unidos;Sacramento, California;na;1995;Sludge Metal|Doom Metal",
    "Year of No Light;França;Bordeaux;eu;2001;Sludge Metal|Doom Metal|Post-Metal",
    "Zoroaster;Estados Unidos;Atlanta, Georgia;na;2003;Sludge Metal|Doom Metal"
  ];
  var BANDS = RAW.map(function (line) {
    var p = line.split(";");
    return {
      name: p[0], country: p[1], region: p[2] || "", cont: p[3],
      year: p[4] ? parseInt(p[4], 10) : null,
      tags: p[5] ? p[5].split("|") : []
    };
  });
  /* Associação centralizada banda → código ISO do país de formação.
     Toda bandeira do portal nasce daqui (via CODES + BANDS): cards,
     títulos, listas de bandas e ficha leem este mapa, sem imagens
     inseridas manualmente em cada componente. */
  var BAND_CODE = {};
  BANDS.forEach(function (b) { if (!BAND_CODE[b.name]) BAND_CODE[b.name] = CODES[b.country] || null; });
  var PORTAL = {
    "Metallica": ["#banda-metallica", "Ouvir Master of Puppets no portal"],
    "Megadeth": ["#banda-megadeth", "Ouvir Rust in Peace e Peace Sells no portal"],
    "Anthrax": ["#banda-anthrax", "Ouvir Among the Living no portal"],
    "Testament": ["#banda-testament", "Ver a tracklist de The Legacy no portal"],
    "Exodus": ["#banda-exodus", "Ouvir Fabulous Disaster no portal"],
    "Sepultura": ["#banda-sepultura", "Ouvir Beneath the Remains e Arise no portal"],
    "Slayer": ["https://metalsite.github.io/slayer/", "Abrir o fã site do Slayer"],
    "Kreator": ["https://metalsite.github.io/kreator/", "Abrir o fã site do Kreator"],
    "Pantera": ["https://metalsite.github.io/pantera/", "Abrir o fã site do Pantera"]
  };
  var PORTAL_AUDIO = { "Metallica": 1, "Megadeth": 1, "Anthrax": 1, "Exodus": 1, "Sepultura": 1, "Slayer": 1, "Kreator": 1, "Pantera": 1 };
  /* Situação apenas onde confirmada; o restante fica "não informado" (§11) */
  var STATUS = {
    "Metallica": "Ativa", "Slayer": "Ativa", "Megadeth": "Ativa", "Anthrax": "Ativa",
    "Testament": "Ativa", "Exodus": "Ativa", "Sepultura": "Ativa", "Kreator": "Ativa",
    "Sodom": "Ativa", "Destruction": "Ativa", "Tankard": "Ativa", "Voivod": "Ativa",
    "Annihilator": "Ativa", "Overkill": "Ativa", "Sacred Reich": "Ativa", "Coroner": "Ativa",
    "Anvil": "Ativa", "Sacrifice": "Ativa", "Anonymus": "Ativa", "D.B.C.": "Ativa",
    "Warsenal": "Ativa", "Striker": "Ativa", "Skull Fist": "Ativa", "Cauldron": "Ativa",
    "Artillery": "Ativa", "Onslaught": "Ativa", "Korzus": "Ativa", "Violator": "Ativa",
    "Celtic Frost": "Encerrada (2008)", "Sarcófago": "Encerrada (2000)",
    "V8": "Encerrada (1987)", "Hermética": "Encerrada (1997)",
    "Holocausto": "Encerrada", "Demolition Hammer": "Ativa", "Vio-lence": "Ativa"
  };
  var ALBUMS = {
    "Estados Unidos": ["Master of Puppets — Metallica (1986)", "Reign in Blood — Slayer (1986)", "Rust in Peace — Megadeth (1990)", "Human — Death (1991)", "Tomb of the Mutilated — Cannibal Corpse (1992)"],
    "Canadá": ["Metal on Metal — Anvil (1982)", "Killing Technology — Voivod (1987)", "Alice in Hell — Annihilator (1989)", "Soldiers of Misfortune — Sacrifice (1990)"],
    "Brasil": ["I.N.R.I. — Sarcófago (1987)", "Beneath the Remains — Sepultura (1989)", "Arise — Sepultura (1991)"],
    "Alemanha": ["Pleasure to Kill — Kreator (1986)", "Release from Agony — Destruction (1987)", "Agent Orange — Sodom (1989)"],
    "Reino Unido": ["The Force — Onslaught (1986)", "History of a Time to Come — Sabbat (1988)"],
    "Suíça": ["To Mega Therion — Celtic Frost (1985)", "Punishment for Decadence — Coroner (1988)"],
    "Japão": ["Envenom — Sabbat (1991)", "Black Clouds — Outrage (1988)"],
    "Argentina": ["Luchando por el Metal — V8 (1983)", "Ácido Argentino — Hermética (1991)"],
    "Chile": ["Victimized — Criminal (1994)"],
    "Austrália": ["Mayhemic Destruction — Mortal Sin (1987)", "Face of Despair — Mortal Sin (1989)"],
    "Suécia": ["Left Hand Path — Entombed (1990)", "Like an Ever Flowing Stream — Dismember (1991)", "Slaughter of the Soul — At the Gates (1995)"],
    "Irlanda": ["To the Nameless Dead — Primordial (2007)"],
    "Ilhas Faroé": ["Eric the Red — Týr (2003)"],
    "Malta": ["Only Death Can Save You — Beheaded (2019)"],
    "Líbano": ["Neither God nor Master — Kaoteon (2022)"]
  };
  /* Vídeos "full album" de todo álbum citado no portal, encontrados
     no YouTube pela busca "[nome da banda] - [álbum] - Full album" e
     conferidos como incorporáveis (oEmbed). Chave "Banda — Álbum",
     valor = ID do vídeo. Álbuns sem vídeo de álbum completo
     incorporável (Black Clouds, do Outrage, e Victimized, do
     Criminal — este só tem vídeo com incorporação bloqueada) ficam
     fora do mapa: o botão abre o painel com 'Vídeo indisponível
     para exibição no site'. Os botões das seções fixas do index.html
     usam os mesmos IDs; aqui o mapa alimenta os álbuns
     representativos dos países e a ficha da banda. */
  var FULL_ALBUM_VIDEOS = {
    "Annihilator — Alice in Hell": "IdRn9IYWuaQ",
    "Anthrax — Among the Living": "2AmTx9U662c",
    "Anthrax — Fistful of Metal": "dK7V-TUh9Ik",
    "Anthrax — Persistence of Time": "yn6yQ4zVlik",
    "Anthrax — Spreading the Disease": "nR_a9wZbkVw",
    "Anthrax — State of Euphoria": "2t88vn-WNhE",
    "Anthrax — Worship Music": "hoFO3Um5iW4",
    "Anvil — Metal on Metal": "EMFDBSjjkkA",
    "At the Gates — Slaughter of the Soul": "614OdhFLUUU",
    "Beheaded — Only Death Can Save You": "PW0G6qqZ4kc",
    "Cannibal Corpse — Tomb of the Mutilated": "qLsrwQGsse4",
    "Celtic Frost — To Mega Therion": "dIOVe4-C01o",
    "Coroner — Punishment for Decadence": "2t3HADXwH5Q",
    "Dark Angel — Darkness Descends": "iw1JSdmhPOg",
    "Death — Human": "EzvtfbqJeIY",
    "Destruction — Release from Agony": "mzPmWhvek1o",
    "Dismember — Like an Ever Flowing Stream": "WJdXTAerq2g",
    "Entombed — Left Hand Path": "KeB1Rp6XAJQ",
    "Exciter — Heavy Metal Maniac": "UVgHY9v7ubs",
    "Exodus — Bonded by Blood": "6IXeJ0tjB-o",
    "Exodus — Fabulous Disaster": "Zof79HxNpMs",
    "Exodus — Impact Is Imminent": "N8zzX6H8DGM",
    "Exodus — Pleasures of the Flesh": "08doLeck_hA",
    "Exodus — Tempo of the Damned": "Ij2o9ctY6Ek",
    "Hermética — Ácido Argentino": "XXlSOH1Gf_s",
    "Kaoteon — Neither God nor Master": "GkKkv2phWys",
    "Korzus — Sonho Maníaco": "aiZqfJJUGnk",
    "Kreator — Coma of Souls": "b30gxoAiYLg",
    "Kreator — Extreme Aggression": "ptJQrGqhEkE",
    "Kreator — Hate Über Alles": "UXO55NUnk8I",
    "Kreator — Pleasure to Kill": "JF0WduFBC68",
    "Megadeth — Countdown to Extinction": "TfqVf9LGFwI",
    "Megadeth — Killing Is My Business... and Business Is Good!": "HgtbOQCrDDg",
    "Megadeth — Peace Sells... but Who's Buying?": "fwqrJlA5yVU",
    "Megadeth — Rust in Peace": "bvxJkxl6yj0",
    "Megadeth — So Far, So Good... So What!": "LeAC8V4WtQ0",
    "Messiah — Hymn to Abramelin": "SO0JSFOoDtE",
    "Metallica — ...And Justice for All": "QnXOSUQ5HJY",
    "Metallica — Kill 'Em All": "Iu5RT-3Kk08",
    "Metallica — Master of Puppets": "K6LA7v1PApU",
    "Metallica — Metallica": "ci7fCqGJ4uU",
    "Metallica — Ride the Lightning": "H0XGswUuZU0",
    "Metalucifer — Heavy Metal Chainsaw": "CO3mFOWopcY",
    "Mortal Sin — Face of Despair": "BPpLmrE4ysk",
    "Mortal Sin — Mayhemic Destruction": "S_2hoevGd_I",
    "Nuclear Assault — Game Over": "NPJs1yx6QeM",
    "Onslaught — The Force": "pwxL3aalrsI",
    "Overkill — Under the Influence": "JAzi1OE9iLM",
    "Pantera — Cowboys from Hell": "xolAPOWtYVE",
    "Pantera — Far Beyond Driven": "rIdjLL13gdI",
    "Pantera — Official Live: 101 Proof": "tOQz5xBY964",
    "Pantera — The Great Southern Trendkill": "3W0Gh-rFg70",
    "Pantera — Vulgar Display of Power": "8hu6xDPcNlE",
    "Razor — Executioner's Song": "ando-Xwo_Go",
    "Sabbat — Envenom": "JOd4Rawf-EE",
    "Sabbat — History of a Time to Come": "2rvPynpLKAk",
    "Sacrifice — Soldiers of Misfortune": "QeHyG8O9cD8",
    "Sarcófago — I.N.R.I.": "BoEjwfaXQZ0",
    "Sepultura — Arise": "XLaArdvo9-U",
    "Sepultura — Beneath the Remains": "auICQadr124",
    "Sepultura — Chaos A.D.": "jw48joavvpc",
    "Sepultura — Morbid Visions": "MI8pKSy1ED0",
    "Sepultura — Roots": "NXvPBe9ynsc",
    "Sepultura — Schizophrenia": "0yxldXX2J2k",
    "Slayer — Hell Awaits": "jz3KIFMw92E",
    "Slayer — Reign in Blood": "nlPHYNG6ZF4",
    "Slayer — Seasons in the Abyss": "V_vM2nGkRkI",
    "Slayer — South of Heaven": "pdoM3LYE7SU",
    "Sodom — Agent Orange": "m9M31l0pkC4",
    "Testament — Practice What You Preach": "T2P_w9Q3f24",
    "Testament — Souls of Black": "T2PO8SJzVQ8",
    "Testament — The Gathering": "1LCj95Nv6aI",
    "Testament — The Legacy": "2tJvekw6bqs",
    "Testament — The New Order": "97Mm2a_tcik",
    "V8 — Luchando por el Metal": "_vXQCNFqwu8",
    "Voivod — Killing Technology": "Jl_231xbN9E",
    "Xentrix — Shattered Existence": "J1s9fe9Ckjg",
    "Primordial — To the Nameless Dead": "dKadNYb3DOQ"
  };
  var COUNTRY_LINKS = {
    "Estados Unidos": '<a href="https://metalsite.github.io/slayer/" target="_blank" rel="noopener">Fã site do Slayer</a> · <a href="#banda-metallica">Metallica no portal</a>',
    "Alemanha": '<a href="https://metalsite.github.io/kreator/" target="_blank" rel="noopener">Fã site do Kreator</a>',
    "Brasil": '<a href="#banda-sepultura">Sepultura no portal — Beneath the Remains e Arise com player</a>'
  };
  /* Videoclipes oficiais do YouTube, somente de canais oficiais da
     banda ou da gravadora (terceiro item = canal que publicou o
     vídeo, conferido no YouTube), no mínimo 3 por banda. Os clipes
     aparecem somente na ficha da banda e tocam incorporados no
     próprio site (player embutido em continentes.js), nunca como
     link para o YouTube em outra aba. Bandas pesquisadas sem 3
     videoclipes em canais oficiais ficam em CLIPS_NONE, com a
     explicação honesta na ficha e nenhum link não oficial. */
  var VIDEO_SITES = {
    "Slayer": ["https://metalsite.github.io/slayer/", "Videoclipes oficiais no fã site do Slayer"],
    "Kreator": ["https://metalsite.github.io/kreator/", "Videoclipes oficiais no fã site do Kreator"],
    "Pantera": ["https://metalsite.github.io/pantera/", "Videoclipes oficiais no fã site do Pantera"]
  };
  var CLIPS = {
    "Pantera": [
      ["Cowboys from Hell", "https://www.youtube.com/watch?v=i97OkCXwotE", "Pantera"],
      ["Psycho Holiday", "https://www.youtube.com/watch?v=JTDj-I8LiXM", "Pantera"],
      ["Cemetery Gates", "https://www.youtube.com/watch?v=RVMvART9kb8", "Pantera"],
      ["Mouth for War", "https://www.youtube.com/watch?v=a3JSbOt7CLo", "Pantera"],
      ["Walk", "https://www.youtube.com/watch?v=AkFqg5wAuFk", "Pantera"],
      ["This Love", "https://www.youtube.com/watch?v=tymWpEU8wpM", "Pantera"],
      ["5 Minutes Alone", "https://www.youtube.com/watch?v=7m7njvwB-Ks", "Pantera"],
      ["I'm Broken", "https://www.youtube.com/watch?v=2-V8kYT1pvE", "Pantera"],
      ["Planet Caravan", "https://www.youtube.com/watch?v=kWChhdIgT6Q", "Pantera"],
      ["Drag the Waters", "https://www.youtube.com/watch?v=4hx8TW6sYys", "Pantera"],
      ["Revolution Is My Name", "https://www.youtube.com/watch?v=_XI1DD_vJuY", "Pantera"],
      ["Piss", "https://www.youtube.com/watch?v=yeVJguP_T40", "Pantera"]
    ],
    /* Canadá — videoclipes oficiais (canal da banda ou da gravadora) */
    "Voivod": [
      ["Ravenous Medicine", "https://www.youtube.com/watch?v=SVJjbUsS2OU", "Noise Records"],
      ["Tribal Convictions", "https://www.youtube.com/watch?v=yAI7gWFbvMM", "Noise Records"],
      ["Psychic Vacuum", "https://www.youtube.com/watch?v=c0Miy1nppIU", "Noise Records"],
      ["Clouds in My House", "https://www.youtube.com/watch?v=hC4E6mtKDls", "VoivodVEVO"],
      ["Obsolete Beings", "https://www.youtube.com/watch?v=8ToK9VLJcxU", "Century Media Records"],
      ["Synchro Anarchy", "https://www.youtube.com/watch?v=hryt9k8Zql8", "Century Media Records"]
    ],
    "Annihilator": [
      ["Alison Hell", "https://www.youtube.com/watch?v=pTYHYglem-M", "Roadrunner Records"],
      ["Stonewall", "https://www.youtube.com/watch?v=oooqGHuWuXU", "Roadrunner Records"],
      ["Set the World on Fire", "https://www.youtube.com/watch?v=b8UlPDMJWsM", "Roadrunner Records"],
      ["King of the Kill", "https://www.youtube.com/watch?v=0VsiK-yASzY", "Annihilator Official"],
      ["21", "https://www.youtube.com/watch?v=HmkdbE_0PqA", "Annihilator Official"],
      ["Armed to the Teeth", "https://www.youtube.com/watch?v=vrG4n8aZWIU", "Annihilator Official"]
    ],
    "Anvil": [
      ["Metal on Metal", "https://www.youtube.com/watch?v=4dYP_psMuOU", "UnidiscMusic"],
      ["Hope in Hell", "https://www.youtube.com/watch?v=3-mVoUYMVoc", "Steamhammer"],
      ["Legal at Last", "https://www.youtube.com/watch?v=17u1hj34Ygw", "AFM Records"],
      ["Ghost Shadow", "https://www.youtube.com/watch?v=RWCtuy3wp5o", "AFM Records"],
      ["Take a Lesson", "https://www.youtube.com/watch?v=BZPbnuvsqQA", "AFM Records"],
      ["Feed Your Fantasy", "https://www.youtube.com/watch?v=8dhQoQ7dptA", "AFM Records"]
    ],
    "Sacrifice": [
      ["Re-Animation", "https://www.youtube.com/watch?v=vAYiL6V8VO0", "Sacrifice Official"],
      ["Soldiers of Misfortune", "https://www.youtube.com/watch?v=YyATO665LgM", "Sacrifice Official"],
      ["As the World Burns", "https://www.youtube.com/watch?v=p3ulfs8yw04", "Sacrifice Official"],
      ["Antidote of Poison", "https://www.youtube.com/watch?v=kISqU7lqvp8", "Sacrifice Official"],
      ["Missile", "https://www.youtube.com/watch?v=Hq0WtMSz-80", "Sacrifice Official"]
    ],
    "Anonymus": [
      ["Enragé", "https://www.youtube.com/watch?v=fbIXmDrUHx4", "AnonymusTV"],
      ["Décrisse", "https://www.youtube.com/watch?v=W9dshQG9MaU", "AnonymusTV"],
      ["Un pied dans la tombe", "https://www.youtube.com/watch?v=OhGkmPScI8c", "AnonymusTV"],
      ["Virtually Insane", "https://www.youtube.com/watch?v=PByC6eqhcUQ", "AnonymusTV"],
      ["Suffer the Consequences", "https://www.youtube.com/watch?v=LkKQxTFFask", "AnonymusTV"],
      ["Sous Pression", "https://www.youtube.com/watch?v=m0e8JnZEqlM", "Bam&Co-Heavy"]
    ],
    "D.B.C.": [
      ["The Genesis Explosion", "https://www.youtube.com/watch?v=FTvGXib8YpU", "DBC - Dead Brain Cells"],
      ["Final Act", "https://www.youtube.com/watch?v=1A0RBFAaNhk", "DBC - Dead Brain Cells"],
      ["Pendulum (lyric video oficial)", "https://www.youtube.com/watch?v=GDgyjvpKuoU", "DBC - Dead Brain Cells"]
    ],
    "Warsenal": [
      ["Dying on Stage", "https://www.youtube.com/watch?v=S1VvsOCYgG4", "Punishment 18 Records"],
      ["NightStalker", "https://www.youtube.com/watch?v=6gHmfGHucGg", "Punishment 18 Records"],
      ["Mass Grave Mass", "https://www.youtube.com/watch?v=MARrGrJVAas", "Massacre Records"],
      ["Feeding the Wildfire", "https://www.youtube.com/watch?v=_D9S3uHL9Wg", "Massacre Records"],
      ["Forever Lost", "https://www.youtube.com/watch?v=5GLdCYg2JUM", "The Svart Records Channel"]
    ],
    "Striker": [
      ["Former Glory", "https://www.youtube.com/watch?v=JHVXIqJWZ4A", "Striker"],
      ["On the Run", "https://www.youtube.com/watch?v=9j5uASFLkHw", "Striker"],
      ["Phoenix Lights", "https://www.youtube.com/watch?v=KTihxzza7Q4", "Striker"],
      ["Start Again", "https://www.youtube.com/watch?v=2Zb-Pmo7bFA", "Napalm Records"],
      ["Fight for Your Life", "https://www.youtube.com/watch?v=Q3copluhs1E", "Napalm Records"]
    ],
    "Skull Fist": [
      ["Head öf the Pack", "https://www.youtube.com/watch?v=HKUTpRhVYR4", "The Skull Fist Family"],
      ["Commit to Rock", "https://www.youtube.com/watch?v=JpEZolbRkGg", "The Skull Fist Family"],
      ["Bad for Good", "https://www.youtube.com/watch?v=GZ0pOmZLE8w", "The Skull Fist Family"],
      ["You Belong to Me", "https://www.youtube.com/watch?v=AbGtTcRVupU", "The Skull Fist Family"],
      ["Don't Cross Me", "https://www.youtube.com/watch?v=gNNrZZGMBuY", "The Skull Fist Family"]
    ],
    "Cauldron": [
      ["Chained Up in Chains", "https://www.youtube.com/watch?v=QeJAZGLayBA", "Earache Records"],
      ["All or Nothing", "https://www.youtube.com/watch?v=AaW3Ok0Tph8", "Earache Records"],
      ["Nitebreaker", "https://www.youtube.com/watch?v=mmiNQu6tXB8", "Earache Records"],
      ["Hold Your Fire", "https://www.youtube.com/watch?v=vM2pDrtces4", "CauldronVEVO"]
    ],
    /* América do Norte — Estados Unidos — videoclipes oficiais (canal da banda ou da gravadora) */
    "Metallica": [
      ["One", "https://www.youtube.com/watch?v=WM8bTdBs-cw", "Metallica"],
      ["Enter Sandman", "https://www.youtube.com/watch?v=CD-E-LDc384", "Metallica"],
      ["Nothing Else Matters", "https://www.youtube.com/watch?v=tAGnKpE4NCI", "Metallica"],
      ["Lux Æterna", "https://www.youtube.com/watch?v=_u-7rWKnVVo", "Metallica"]
    ],
    "Megadeth": [
      ["Holy Wars... The Punishment Due", "https://www.youtube.com/watch?v=9d4ui9q7eDM", "megadethvevo"],
      ["Peace Sells", "https://www.youtube.com/watch?v=rdEupVsL07E", "megadethvevo"],
      ["Hangar 18", "https://www.youtube.com/watch?v=rUGIocJK9Tc", "megadethvevo"],
      ["Symphony of Destruction", "https://www.youtube.com/watch?v=vfpgpf6QVnI", "megadethvevo"]
    ],
    "Anthrax": [
      ["Madhouse", "https://www.youtube.com/watch?v=uGHsxMqpL0c", "AnthraxVEVO"],
      ["Indians", "https://www.youtube.com/watch?v=RzpRU347BDU", "AnthraxVEVO"],
      ["Caught in a Mosh", "https://www.youtube.com/watch?v=zlLn0UicWrM", "AnthraxVEVO"],
      ["Got the Time", "https://www.youtube.com/watch?v=be7iNHw8QoQ", "AnthraxVEVO"]
    ],
    "Testament": [
      ["Over the Wall", "https://www.youtube.com/watch?v=V8Hr6S_uzCw", "Testament"],
      ["Practice What You Preach", "https://www.youtube.com/watch?v=FQfgET6TxDY", "Testament"],
      ["Souls of Black", "https://www.youtube.com/watch?v=8YT8XX-640w", "Testament"],
      ["More Than Meets the Eye", "https://www.youtube.com/watch?v=09rHDabBQfA", "Nuclear Blast Records"]
    ],
    "Exodus": [
      ["The Toxic Waltz", "https://www.youtube.com/watch?v=n3xC1I2rXHE", "Exodus"],
      ["War Is My Shepherd", "https://www.youtube.com/watch?v=0hI9b4f9cJA", "Exodus"],
      ["Blood In, Blood Out", "https://www.youtube.com/watch?v=6c69S3pD8qI", "Nuclear Blast Records"],
      ["Downfall", "https://www.youtube.com/watch?v=u95JTXzyHyA", "Exodus"]
    ],
    "Slayer": [
      ["Seasons in the Abyss", "https://www.youtube.com/watch?v=DECp8LKurKs", "SlayerVEVO"],
      ["War Ensemble", "https://www.youtube.com/watch?v=jqnC54vbUbU", "SlayerVEVO"],
      ["Bloodline", "https://www.youtube.com/watch?v=WfKUWvVCwvE", "SlayerVEVO"],
      ["Repentless", "https://www.youtube.com/watch?v=yjb0j9l1sz4", "Slayer"]
    ],
    "Overkill": [
      ["Hello from the Gutter", "https://www.youtube.com/watch?v=BwJbu_llZGY", "Atlantic Records"],
      ["Armorist", "https://www.youtube.com/watch?v=c_c3GBrWsao", "Nuclear Blast Records"],
      ["Scorched", "https://www.youtube.com/watch?v=NZ8XxTkXc2c", "Nuclear Blast Records"],
      ["Bring Me the Night", "https://www.youtube.com/watch?v=3AnXxcqWv1o", "Nuclear Blast Records"]
    ],
    "Death Angel": [
      ["Lost", "https://www.youtube.com/watch?v=GVYl_hiD1oQ", "Nuclear Blast Records"],
      ["Left for Dead", "https://www.youtube.com/watch?v=GS2x1nqJgkY", "Nuclear Blast Records"],
      ["I Came for Blood", "https://www.youtube.com/watch?v=BNuliOVJ8O8", "Nuclear Blast Records"],
      ["Thicker Than Blood", "https://www.youtube.com/watch?v=qP0CkT8dg68", "Nuclear Blast Records"]
    ],
    "Suicidal Tendencies": [
      ["Possessed to Skate (Redux)", "https://www.youtube.com/watch?v=CYFs2CW2RKY", "suicidaltendencies"],
      ["You Can't Bring Me Down", "https://www.youtube.com/watch?v=nxcJW6bs5os", "SuicidalTndncsVEVO"],
      ["Nobody Hears", "https://www.youtube.com/watch?v=xp7svl4l5Dk", "SuicidalTndncsVEVO"],
      ["Trip at the Brain", "https://www.youtube.com/watch?v=XDheLViZbrk", "SuicidalTndncsVEVO"]
    ],
    "Sacred Reich": [
      ["Awakening", "https://www.youtube.com/watch?v=awCqzmUVbQc", "Metal Blade Records"],
      ["Manifest Reality", "https://www.youtube.com/watch?v=PTFqlbarn5M", "Metal Blade Records"],
      ["Salvation", "https://www.youtube.com/watch?v=7QGvcSD5V8A", "Metal Blade Records"],
      ["Something to Believe", "https://www.youtube.com/watch?v=jNNCSWW4OF0", "Metal Blade Records"]
    ],
    /* América Central e Caribe — México e Costa Rica — videoclipes oficiais (canal da banda ou da gravadora) */
    "Transmetal": [
      ["México Bárbaro", "https://www.youtube.com/watch?v=BMzr-4jrsws", "Discos Denver"],
      ["Perpetua Monstruosidad", "https://www.youtube.com/watch?v=MhiX8VfgkEc", "Discos Denver"],
      ["Abysmal Emptiness", "https://www.youtube.com/watch?v=yTu6DjdmKNs", "Discos Denver"]
    ],
    "Chemicide": [
      ["Violence Prevails", "https://www.youtube.com/watch?v=LEMxlxvuf7k", "LISTENABLE RECORDS"],
      ["Overload", "https://www.youtube.com/watch?v=FKJ_T8s7jhA", "Chemicide"],
      ["Barred Existence", "https://www.youtube.com/watch?v=2J_i4jnXVtM", "Chemicide"],
      ["Strike As One", "https://www.youtube.com/watch?v=AJGtvPVsO2Q", "Chemicide"]
    ],
    /* América do Sul — Brasil, Argentina e Chile — videoclipes oficiais (canal da banda ou da gravadora) */
    "Sepultura": [
      ["Inner Self", "https://www.youtube.com/watch?v=8wL8GjSeo3M", "Roadrunner Records"],
      ["Arise", "https://www.youtube.com/watch?v=6BOHpjIZyx0", "Roadrunner Records"],
      ["Dead Embryonic Cells", "https://www.youtube.com/watch?v=c7Z8Ww1EmMk", "Roadrunner Records"],
      ["Territory", "https://www.youtube.com/watch?v=Q_WHGV5bejk", "Roadrunner Records"],
      ["Roots Bloody Roots", "https://www.youtube.com/watch?v=F_6IjeprfEs", "Roadrunner Records"]
    ],
    "Korzus": [
      ["Agony", "https://www.youtube.com/watch?v=y39yXh_IJ6Q", "KORZUS"],
      ["Truth", "https://www.youtube.com/watch?v=rYJIFPFuxQk", "KORZUS"],
      ["No Light Within", "https://www.youtube.com/watch?v=UL4NXkeFKz8", "KORZUS"],
      ["You Can't Stop Me", "https://www.youtube.com/watch?v=eaoZ8GSfJmo", "KORZUS"]
    ],
    "Torture Squad": [
      ["Storms", "https://www.youtube.com/watch?v=QJDO-jMiREc", "TORTURE SQUAD"],
      ["Pátria Livre", "https://www.youtube.com/watch?v=K4jMtsbNqlQ", "TORTURE SQUAD"],
      ["Chaos Corporation", "https://www.youtube.com/watch?v=v8pABCZtQl0", "TORTURE SQUAD"],
      ["Horror and Torture", "https://www.youtube.com/watch?v=liBJGeE7rog", "TORTURE SQUAD"]
    ],
    "Claustrofobia": [
      ["The Greatest Temptation", "https://www.youtube.com/watch?v=UdvC7MT7FS0", "CLAUSTROFOBIA OFFICIAL"],
      ["Unleeched", "https://www.youtube.com/watch?v=3tTHAu5Pbz4", "CLAUSTROFOBIA OFFICIAL"],
      ["Stronger Than Faith", "https://www.youtube.com/watch?v=EPBxxs6a_K8", "CLAUSTROFOBIA OFFICIAL"],
      ["Vira Lata", "https://www.youtube.com/watch?v=urDrgxd_f3o", "CLAUSTROFOBIA OFFICIAL"]
    ],
    "Horcas": [
      ["Ciego para Ver", "https://www.youtube.com/watch?v=m5pGxFqpOrg", "Horcas_Official"],
      ["El Diablo", "https://www.youtube.com/watch?v=dxP-tTLXR8E", "Horcas_Official"],
      ["Sin Salida", "https://www.youtube.com/watch?v=Urg1sHS2IPY", "PopArt Discos"],
      ["Punto Final", "https://www.youtube.com/watch?v=RKayRixlUJY", "PopArt Discos"]
    ],
    "Malón": [
      ["Un Cielo Rojo", "https://www.youtube.com/watch?v=g-Q9fzLxX80", "Malón Oficial"],
      ["Paraíso de Cristal", "https://www.youtube.com/watch?v=1Q4dYseodgk", "Malón Oficial"],
      ["Impulsando el Encuentro", "https://www.youtube.com/watch?v=MNtu0K1Nq9Y", "Malón Oficial"],
      ["Pacto Pesado", "https://www.youtube.com/watch?v=h6NxZObBQUk", "Malón Oficial"]
    ],
    "Criminal": [
      ["Zona de Sacrificio", "https://www.youtube.com/watch?v=lBjyw4HkMNM", "Metal Blade Records"],
      ["Self Destruction", "https://www.youtube.com/watch?v=kZz6RnUqQNs", "criminalchile"],
      ["New Disorder", "https://www.youtube.com/watch?v=L0G-JeZG4_I", "criminalchile"],
      ["Collide", "https://www.youtube.com/watch?v=TawGaPQ5Rkk", "criminalchile"]
    ],
    /* Europa — Alemanha, Reino Unido, Suíça, Dinamarca, Suécia, Polônia, Itália, França, Espanha, Países Baixos, Grécia e Bélgica — videoclipes oficiais (canal da banda ou da gravadora) */
    "Kreator": [
      ["Betrayer", "https://www.youtube.com/watch?v=mQVo5T0L5yg", "Kreator"],
      ["People of the Lie", "https://www.youtube.com/watch?v=s4wg2eBIvRk", "Kreator"],
      ["Violent Revolution", "https://www.youtube.com/watch?v=4ntwKzpX9Cg", "Kreator"],
      ["Enemy of God", "https://www.youtube.com/watch?v=xnu0pqMab9U", "Kreator"],
      ["Hate Über Alles", "https://www.youtube.com/watch?v=YVfEW5mgrd0", "Nuclear Blast Records"]
    ],
    "Sodom": [
      ["Silence Is Consent", "https://www.youtube.com/watch?v=grpSsWOtYYU", "Sodom"],
      ["Stigmatized", "https://www.youtube.com/watch?v=8ifyH9UVxXk", "Steamhammer"],
      ["Friendly Fire", "https://www.youtube.com/watch?v=3WsdM3_AoWk", "Steamhammer"],
      ["Witchhunter", "https://www.youtube.com/watch?v=fct4rx7L9uo", "Steamhammer"]
    ],
    "Destruction": [
      ["Desecrators (of the New Age)", "https://www.youtube.com/watch?v=EwcdTeegsNk", "Destruction"],
      ["Hate Is My Fuel", "https://www.youtube.com/watch?v=VP54QRBfq3M", "Destruction"],
      ["Under Attack", "https://www.youtube.com/watch?v=KNmbUDA0Spg", "Nuclear Blast Records"],
      ["Betrayal", "https://www.youtube.com/watch?v=jc5uyQYLaVc", "Nuclear Blast Records"]
    ],
    "Tankard": [
      ["(Empty) Tankard", "https://www.youtube.com/watch?v=UK5ZZRQ5Tmc", "Noise Records"],
      ["Stay Thirsty", "https://www.youtube.com/watch?v=Ec51yi2yYq4", "AFM Records"],
      ["A Girl Called Cerveza", "https://www.youtube.com/watch?v=NgCRPriksBk", "Nuclear Blast Records"],
      ["R.I.B. (Rest in Beer)", "https://www.youtube.com/watch?v=NK6c58ZkJBo", "Nuclear Blast Records"]
    ],
    "Onslaught": [
      ["The Sound of Violence", "https://www.youtube.com/watch?v=duUULTUwTT0", "AFM Records"],
      ["66Fucking6", "https://www.youtube.com/watch?v=x4gMbHLUv_k", "AFM Records"],
      ["Bow Down to the Clowns", "https://www.youtube.com/watch?v=lQNNQt2wdtc", "AFM Records"],
      ["A Perfect Day to Die", "https://www.youtube.com/watch?v=Zv2XgaTALo0", "AFM Records"]
    ],
    "Xentrix": [
      ["Seven Words", "https://www.youtube.com/watch?v=dU7ohrvEvxg", "LISTENABLE RECORDS"],
      ["Bury the Pain", "https://www.youtube.com/watch?v=dCrprIf86qE", "Xentrix"],
      ["Allied with the Enemy", "https://www.youtube.com/watch?v=um2hh7RkhI8", "LISTENABLE RECORDS"],
      ["Nil by Mouth", "https://www.youtube.com/watch?v=ClicnsaQ_GA", "LISTENABLE RECORDS"]
    ],
    "Gama Bomb": [
      ["Terrorscope", "https://www.youtube.com/watch?v=tC5ljfysYGY", "AFM Records"],
      ["Bring Out the Monster", "https://www.youtube.com/watch?v=Mwo_8T7t_RY", "AFM Records"],
      ["Sheer Khan", "https://www.youtube.com/watch?v=vhMEIWGAi2I", "Prosthetic Records"],
      ["Sea Savage", "https://www.youtube.com/watch?v=cIHydHQanfI", "Prosthetic Records"]
    ],
    "Coroner": [
      ["Masked Jackal", "https://www.youtube.com/watch?v=q1rl_shoKDU", "Coroner"],
      ["Last Entertainment", "https://www.youtube.com/watch?v=2xQieroe6_8", "Coroner"],
      ["I Want You (She's So Heavy)", "https://www.youtube.com/watch?v=IYz-7tFOvrI", "Coroner"],
      ["Renewal", "https://www.youtube.com/watch?v=3O8PtResaY8", "Coroner"]
    ],
    "Celtic Frost": [
      ["Circle of the Tyrants", "https://www.youtube.com/watch?v=E9UMIQmlLxw", "Celtic Frost"],
      ["Wine in My Hand (Third from the Sun)", "https://www.youtube.com/watch?v=d5bc6fh7C2I", "Celtic Frost"],
      ["A Dying God Coming into Human Flesh", "https://www.youtube.com/watch?v=dW6RXTjm4iA", "Century Media Records"]
    ],
    "Artillery": [
      ["In Thrash We Trust", "https://www.youtube.com/watch?v=PAprfMOy3iY", "Metal Blade Records"],
      ["Legions", "https://www.youtube.com/watch?v=sG8A0zugWmY", "Metal Blade Records"],
      ["Live by the Scythe", "https://www.youtube.com/watch?v=61imtFBEBNM", "Metal Blade Records"],
      ["The Face of Fear", "https://www.youtube.com/watch?v=jh9Cna-8b0M", "Metal Blade Records"]
    ],
    "The Haunted": [
      ["All Against All", "https://www.youtube.com/watch?v=ijfCXBSqKAc", "Century Media Records"],
      ["No Compromise", "https://www.youtube.com/watch?v=KX1LBADDICk", "Century Media Records"],
      ["The Drowning", "https://www.youtube.com/watch?v=IxlR3gmHrY8", "Century Media Records"],
      ["Chasm", "https://www.youtube.com/watch?v=8vmSE4abxwk", "Earache Records"]
    ],
    "Acid Drinkers": [
      ["Love Shack", "https://www.youtube.com/watch?v=-6s9OQIvD80", "Mystic Production TV"],
      ["Hit the Road Jack", "https://www.youtube.com/watch?v=OyIeeFjctbI", "Mystic Production TV"],
      ["Swallow the Needle", "https://www.youtube.com/watch?v=anolZApldLU", "Mystic Production TV"]
    ],
    "Necrodeath": [
      ["The Master of Mayhem", "https://www.youtube.com/watch?v=nJ886ZIp-xM", "NECRODEATH Official"],
      ["Metempsychosis", "https://www.youtube.com/watch?v=MeAbJaJPg4Y", "NECRODEATH Official"],
      ["Smell of Blood", "https://www.youtube.com/watch?v=658QgPjqXpw", "NECRODEATH Official"],
      ["Process of Violation", "https://www.youtube.com/watch?v=NCnNsuwdYxk", "NECRODEATH Official"]
    ],
    "Loudblast": [
      ["Todestrieb", "https://www.youtube.com/watch?v=I9Qe-h0HyXA", "Loudblast Official"],
      ["Disquieting Beliefs", "https://www.youtube.com/watch?v=ioaBBwjDXfI", "Loudblast Official"],
      ["Cross the Threshold", "https://www.youtube.com/watch?v=drUy1xO2GGM", "Loudblast Official"],
      ["Ascending Straight in Circles", "https://www.youtube.com/watch?v=sU2-nEmt2z4", "LISTENABLE RECORDS"]
    ],
    "Angelus Apatrida": [
      ["Farewell", "https://www.youtube.com/watch?v=FvLJ_i_So30", "Century Media Records"],
      ["Serpents on Parade", "https://www.youtube.com/watch?v=P-j1w4Zj31o", "Century Media Records"],
      ["Indoctrinate", "https://www.youtube.com/watch?v=cCReKPDMubs", "Century Media Records"],
      ["Cold", "https://www.youtube.com/watch?v=xb50ooBETEc", "Century Media Records"]
    ],
    "Crisix": [
      ["Ultra Thrash", "https://www.youtube.com/watch?v=uq8zQIP5sxY", "Crisix"],
      ["Macarena Mosh", "https://www.youtube.com/watch?v=WdnaQtRrqxg", "Crisix"],
      ["World Needs Mosh", "https://www.youtube.com/watch?v=TEDXQtqLT1s", "Crisix"],
      ["Brutal Gadget", "https://www.youtube.com/watch?v=EK8Ea-ed3dQ", "Crisix"]
    ],
    "Pestilence": [
      ["Sempiternvs", "https://www.youtube.com/watch?v=BCkvtPdZYGQ", "Agonia Records"],
      ["Deificvs", "https://www.youtube.com/watch?v=IcUAvP-gEwk", "Agonia Records"],
      ["Morbvs Propagationem", "https://www.youtube.com/watch?v=ZORCcePzoE8", "Agonia Records"]
    ],
    "Suicidal Angels": [
      ["Apokathilosis", "https://www.youtube.com/watch?v=VqIFRfnZFec", "Nuclear Blast Records"],
      ["Purified by Fire", "https://www.youtube.com/watch?v=85pPL_68NYc", "Nuclear Blast Records"],
      ["Division of Blood", "https://www.youtube.com/watch?v=YGZ519dUppw", "NoiseArt Records"],
      ["Bloodbath", "https://www.youtube.com/watch?v=zFNvi1mtJlc", "NoiseArt Records"]
    ],
    "Evil Invaders": [
      ["Fast, Loud 'n' Rude", "https://www.youtube.com/watch?v=zhgwRBb48VI", "Napalm Records"],
      ["Raising Hell", "https://www.youtube.com/watch?v=yG-Go0J1E34", "Napalm Records"],
      ["Pulses of Pleasure", "https://www.youtube.com/watch?v=gn021SaIFHU", "Napalm Records"],
      ["Mental Penitentiary", "https://www.youtube.com/watch?v=EZLEH9uSJlI", "Napalm Records"]
    ],
    /* África — África do Sul e Egito — videoclipes oficiais (canal da banda ou da gravadora) */
    "Terminatryx": [
      ["Shadow", "https://www.youtube.com/watch?v=eTvk-7Zz5rc", "TERMINATRYX"],
      ["Siek + Sat", "https://www.youtube.com/watch?v=e3AP8PPqF9s", "TERMINATRYX"],
      ["Virus", "https://www.youtube.com/watch?v=lDiRabFQXvg", "TERMINATRYX"],
      ["Gone", "https://www.youtube.com/watch?v=NeiJPjnqfkM", "TERMINATRYX"]
    ],
    "Scarab": [
      ["Bloodmoon Shadows", "https://www.youtube.com/watch?v=VMFd32e9Ppg", "Scarab Egypt"],
      ["Serpents of the Nile (lyric video oficial)", "https://www.youtube.com/watch?v=uI6k2oAiGYM", "Scarab Egypt"],
      ["Coffin Texts (lyric video oficial)", "https://www.youtube.com/watch?v=Z7XWiaAcM9E", "Scarab Egypt"],
      ["Circles of Verminejya (lyric video oficial)", "https://www.youtube.com/watch?v=iak5NDINSPQ", "Scarab Egypt"]
    ],
    /* Ásia — Japão, Índia, Taiwan, Indonésia e Israel — videoclipes oficiais (canal da banda ou da gravadora) */
    "United": [
      ["Arise", "https://www.youtube.com/watch?v=Rl7mqUG1pyo", "SPIRITUAL BEAST"],
      ["Trapped Fake World", "https://www.youtube.com/watch?v=42u7aDGHdOU", "SPIRITUAL BEAST"],
      ["Fight Fear Kill", "https://www.youtube.com/watch?v=w-7N3KNBx-E", "SPIRITUAL BEAST"]
    ],
    "Outrage": [
      ["My Final Day", "https://www.youtube.com/watch?v=COfyh2X-_bE", "UNIVERSAL MUSIC JAPAN"],
      ["Summer Rain", "https://www.youtube.com/watch?v=QecaFO2J3zc", "OUTRAGE"],
      ["Under Control of Law", "https://www.youtube.com/watch?v=MhURNhoRUlc", "OutrageVEVO"],
      ["Machete III", "https://www.youtube.com/watch?v=3z9NxVdC5X4", "OutrageVEVO"]
    ],
    "Kryptos": [
      ["Full Throttle", "https://www.youtube.com/watch?v=9YswLXyHdYk", "AFM Records"],
      ["Afterburner", "https://www.youtube.com/watch?v=VnwcFnQw8-U", "AFM Records"],
      ["Force of Danger", "https://www.youtube.com/watch?v=jaQuufDVYnk", "AFM Records"],
      ["Electrify", "https://www.youtube.com/watch?v=tCEWUewMa_E", "AFM Records"]
    ],
    "Chthonic": [
      ["Defenders of Bú-Tik Palace", "https://www.youtube.com/watch?v=a5z-AOdCAx8", "CHTHONIC 閃靈"],
      ["Takao", "https://www.youtube.com/watch?v=e_UkowmQs30", "CHTHONIC 閃靈"],
      ["Supreme Pain for the Tyrant", "https://www.youtube.com/watch?v=4jYsu5-TJQ8", "CHTHONIC 閃靈"],
      ["Broken Jade", "https://www.youtube.com/watch?v=heF_NPJbv8Y", "CHTHONIC 閃靈"]
    ],
    "Seringai": [
      ["Sejati", "https://www.youtube.com/watch?v=UIOWM-Hqepo", "seringaiofficial"],
      ["Selamanya", "https://www.youtube.com/watch?v=ZfUbSD_iV0k", "seringaiofficial"],
      ["Adrenalin Merusuh", "https://www.youtube.com/watch?v=eu_l4gy6FbA", "seringaiofficial"],
      ["Ishtarkult", "https://www.youtube.com/watch?v=kpjdYqQ9cp0", "seringaiofficial"]
    ],
    "Hammercult": [
      ["Metal Rules Tonight", "https://www.youtube.com/watch?v=_fNJN7yDs6o", "Steamhammer"],
      ["Steelcrusher", "https://www.youtube.com/watch?v=dmvkW7EqsFI", "Steamhammer"],
      ["Above the Ruins", "https://www.youtube.com/watch?v=q_G2e0WBwPo", "HammercultMetal"]
    ],
    /* Oceania — Austrália — videoclipes oficiais (canal da banda ou da gravadora) */
    "Harlott": [
      ["The Joyful Stain", "https://www.youtube.com/watch?v=MgdX6aZAAjM", "Metal Blade Records"],
      ["Trial by Liar", "https://www.youtube.com/watch?v=dbqfEKcpr0A", "Metal Blade Records"],
      ["Idol Minded", "https://www.youtube.com/watch?v=DPG6BfMukI8", "Metal Blade Records"],
      ["First World Solutions", "https://www.youtube.com/watch?v=XCDTJZpBUMs", "Metal Blade Records"]
    ],
    "Desecrator": [
      ["Thrash Is a Verb", "https://www.youtube.com/watch?v=xT2rlCbjRok", "Desecrator"],
      ["Belly of the Beast", "https://www.youtube.com/watch?v=qP4pYe2CeOk", "Desecrator"],
      ["Balancing on a Blade", "https://www.youtube.com/watch?v=OS_xmtVCpcI", "Desecrator"],
      ["Summoning", "https://www.youtube.com/watch?v=C0jAd4lZ9HM", "Desecrator"]
    ],
    "Hidden Intent": [
      ["Addicted to Thrash", "https://www.youtube.com/watch?v=b5B0rVKPcCU", "hiddenintentofficial"],
      ["Breaking Point", "https://www.youtube.com/watch?v=ZQ7hsxVBgIM", "hiddenintentofficial"],
      ["The Ruins", "https://www.youtube.com/watch?v=scE5RPKqrys", "hiddenintentofficial"],
      ["Prey for Your Death", "https://www.youtube.com/watch?v=1GepJjub7UY", "hiddenintentofficial"]
    ],
    /* Death metal — América do Norte — videoclipes oficiais (canal da banda ou da gravadora) */
    "Morbid Angel": [
      ["Immortal Rites", "https://www.youtube.com/watch?v=1spDf2sbuxk", "Earache Records"],
      ["Blessed Are the Sick", "https://www.youtube.com/watch?v=ZQICnj5pPKs", "Earache Records"],
      ["God of Emptiness", "https://www.youtube.com/watch?v=lyPvUIt_YWg", "Earache Records"],
      ["Where the Slime Live", "https://www.youtube.com/watch?v=F0cn5iAQjbY", "Earache Records"]
    ],
    "Obituary": [
      ["The End Complete", "https://www.youtube.com/watch?v=rE34z7uVjSM", "Roadrunner Records"],
      ["Insane", "https://www.youtube.com/watch?v=ehQtpXHCdJI", "Roadrunner Records"],
      ["Ten Thousand Ways to Die", "https://www.youtube.com/watch?v=tEznVpX4MBE", "RelapseRecords"],
      ["Dying of Everything", "https://www.youtube.com/watch?v=H-4r3ZjRhts", "RelapseRecords"]
    ],
    "Deicide": [
      ["Scars of the Crucifix", "https://www.youtube.com/watch?v=-l-OiglL460", "DeicideVEVO"],
      ["Homage for Satan", "https://www.youtube.com/watch?v=IJkMrl4AG8w", "Earache Records"],
      ["End the Wrath of God", "https://www.youtube.com/watch?v=hOYXgRzkl2k", "Century Media Records"],
      ["Bury the Cross... With Your Christ", "https://www.youtube.com/watch?v=9Pj67ZU89i4", "Deicide"]
    ],
    "Cannibal Corpse": [
      ["Staring Through the Eyes of the Dead", "https://www.youtube.com/watch?v=dFTUkFyO4ro", "Metal Blade Records"],
      ["Devoured by Vermin", "https://www.youtube.com/watch?v=u58IHiS6Yg4", "Metal Blade Records"],
      ["Evisceration Plague", "https://www.youtube.com/watch?v=7_lZ6jkcivA", "Cannibal Corpse"],
      ["Blood Blind", "https://www.youtube.com/watch?v=2JeV-xpW57w", "Metal Blade Records"]
    ],
    "Suffocation": [
      ["Abomination Reborn", "https://www.youtube.com/watch?v=i6nrglujp1U", "RelapseRecords"],
      ["Surgery of Impalement", "https://www.youtube.com/watch?v=mCmuTAROzh0", "RelapseRecords"],
      ["Seraphim Enslavement", "https://www.youtube.com/watch?v=ba8VAT8ivPE", "Nuclear Blast Records"],
      ["As Grace Descends", "https://www.youtube.com/watch?v=Jp1YSf_5mr8", "Nuclear Blast Records"]
    ],
    "Immolation": [
      ["Adversary", "https://www.youtube.com/watch?v=K1Z-u9HnK0E", "Nuclear Blast Records"],
      ["Bend Towards the Dark", "https://www.youtube.com/watch?v=ma9KpLwqZJs", "Nuclear Blast Records"],
      ["Attrition", "https://www.youtube.com/watch?v=aSAX6hpiTZM", "Nuclear Blast Records"],
      ["When the Jackals Come", "https://www.youtube.com/watch?v=1u7wZFkmaVA", "Nuclear Blast Records"]
    ],
    "Incantation": [
      ["Carrion Prophecy", "https://www.youtube.com/watch?v=xWrpn9ew9Yo", "Incantation Death Metal"],
      ["Invoked Infinity", "https://www.youtube.com/watch?v=LCKZZ7avUes", "LISTENABLE RECORDS"],
      ["Fury's Manifesto", "https://www.youtube.com/watch?v=-kpneyOf5WA", "RelapseRecords"],
      ["Entrails of the Hag Queen", "https://www.youtube.com/watch?v=PjDElBhjA7c", "RelapseRecords"]
    ],
    "Autopsy": [
      ["Rabid Funeral", "https://www.youtube.com/watch?v=vZhA3osY7xQ", "PeacevilleRecords"],
      ["Throatsaw (lyric video animado oficial)", "https://www.youtube.com/watch?v=P6MlcBhvN2s", "PeacevilleRecords"],
      ["Skin by Skin (lyric video oficial)", "https://www.youtube.com/watch?v=fY1XB7Jlaeo", "PeacevilleRecords"]
    ],
    "Nile": [
      ["Sacrifice Unto Sebek", "https://www.youtube.com/watch?v=09dFfqdVDi0", "RelapseRecords"],
      ["Sarcophagus", "https://www.youtube.com/watch?v=X4pzLJdHddU", "RelapseRecords"],
      ["Execration Text", "https://www.youtube.com/watch?v=44jRUTKDLYI", "RelapseRecords"],
      ["Enduring the Eternal Molestation of Flame", "https://www.youtube.com/watch?v=99KHIkENKBM", "Nuclear Blast Records"]
    ],
    "Dying Fetus": [
      ["One Shot, One Kill", "https://www.youtube.com/watch?v=gvJt9IqoGVU", "RelapseRecords"],
      ["Homicidal Retribution", "https://www.youtube.com/watch?v=wc6eSBmJRxc", "RelapseRecords"],
      ["Your Treachery Will Die With You", "https://www.youtube.com/watch?v=i8Jjy3Zy7kk", "RelapseRecords"],
      ["Compulsion for Cruelty", "https://www.youtube.com/watch?v=eknenF4E72c", "RelapseRecords"]
    ],
    "Cryptopsy": [
      ["Worship Your Demons", "https://www.youtube.com/watch?v=sB_wCYF4BCM", "Century Media Records"],
      ["The Pestilence That Walketh in Darkness", "https://www.youtube.com/watch?v=AmFLcAraMi0", "Century Media Records"],
      ["In Abeyance", "https://www.youtube.com/watch?v=-uQXG3xLgAI", "Nuclear Blast Records"],
      ["Until There's Nothing Left", "https://www.youtube.com/watch?v=MYjdfXLFHqA", "Season of Mist"]
    ],
    "Kataklysm": [
      ["Shadows and Dust", "https://www.youtube.com/watch?v=s7FgQscltl8", "Nuclear Blast Records"],
      ["Taking the World by Storm", "https://www.youtube.com/watch?v=_Gawms8BM3o", "Nuclear Blast Records"],
      ["The Black Sheep", "https://www.youtube.com/watch?v=V-KME77Pi60", "Nuclear Blast Records"],
      ["Goliath", "https://www.youtube.com/watch?v=0zkef7hf3eU", "Nuclear Blast Records"]
    ],
    /* Death metal — América do Sul — videoclipes oficiais (canal da banda ou da gravadora) */
    "Krisiun": [
      ["Murderer", "https://www.youtube.com/watch?v=RvyCH9e32mw", "Century Media Records"],
      ["Blood of Lions", "https://www.youtube.com/watch?v=liaSRd_Aw0o", "Century Media Records"],
      ["Scourge of the Enthroned", "https://www.youtube.com/watch?v=mKg7oGhv79E", "Century Media Records"],
      ["Serpent Messiah", "https://www.youtube.com/watch?v=09OcuA6D01c", "Century Media Records"]
    ],
    "NervoChaos": [
      ["Whisperer in Darkness", "https://www.youtube.com/watch?v=LhuH7cvfuIM", "Hammerheart Records"],
      ["Of Evil and Men", "https://www.youtube.com/watch?v=xkS4a67P6Lo", "Hammerheart Records"],
      ["Torn Apart", "https://www.youtube.com/watch?v=l7hShNhlbXg", "Emanzipation Productions"],
      ["The Devil's Man", "https://www.youtube.com/watch?v=BYE24002mn8", "Black Lion Records TV"]
    ],
    "Masacre": [
      ["Donde habita el mal", "https://www.youtube.com/watch?v=QBoiK7sFWD0", "MASACRE Metal Oficial"],
      ["Reality Death", "https://www.youtube.com/watch?v=9y0H8lRvevQ", "MASACRE Metal Oficial"],
      ["La guerra", "https://www.youtube.com/watch?v=EJWcEc3AQOk", "MASACRE Metal Oficial"]
    ],
    /* Death metal — Europa — videoclipes oficiais (canal da banda ou da gravadora) */
    "Entombed": [
      ["Left Hand Path", "https://www.youtube.com/watch?v=oX4KTg3W3Bc", "Earache Records"],
      ["Stranger Aeons", "https://www.youtube.com/watch?v=bNY3pKJ0A-A", "Earache Records"],
      ["Hollowman", "https://www.youtube.com/watch?v=skn3VFz5pUM", "Earache Records"],
      ["Wolverine Blues", "https://www.youtube.com/watch?v=uNi0tsCU-6g", "Earache Records"]
    ],
    "Dismember": [
      ["Soon to Be Dead", "https://www.youtube.com/watch?v=Uro5IKdCzcc", "Dismember"],
      ["Dreaming in Red", "https://www.youtube.com/watch?v=A7B-IzWFmpA", "Dismember"],
      ["Casket Garden", "https://www.youtube.com/watch?v=WLAk13Q2t3U", "Nuclear Blast Records"],
      ["Skinfather", "https://www.youtube.com/watch?v=Zgy8GT6urT4", "Nuclear Blast Records"]
    ],
    "Unleashed": [
      ["Before the Creation of Time", "https://www.youtube.com/watch?v=R3UHfA5dCAw", "Century Media Records"],
      ["The One Insane", "https://www.youtube.com/watch?v=kLBi26ie2cw", "Century Media Records"],
      ["War Comes Again", "https://www.youtube.com/watch?v=fa0oVVeVAbk", "Napalm Records"],
      ["You Are the Warrior!", "https://www.youtube.com/watch?v=S72MNNQGqjY", "Napalm Records"]
    ],
    "At the Gates": [
      ["Blinded by Fear", "https://www.youtube.com/watch?v=nCtjAmtIGf0", "Earache Records"],
      ["Death and the Labyrinth", "https://www.youtube.com/watch?v=hzjshF0TFm8", "Century Media Records"],
      ["To Drink from the Night Itself", "https://www.youtube.com/watch?v=dhru7gT0cIE", "Century Media Records"],
      ["The Nightmare of Being", "https://www.youtube.com/watch?v=_piYcbufqrw", "Century Media Records"]
    ],
    "Arch Enemy": [
      ["Nemesis", "https://www.youtube.com/watch?v=n9AcG0glVu4", "Century Media Records"],
      ["War Eternal", "https://www.youtube.com/watch?v=InRMwptcgAo", "Century Media Records"],
      ["The Eagle Flies Alone", "https://www.youtube.com/watch?v=mjF1rmSV1dM", "Century Media Records"],
      ["Handshake with Hell", "https://www.youtube.com/watch?v=dsuhfOD7emE", "Arch Enemy"]
    ],
    "Amon Amarth": [
      ["Twilight of the Thunder God", "https://www.youtube.com/watch?v=mfcTbK-U1YQ", "Amon Amarth"],
      ["Guardians of Asgaard", "https://www.youtube.com/watch?v=ARnBgW5XgSo", "Metal Blade Records"],
      ["Deceiver of the Gods", "https://www.youtube.com/watch?v=CpAcxbtXUgQ", "Metal Blade Records"],
      ["Destroyer of the Universe", "https://www.youtube.com/watch?v=5aaOqUYG8Tw", "Metal Blade Records"]
    ],
    "Bloodbath": [
      ["Zombie Inferno", "https://www.youtube.com/watch?v=QlDMQZYNoFU", "Napalm Records"],
      ["Putrefying Corpse", "https://www.youtube.com/watch?v=O7IGI-5GiHk", "Napalm Records"],
      ["No God Before Me (lyric video oficial)", "https://www.youtube.com/watch?v=a4UYW5Oty2o", "Napalm Records"],
      ["Carved (lyric video oficial)", "https://www.youtube.com/watch?v=W7Pi_T_DtlU", "Napalm Records"]
    ],
    "Amorphis": [
      ["Black Winter Day", "https://www.youtube.com/watch?v=FxG5pjI8wLk", "RelapseRecords"],
      ["House of Sleep", "https://www.youtube.com/watch?v=V9epeO7r8vs", "Amorphis"],
      ["Silent Waters", "https://www.youtube.com/watch?v=tb2gjwq1WXg", "Reigning Phoenix Music"],
      ["Amongst Stars", "https://www.youtube.com/watch?v=Jg2VqUTNjsw", "Reigning Phoenix Music"]
    ],
    "Children of Bodom": [
      ["Deadnight Warrior", "https://www.youtube.com/watch?v=Ux76AcQfrnw", "cobofficial"],
      ["Sixpounder", "https://www.youtube.com/watch?v=09KScSe4hIc", "cobofficial"],
      ["Trashed, Lost & Strungout", "https://www.youtube.com/watch?v=5YipVQtdrGM", "cobofficial"],
      ["Smile Pretty for the Devil", "https://www.youtube.com/watch?v=f69eXZv_vpE", "Spinefarm"]
    ],
    "Insomnium": [
      ["While We Sleep", "https://www.youtube.com/watch?v=vBZ5SLJmfdw", "Century Media Records"],
      ["Heart Like a Grave", "https://www.youtube.com/watch?v=Xy5KAHD2uak", "Century Media Records"],
      ["Valediction", "https://www.youtube.com/watch?v=_ZLguQ-8w3M", "Century Media Records"],
      ["Lilian", "https://www.youtube.com/watch?v=rSU9I4W8czE", "Century Media Records"]
    ],
    "Cadaver": [
      ["Decomposed Metal Skin", "https://www.youtube.com/watch?v=t4sezOk6GKQ", "Candlelight"],
      ["The Age of the Offended", "https://www.youtube.com/watch?v=REoAdw9H3HE", "Nuclear Blast Records"],
      ["Reborn", "https://www.youtube.com/watch?v=n4KKJ2iNnJM", "Nuclear Blast Records"],
      ["Years of Nothing", "https://www.youtube.com/watch?v=50vgBfDWmN0", "Nuclear Blast Records"]
    ],
    "Illdisposed": [
      ["Eyes Popping Out", "https://www.youtube.com/watch?v=yFoijhIiQtc", "Massacre Records"],
      ["Lay Low", "https://www.youtube.com/watch?v=p6COZApE9OE", "Massacre Records"],
      ["...For the Dead", "https://www.youtube.com/watch?v=FtzGtpHF74o", "Massacre Records"],
      ["Your Darkest Son (lyric video oficial)", "https://www.youtube.com/watch?v=dSOCQ_JBKwI", "Massacre Records"]
    ],
    "Carcass": [
      ["Corporal Jigsore Quandary", "https://www.youtube.com/watch?v=F5nGo7yUtlE", "Earache Records"],
      ["Incarnated Solvent Abuse", "https://www.youtube.com/watch?v=AfjYYh2AWrs", "Earache Records"],
      ["Heartwork", "https://www.youtube.com/watch?v=ZpbpOgUybBM", "Earache Records"],
      ["Unfit for Human Consumption", "https://www.youtube.com/watch?v=5KKYJD09qCk", "Nuclear Blast Records"]
    ],
    "Napalm Death": [
      ["Plague Rages", "https://www.youtube.com/watch?v=ZaCsZAaXlU4", "Earache Records"],
      ["Greed Killing", "https://www.youtube.com/watch?v=rLQvYoeqhfo", "Earache Records"],
      ["The Wolf I Feed", "https://www.youtube.com/watch?v=el5ewJxBASo", "Century Media Records"],
      ["Contagion", "https://www.youtube.com/watch?v=RCKYm2Gw8JA", "Century Media Records"]
    ],
    "Benediction": [
      ["The Grotesque", "https://www.youtube.com/watch?v=ZzbqDDY7_5o", "Benediction Band"],
      ["Stormcrow", "https://www.youtube.com/watch?v=M1vv1zPiJUE", "Nuclear Blast Records"],
      ["Iterations of I", "https://www.youtube.com/watch?v=MUcd_koHUn8", "Nuclear Blast Records"],
      ["Engines of War", "https://www.youtube.com/watch?v=X32lPrjt0Vw", "Nuclear Blast Records"]
    ],
    "Asphyx": [
      ["Death the Brutal Way", "https://www.youtube.com/watch?v=XNChRN79Z7E", "Century Media Records"],
      ["Deathhammer", "https://www.youtube.com/watch?v=IXhyzGc7_pc", "Century Media Records"],
      ["The Nameless Elite", "https://www.youtube.com/watch?v=RnlmBNeopmE", "Century Media Records"],
      ["Botox Implosion", "https://www.youtube.com/watch?v=9zw241m3JRQ", "Century Media Records"]
    ],
    "Gorefest": [
      ["Erase", "https://www.youtube.com/watch?v=25Wgpi7JVaY", "Nuclear Blast Records"],
      ["For the Masses", "https://www.youtube.com/watch?v=g1YH7PFy3no", "Nuclear Blast Records"],
      ["Soul Survivor", "https://www.youtube.com/watch?v=N0EcW36q534", "Nuclear Blast Records"]
    ],
    "Sinister": [
      ["Neurophobic", "https://www.youtube.com/watch?v=CYKoKR9kBiY", "Massacre Records"],
      ["The Strangulation (lyric video oficial)", "https://www.youtube.com/watch?v=ZQme9xDjxs4", "Massacre Records"],
      ["Blood Soaked Domain (lyric video oficial)", "https://www.youtube.com/watch?v=yTtNLIanrrQ", "Massacre Records"],
      ["Apostles of the Weak (lyric video oficial)", "https://www.youtube.com/watch?v=OyihcZLeLLc", "Massacre Records"]
    ],
    "Morgoth": [
      ["Isolated", "https://www.youtube.com/watch?v=OTb9HFabDrI", "Century Media Records"],
      ["Sold Baptism", "https://www.youtube.com/watch?v=f6U3bqRUY0I", "Century Media Records"],
      ["Under the Surface", "https://www.youtube.com/watch?v=jj4wcIP4Hy4", "Century Media Records"],
      ["Traitor", "https://www.youtube.com/watch?v=TNO7bZHtznw", "Century Media Records"]
    ],
    "Obscura": [
      ["The Anticosmic Overload", "https://www.youtube.com/watch?v=mesr2siegRg", "RelapseRecords"],
      ["Akroasis", "https://www.youtube.com/watch?v=BNAqGrVrcMw", "RelapseRecords"],
      ["Diluvium", "https://www.youtube.com/watch?v=-jypdLnySvA", "RelapseRecords"],
      ["When Stars Collide", "https://www.youtube.com/watch?v=YQdGX_zefvg", "Nuclear Blast Records"]
    ],
    "Vader": [
      ["Dark Age", "https://www.youtube.com/watch?v=fDOlnMNC53g", "Earache Records"],
      ["Sword of the Witcher", "https://www.youtube.com/watch?v=2Rx_AA5GfNE", "Vader"],
      ["Helleluyah (God Is Dead)", "https://www.youtube.com/watch?v=AhsxaLXSN64", "Vader"],
      ["Cold Demons", "https://www.youtube.com/watch?v=LPdbZOoSI8k", "Vader"]
    ],
    "Behemoth": [
      ["Conquer All", "https://www.youtube.com/watch?v=38j-i8jH7xk", "Behemoth"],
      ["Ov Fire and the Void", "https://www.youtube.com/watch?v=HCysz_0Hicg", "Behemoth"],
      ["Blow Your Trumpets Gabriel", "https://www.youtube.com/watch?v=Czx-OIyrQwQ", "Nuclear Blast Records"],
      ["Bartzabel", "https://www.youtube.com/watch?v=Dhfy9TPga-c", "Behemoth"]
    ],
    "Decapitated": [
      ["Spheres of Madness", "https://www.youtube.com/watch?v=8DgX6uf9DKY", "Earache Records"],
      ["Day 69", "https://www.youtube.com/watch?v=R2AxbuC4ab0", "Earache Records"],
      ["Earth Scar", "https://www.youtube.com/watch?v=yR7AnukIl8U", "Nuclear Blast Records"],
      ["Cancer Culture", "https://www.youtube.com/watch?v=IG5nXhGptj4", "Nuclear Blast Records"]
    ],
    "Gojira": [
      ["To Sirius", "https://www.youtube.com/watch?v=Dq4SvG4UrL0", "Gojira"],
      ["L'Enfant Sauvage", "https://www.youtube.com/watch?v=BGHlZwMYO9g", "Gojira"],
      ["Stranded", "https://www.youtube.com/watch?v=FNdC_3LR2AI", "Gojira"],
      ["Amazonia", "https://www.youtube.com/watch?v=B4CcX720DW4", "Gojira"]
    ],
    "Benighted": [
      ["Leatherface", "https://www.youtube.com/watch?v=oPDH83tFa9o", "Season of Mist"],
      ["A Personified Evil", "https://www.youtube.com/watch?v=N2JGKyKoork", "Season of Mist"],
      ["Scars", "https://www.youtube.com/watch?v=CW8FUPC5UbA", "Season of Mist"],
      ["Metastasis", "https://www.youtube.com/watch?v=dAARJR60bzg", "Season of Mist"]
    ],
    "Fleshgod Apocalypse": [
      ["The Violation", "https://www.youtube.com/watch?v=xjKyzwqIT7s", "Nuclear Blast Records"],
      ["Epilogue", "https://www.youtube.com/watch?v=LXLl68Llf8E", "Nuclear Blast Records"],
      ["Pathfinder", "https://www.youtube.com/watch?v=cAyR_wS1kxY", "Nuclear Blast Records"],
      ["Sugar", "https://www.youtube.com/watch?v=Xmq3iyW02b8", "Nuclear Blast Records"]
    ],
    "Avulsed": [
      ["Dead Flesh Awakened", "https://www.youtube.com/watch?v=NVG_D8j1Hzw", "XtreemMusic"],
      ["Let Me Taste Your Flesh", "https://www.youtube.com/watch?v=_JhX2wRLHTM", "avulsedvideos"],
      ["Lacerate to Dominate", "https://www.youtube.com/watch?v=ufrm5Aa9qsk", "XtreemMusic"],
      ["Phoenix Cryptobiosis", "https://www.youtube.com/watch?v=C2yup8CidkI", "XtreemMusic"]
    ],
    "Septicflesh": [
      ["Prometheus", "https://www.youtube.com/watch?v=7jB7OVYZUjs", "Season of Mist"],
      ["Portrait of a Headless Man", "https://www.youtube.com/watch?v=Kdg4DLAPC4A", "Season of Mist"],
      ["Martyr", "https://www.youtube.com/watch?v=9TXPzW5m-4c", "Season of Mist"],
      ["Neuromancer", "https://www.youtube.com/watch?v=tyKJueEk0XM", "Nuclear Blast Records"]
    ],
    "Aborted": [
      ["The Extirpation Agenda", "https://www.youtube.com/watch?v=UFQwMxVIwWM", "Century Media Records"],
      ["Vespertine Decay", "https://www.youtube.com/watch?v=i6h1GPZi-g8", "Century Media Records"],
      ["Dementophobia", "https://www.youtube.com/watch?v=zqolrLALUOY", "Century Media Records"],
      ["Death Cult", "https://www.youtube.com/watch?v=TCCU0p7CbOw", "Nuclear Blast Records"]
    ],
    "Belphegor": [
      ["Bondage Goat Zombie", "https://www.youtube.com/watch?v=2OuO6bHkC34", "Belphegor"],
      ["Hell's Ambassador", "https://www.youtube.com/watch?v=D0bIQyMsK9Q", "Nuclear Blast Records"],
      ["Der Geistertreiber", "https://www.youtube.com/watch?v=riOykB8uB_A", "Nuclear Blast Records"],
      ["The Devils", "https://www.youtube.com/watch?v=fWrmIqRNFQw", "Belphegor"]
    ],
    "Krabathor": [
      ["Pacifistic Death", "https://www.youtube.com/watch?v=uBAwZ7zlano", "HYPNOS official"],
      ["Apocrypha", "https://www.youtube.com/watch?v=ihcL-Crfz3U", "HYPNOS official"],
      ["Unnecessarity", "https://www.youtube.com/watch?v=3Yd_VH66Qmo", "HYPNOS official"],
      ["Liquid", "https://www.youtube.com/watch?v=y8C6hcQ-qmo", "HYPNOS official"]
    ],
    /* Death metal — Ásia — videoclipes oficiais (canal da banda ou da gravadora) */
    "Defiled": [
      ["Portal", "https://www.youtube.com/watch?v=EIiQ4IV_AD8", "Season of Mist"],
      ["Obsession", "https://www.youtube.com/watch?v=OpiUZbWDVYc", "Season of Mist"],
      ["Horror Beyond Horror", "https://www.youtube.com/watch?v=qK-VnCKq2q0", "Season of Mist"],
      ["Altered State", "https://www.youtube.com/watch?v=8V-fQLi863M", "Season of Mist"]
    ],
    "Jasad": [
      ["Getih Jang Getih V.2", "https://www.youtube.com/watch?v=GpFh_jt_C7M", "JASAD OFFICIAL"],
      ["Siliwangi", "https://www.youtube.com/watch?v=lxS8SkJJx2c", "JASAD OFFICIAL"],
      ["Pasukan Karuhun", "https://www.youtube.com/watch?v=oJPVmHfaOa4", "JASAD OFFICIAL"],
      ["Pancamakara (lyric video oficial)", "https://www.youtube.com/watch?v=H8ahyMDsQCY", "JASAD OFFICIAL"]
    ],
    "Deadsquad": [
      ["Curse of the Black Plague", "https://www.youtube.com/watch?v=WZhWH_AlDtI", "Deadsquad Official"],
      ["Patriot Moral Prematur", "https://www.youtube.com/watch?v=mKiXiYd-V_Q", "Deadsquad Official"],
      ["Enigmatic Pandemonium", "https://www.youtube.com/watch?v=AyYtuePAB1A", "Deadsquad Official"],
      ["Bangsat Kuasa", "https://www.youtube.com/watch?v=IqXJkiJOOkY", "Deadsquad Official"]
    ],
    "Demonic Resurrection": [
      ["The Unrelenting Surge of Vengeance", "https://www.youtube.com/watch?v=QiAPUC5VXFw", "Candlelight"],
      ["Narasimha — The Man-Lion", "https://www.youtube.com/watch?v=DVQkEAdVwUU", "Demonic Resurrection"],
      ["Krishna — The Cowherd", "https://www.youtube.com/watch?v=NxX06WMVFto", "Demonic Resurrection"],
      ["Death, Desolation and Despair", "https://www.youtube.com/watch?v=hsCABUlP-b8", "Demonic Resurrection"]
    ],
    "Melechesh": [
      ["Grand Gathas of Baal Sin", "https://www.youtube.com/watch?v=0O5D0A-YHxg", "Nuclear Blast Records"],
      ["Lost Tribes (lyric video oficial)", "https://www.youtube.com/watch?v=jvmUJV_qxTQ", "Nuclear Blast Records"],
      ["Multiple Truths (lyric video oficial)", "https://www.youtube.com/watch?v=euzd-Om57vM", "Nuclear Blast Records"],
      ["Raptors of Anzu (lyric video oficial)", "https://www.youtube.com/watch?v=gESmxS7AcQg", "Reigning Phoenix Music"]
    ],
    /* Death metal — Oceania — videoclipes oficiais (canal da banda ou da gravadora) */
    "Psycroptic": [
      ["Cold", "https://www.youtube.com/watch?v=Bquz9LScP3E", "Prosthetic Records"],
      ["Enslavement", "https://www.youtube.com/watch?v=LAnirAjOZ9c", "Prosthetic Records"],
      ["Initiate", "https://www.youtube.com/watch?v=IHbu2xKP59A", "Nuclear Blast Records"],
      ["Ashes of a New Dawn", "https://www.youtube.com/watch?v=MamKCyTy9z8", "Metal Blade Records"]
    ],
    "Ulcerate": [
      ["Dissolved Orders", "https://www.youtube.com/watch?v=3Ke2f1tvxCQ", "Debemur Morti Productions"],
      ["The Dawn Is Hollow", "https://www.youtube.com/watch?v=l31Xj44vJEA", "Debemur Morti Productions"],
      ["To See Death Just Once", "https://www.youtube.com/watch?v=UgpXvSzaqjo", "Debemur Morti Productions"],
      ["To Flow Through Ashen Hearts", "https://www.youtube.com/watch?v=5uOHFoEHCkc", "Debemur Morti Productions"]
    ],
    /* Death metal — África — videoclipes oficiais (canal da banda ou da gravadora) */
    "Vulvodynia": [
      ["Eternal Wasteland of Galaxies", "https://www.youtube.com/watch?v=yypdPjtc4To", "Unique Leader Records"],
      ["Twin Tyrants", "https://www.youtube.com/watch?v=Ih1eV02h6zo", "Unique Leader Records"],
      ["Artificial Divinity", "https://www.youtube.com/watch?v=X2NQ0kOmp64", "Unique Leader Records"],
      ["The Randlord", "https://www.youtube.com/watch?v=AdCzPWP6-Us", "Unique Leader Records"]
    ]
,
    /* Black metal — videoclipes oficiais */
    "Mayhem": [
      ["Falsified And Hated", "https://www.youtube.com/watch?v=e7jResTj9qc", "Century Media Records"],
      ["Black Glass Communion", "https://www.youtube.com/watch?v=4uS497qlbdE", "Century Media Records"],
      ["Anti", "https://www.youtube.com/watch?v=MyPTDo1Mi_U", "Season of Mist"]
    ],
    "Darkthrone": [
      ["Black Dawn Affiliation", "https://www.youtube.com/watch?v=YqUTjPhCIS0", "PeacevilleRecords"],
      ["Too Old Too Cold", "https://www.youtube.com/watch?v=Kze6ULtcIlE", "PeacevilleRecords"],
      ["Lesser Men", "https://www.youtube.com/watch?v=zWZfOeMmrM0", "PeacevilleRecords"]
    ],
    "Immortal": [
      ["Blashyrkh (Mighty Ravendark)", "https://www.youtube.com/watch?v=NP0H491rRFU", "Immortal and Nuclear Blast Records"],
      ["All Shall Fall", "https://www.youtube.com/watch?v=5f6qaqmCz58", "Nuclear Blast Records and Immortal"],
      ["Grim and Frostbitten Kingdoms", "https://www.youtube.com/watch?v=x_Q7TlcXLJ0", "Immortal and Nuclear Blast Records"],
      ["One By One", "https://www.youtube.com/watch?v=gUaFD4JFU8c", "Nuclear Blast Records and Immortal"],
      ["Unsilent Storms In The North Abyss", "https://www.youtube.com/watch?v=Zqzex7OAUoQ", "Immortal and Nuclear Blast Records"]
    ],
    "Emperor": [
      ["The Loss and Curse of Reverence", "https://www.youtube.com/watch?v=4FYwz2-_G_4", "Candlelight"],
      ["Empty", "https://www.youtube.com/watch?v=ZCHVqTodL_o", "Candlelight"],
      ["I Am The Black Wizards", "https://www.youtube.com/watch?v=jeMRYH4AvzU", "Emperor"]
    ],
    "Satyricon": [
      ["The Pentagram Burns", "https://www.youtube.com/watch?v=gxqC-uKp9Og", "Satyricon"],
      ["K.I.N.G.", "https://www.youtube.com/watch?v=xKuLSL1bZw4", "Satyricon"],
      ["Black Crow On A Tombstone", "https://www.youtube.com/watch?v=5GW1W72xHMs", "Satyricon"],
      ["To your brethren in the dark", "https://www.youtube.com/watch?v=IGCp3xcrybI", "Satyricon"],
      ["The Wolfpack", "https://www.youtube.com/watch?v=VRDh-ogdDOU", "Satyricon"]
    ],
    "Dimmu Borgir": [
      ["The Sacrilegious Scorn", "https://www.youtube.com/watch?v=F9cqKafnUrk", "Nuclear Blast Records and Dimmu Borgir"],
      ["Progenies of The Great Apocalypse", "https://www.youtube.com/watch?v=NiNTrKsQ8TU", "Dimmu Borgir"],
      ["Gateways", "https://www.youtube.com/watch?v=_jw7yk8hm_0", "Nuclear Blast Records and Dimmu Borgir"],
      ["Ulvgjeld & Blodsodel", "https://www.youtube.com/watch?v=1oOgpticdu0", "Nuclear Blast Records and Dimmu Borgir"],
      ["The Serpentine Offering", "https://www.youtube.com/watch?v=eAmMcBQavKE", "Nuclear Blast Records and Dimmu Borgir"]
    ],
    "Marduk": [
      ["Frontschwein", "https://www.youtube.com/watch?v=0yPOqlrCl1I", "Century Media Records"],
      ["Blood Of The Funeral", "https://www.youtube.com/watch?v=p63LTBX5vIs", "Century Media Records"],
      ["Shovel Beats Sceptre", "https://www.youtube.com/watch?v=oxBGX8uatrg", "Century Media Records"],
      ["Souls For Belial", "https://www.youtube.com/watch?v=EUWOqr_AJvI", "Century Media Records"],
      ["Viktoria", "https://www.youtube.com/watch?v=3V1I9XyB4-E", "Century Media Records"]
    ],
    "Watain": [
      ["The Howling", "https://www.youtube.com/watch?v=K_oPqu6xQDM", "Nuclear Blast Records and OfficialWatain"],
      ["We Remain", "https://www.youtube.com/watch?v=u-bNl58mAY8", "Nuclear Blast Records and OfficialWatain"],
      ["Nuclear Alchemy", "https://www.youtube.com/watch?v=qGPYb2y_PDA", "Century Media Records"],
      ["Outlaw", "https://www.youtube.com/watch?v=DJvTodICIVU", "Century Media Records"]
    ],
    "Dissection": [
      ["Starless Aeon", "https://www.youtube.com/watch?v=abIBQjFoKzc", "Dissection"],
      ["Where Dead Angels Lie", "https://www.youtube.com/watch?v=Q-qAwokf9-Y", "Dissection"],
      ["The Somberlain", "https://www.youtube.com/watch?v=FODZv5OAFcg", "Dissection"],
      ["Xeper-I-Set", "https://www.youtube.com/watch?v=NNuurkJbPBc", "Dissection"],
      ["Maha Kali", "https://www.youtube.com/watch?v=GXmYEyZyk2g", "Dissection"]
    ],
    "Rotting Christ": [
      ["In the name of God", "https://www.youtube.com/watch?v=R2Bt38pbvlo", "Rotting Christ TV"],
      ["Aealo (Re-recorded)", "https://www.youtube.com/watch?v=ue5k8sTqOHk", "Rotting Christ TV"],
      ["Like Father , Like Son", "https://www.youtube.com/watch?v=Y9mBomOM-rQ", "Rotting Christ TV"],
      ["Threnody", "https://www.youtube.com/watch?v=P6Uoa94Jx0Q", "Rotting Christ TV"],
      ["The Apostate", "https://www.youtube.com/watch?v=BWZNvjM3EFw", "Rotting Christ TV"]
    ],
    "Amen Corner": [
      ["Leviathan Destroyer", "https://www.youtube.com/watch?v=yJwvKLHHurM", "AMENCORNERHORDE"]
    ],
    "Wolves in the Throne Room": [
      ["Mountain Magick", "https://www.youtube.com/watch?v=p9N-9DAlbYM", "Wolves in the Throne Room and 2 more"],
      ["Ghosts Among The Obelisks", "https://www.youtube.com/watch?v=JrGGjtRiaWc", "Wolves in the Throne Room and 2 more"],
      ["Born From The Serpent's Eye", "https://www.youtube.com/watch?v=OnLTFeiXiiA", "Wolves in the Throne Room"],
      ["Primal Chasm (Gift of Fire)", "https://www.youtube.com/watch?v=m-sf8tGXWss", "Wolves in the Throne Room and 2 more"],
      ["Estuary", "https://www.youtube.com/watch?v=wU7D1awFMus", "Wolves in the Throne Room and 2 more"]
    ],
    /* Doom metal — tradicional — videoclipes oficiais */
    "Black Sabbath": [
      ["Paranoid", "https://www.youtube.com/watch?v=0qanF-91aJo", "Black Sabbath"],
      ["Sabbath Bloody Sabbath", "https://www.youtube.com/watch?v=mfTpjrzas5E", "Black Sabbath"],
      ["End of the Beginning", "https://www.youtube.com/watch?v=o0W91FrTlYk", "Black Sabbath"],
      ["Die Young", "https://www.youtube.com/watch?v=R8VFpGhP0JU", "RHINO"],
      ["TV Crimes", "https://www.youtube.com/watch?v=KdWnr_zxvnM", "RHINO"]
    ],
    "Candlemass": [
      ["Black Dwarf", "https://www.youtube.com/watch?v=8th_3AoTm_E", "Nuclear Blast Records"],
      ["ASTOROLUS – THE GREAT OCTOPUS", "https://www.youtube.com/watch?v=RtoBJDrkZhA", "CANDLEMASS OFFICIAL"],
      ["Sweet Evil Sun", "https://www.youtube.com/watch?v=zYk1adsNZcw", "Napalm Records"],
      ["Scandinavian Gods", "https://www.youtube.com/watch?v=rIdEdZ9i-x8", "Napalm Records"],
      ["Sabbath Bloody Sabbath", "https://www.youtube.com/watch?v=5cMPITYwvTs", "Napalm Records"]
    ],
    "Saint Vitus": [
      ["White Stallions", "https://www.youtube.com/watch?v=6MzRpyrryWk", "Season of Mist"],
      ["War Is Our Destiny", "https://www.youtube.com/watch?v=w-3m1HEiipE", "Season of Mist"],
      ["One Mind", "https://www.youtube.com/watch?v=xXYmobn6cTA", "Season of Mist"]
    ],
    "Pentagram": [
      ["Forever My Queen", "https://www.youtube.com/watch?v=dl1-Pi9DfuU", "RelapseRecords"]
    ],
    /* Doom metal — death-doom — videoclipes oficiais */
    "Paradise Lost": [
      ["Tyrants Serenade", "https://www.youtube.com/watch?v=C1_kMRiyt5w", "Nuclear Blast Records and Paradise Lost"],
      ["Forever Failure", "https://www.youtube.com/watch?v=ipLpGsY5wJs", "Paradise Lost"],
      ["Darker Thoughts", "https://www.youtube.com/watch?v=URJH3ZJzxB0", "Nuclear Blast Records and Paradise Lost"],
      ["Salvation", "https://www.youtube.com/watch?v=5_i00pSXhp8", "Nuclear Blast Records and Paradise Lost"],
      ["The Last Time", "https://www.youtube.com/watch?v=gSeRX-TbeUA", "Paradise Lost"]
    ],
    "My Dying Bride": [
      ["Your Broken Shore", "https://www.youtube.com/watch?v=F1DI7447ia0", "Nuclear Blast Records"],
      ["The 2nd of Three Bells", "https://www.youtube.com/watch?v=vx90QJQ9Jow", "Nuclear Blast Records"],
      ["Thornwyck Hymn", "https://www.youtube.com/watch?v=q9f4eZbSysQ", "Nuclear Blast Records"],
      ["To Outlive The Gods", "https://www.youtube.com/watch?v=IJpR_Y7nXA4", "Nuclear Blast Records"],
      ["A Kiss To Remember", "https://www.youtube.com/watch?v=phfpBeW4Smo", "My Dying Bride"]
    ],
    "Anathema": [
      ["Can't Let Go", "https://www.youtube.com/watch?v=1GPxPPOUVBc", "Kscope"],
      ["A Dying Wish", "https://www.youtube.com/watch?v=KnU8MILfRqA", "AnathemaMusic"],
      ["Under A Veil (Of Black Lace)", "https://www.youtube.com/watch?v=hSKBOQnAO6E", "AnathemaMusic"],
      ["Everwake", "https://www.youtube.com/watch?v=mpJ20iIwi1k", "AnathemaMusic"]
    ],
    "Katatonia": [
      ["Lilac", "https://www.youtube.com/watch?v=MisZzZzELSw", "Napalm Records and Katatonia"],
      ["Wind of no Change", "https://www.youtube.com/watch?v=Z87lfS3KaqA", "Napalm Records and Katatonia"],
      ["Opaline", "https://www.youtube.com/watch?v=yYzVCJRJhow", "Napalm Records"],
      ["Birds", "https://www.youtube.com/watch?v=_ILWPwc4KaY", "Napalm Records"],
      ["Austerity", "https://www.youtube.com/watch?v=hTj41rDTgBw", "Napalm Records"]
    ],
    "Swallow the Sun": [
      ["Cathedral Walls", "https://www.youtube.com/watch?v=g6W5ScOEv2c", "Spinefarm"],
      ["Firelights", "https://www.youtube.com/watch?v=Wul2yeGo3Wk", "Century Media Records"],
      ["Innocence Was Long Forgotten", "https://www.youtube.com/watch?v=oBkkyDzajDc", "Century Media Records"],
      ["Woven Into Sorrow", "https://www.youtube.com/watch?v=XKq4iECc8EA", "Century Media Records"],
      ["This House Has No Home", "https://www.youtube.com/watch?v=GB_lBS_FQKo", "Century Media Records"]
    ],
    /* Doom metal — funeral doom — videoclipes oficiais */
    "Skepticism": [
      ["Calla", "https://www.youtube.com/watch?v=Jpj6gR1AE24", "The Svart Records Channel"],
      ["The Departure", "https://www.youtube.com/watch?v=XpfILcUdnsw", "The Svart Records Channel"],
      ["Swan and The Raven", "https://www.youtube.com/watch?v=05rjYI8hom8", "The Svart Records Channel"]
    ],
    "Evoken": [
      ["None", "https://www.youtube.com/watch?v=VOKNgZC9wFU", "Profound Lore Records"]
    ],
    "Ahab": [
      ["Colossus Of The Liquid Graves", "https://www.youtube.com/watch?v=_y16EPGFK2E", "Napalm Records"],
      ["Mobilis In Mobili", "https://www.youtube.com/watch?v=-I7RSxrWuLY", "Napalm Records"],
      ["Like Red Foam (The Great Storm)", "https://www.youtube.com/watch?v=dhUwUBJz9ik", "Napalm Records"],
      ["Old Thunder", "https://www.youtube.com/watch?v=i6tXOl0YgDM", "AHAB DOOM"],
      ["The Isle", "https://www.youtube.com/watch?v=eK3ZlrH2ryY", "Napalm Records"]
    ],
    /* Doom metal — stoner doom — videoclipes oficiais */
    "Electric Wizard": [
      ["Sadiowitch", "https://www.youtube.com/watch?v=JS0phS6s-K0", "Electric Wizard"],
      ["L.S.D. (Lucifers Satanic Daughter) OFFICIAL PROMO 2021", "https://www.youtube.com/watch?v=L4uKxPyw9bs", "Electric Wizard"],
      ["I am nothing", "https://www.youtube.com/watch?v=ubBPXQ5U2_0", "Electric Wizard"],
      ["Black Mass", "https://www.youtube.com/watch?v=eE1vY0SiWrY", "Metal Blade Records"],
      ["See You In Hell", "https://www.youtube.com/watch?v=XX1530GNc6U", "Electric Wizard"]
    ],
    "Sleep": [
      ["Dragonaut", "https://www.youtube.com/watch?v=qMIS2BaDilY", "Earache Records"]
    ],
    "Kyuss": [
      ["Demon Cleaner", "https://www.youtube.com/watch?v=B7Ske2eKX2g", "Atlantic Records"],
      ["Thong Song", "https://www.youtube.com/watch?v=CtFuXV5FEvI", "Atlantic Records"]
    ],
    "Monolord": [
      ["The Last Leaf", "https://www.youtube.com/watch?v=FcRT_bFaz_0", "RelapseRecords and Monolord"],
      ["Empress Rising", "https://www.youtube.com/watch?v=rCc901E02eY", "RidingEasy Records and Monolord"],
      ["You Bastard", "https://www.youtube.com/watch?v=N-dfIpmX-xo", "RelapseRecords and Monolord"],
      ["The Weary", "https://www.youtube.com/watch?v=Xh34DZEaonQ", "RelapseRecords and Monolord"],
      ["Iodine", "https://www.youtube.com/watch?v=ETIrrMVF5uw", "RelapseRecords"]
    ],
    /* Doom metal — sludge — videoclipes oficiais */
    "Eyehategod": [
      ["Medicine Noose", "https://www.youtube.com/watch?v=VepTkVmh-WA", "Century Media Records"],
      ["Every Thing, Every Day", "https://www.youtube.com/watch?v=APu100Oboe4", "Century Media Records"],
      ["High Risk Trigger", "https://www.youtube.com/watch?v=YTwZdaNEWIw", "Century Media Records"],
      ["New Orleans Is the New Vietnam", "https://www.youtube.com/watch?v=lpVE2Jk8doE", "EYEHATEGOD"],
      ["My Name Is God (I Hate You)", "https://www.youtube.com/watch?v=p0k1WLzruHI", "EYEHATEGOD"]
    ],
    "Crowbar": [
      ["Bleeding From Every Hole", "https://www.youtube.com/watch?v=mLAdKSKa4tk", "Crowbar"],
      ["Chemical Godz", "https://www.youtube.com/watch?v=EneeLfh7A0Y", "Crowbar"],
      ["Walk With Knowledge Wisely", "https://www.youtube.com/watch?v=bbibXGd4mxY", "Century Media Records"],
      ["The Cemetery Angels", "https://www.youtube.com/watch?v=zy5UnS6QSo0", "Century Media Records"],
      ["Falling While Rising", "https://www.youtube.com/watch?v=SP83bdxymmM", "Crowbar"]
    ],
    "Acid Bath": [
      ["Toubabo Koomi", "https://www.youtube.com/watch?v=LC5PU9YNlGM", "ROTTEN RECORDS"],
      ["Paegan Love Song", "https://www.youtube.com/watch?v=fbZhqm79xeA", "Acid Bath Official"],
      ["Tranquilized", "https://www.youtube.com/watch?v=BidZc9EV-bg", "Acid Bath Official"],
      ["Dr. Seuss is Dead", "https://www.youtube.com/watch?v=V71tlOIrcic", "Acid Bath Official"]
    ],
    "Mastodon": [
      ["The Motherload", "https://www.youtube.com/watch?v=jWFWazj7Ud8", "Mastodon"],
      ["More Than I Could Chew", "https://www.youtube.com/watch?v=qJ1dc9BZaW8", "Mastodon"],
      ["Asleep In The Deep", "https://www.youtube.com/watch?v=zBXWBj7hIzg", "Mastodon"],
      ["Curl Of The Burl", "https://www.youtube.com/watch?v=lAihDAJX8Ow", "Mastodon"],
      ["Steambreather", "https://www.youtube.com/watch?v=HEubrZV04b0", "Mastodon"]
    ],
    /* Heavy metal tradicional e NWOBHM — videoclipes oficiais */
    "Iron Maiden": [
      ["The Trooper", "https://www.youtube.com/watch?v=X4bgXH3sJ2Q", "Iron Maiden"],
      ["Aces High", "https://www.youtube.com/watch?v=Xg9aQvjMS60", "Iron Maiden"],
      ["Run To The Hills", "https://www.youtube.com/watch?v=86URGgqONvA", "Iron Maiden"],
      ["Can I Play With Madness", "https://www.youtube.com/watch?v=Kvqr366Op3k", "Iron Maiden"],
      ["The Writing On The Wall", "https://www.youtube.com/watch?v=FhBnW7bZHEE", "Iron Maiden"]
    ],
    "Judas Priest": [
      ["Breaking The Law", "https://www.youtube.com/watch?v=L397TWLwrUU", "Judas Priest"],
      ["You've Got Another Thing Comin", "https://www.youtube.com/watch?v=coA75uoMF40", "Judas Priest"],
      ["Electric Eye", "https://www.youtube.com/watch?v=yMVV_HsHcX0", "Judas Priest"],
      ["Turbo Lover", "https://www.youtube.com/watch?v=JhY9GOhFwN4", "Judas Priest"],
      ["Crown of Horns", "https://www.youtube.com/watch?v=dMlvMsGRouM", "Judas Priest"]
    ],
    "Saxon": [
      ["Medusa", "https://www.youtube.com/watch?v=alyzaHBHdpU", "PlanetSaxon"],
      ["Hell, Fire And Damnation", "https://www.youtube.com/watch?v=UvJ1T_tGSBc", "PlanetSaxon"],
      ["Gods of Thunder", "https://www.youtube.com/watch?v=Asxj77ZerRg", "PlanetSaxon"],
      ["1066", "https://www.youtube.com/watch?v=-QOREbJ4D70", "PlanetSaxon"],
      ["There's Something In Roswell", "https://www.youtube.com/watch?v=7-xgVaQX4Hk", "PlanetSaxon"]
    ],
    "Diamond Head": [
      ["In The Heat Of The Night", "https://www.youtube.com/watch?v=nIm-KohpJOI", "Diamond Head Official"],
      ["Am I Evil?", "https://www.youtube.com/watch?v=GnupfNwf62M", "Diamond Head Official"],
      ["Belly of the Beast", "https://www.youtube.com/watch?v=BbnmxqdtTV4", "Diamond Head Official"],
      ["The Sleeper", "https://www.youtube.com/watch?v=sf_d7Vv-VWI", "Diamond Head Official"],
      ["No Remorse", "https://www.youtube.com/watch?v=NNUxAWjRkNo", "Diamond Head Official"]
    ],
    "Raven": [
      ["On and On", "https://www.youtube.com/watch?v=ymCiv5OdCVI", "Raven"],
      ["All Hell's Breaking Loose", "https://www.youtube.com/watch?v=b_eVM_R5W9o", "Raven"],
      ["Surf The Tsunami", "https://www.youtube.com/watch?v=IjHXssp4X9o", "Raven"],
      ["Go For The Gold", "https://www.youtube.com/watch?v=vqoVHxDncxw", "Raven"],
      ["Top Of The Mountain", "https://www.youtube.com/watch?v=BfvOlK9OSa0", "Raven"]
    ],
    "Accept": [
      ["Teutonic Terror", "https://www.youtube.com/watch?v=req-oDf2ZRc", "Nuclear Blast Records"],
      ["The Undertaker", "https://www.youtube.com/watch?v=DQy6npwdwsY", "Nuclear Blast Records"],
      ["Pandemic", "https://www.youtube.com/watch?v=ZJxS1Bpnkl4", "Nuclear Blast Records"],
      ["Stampede", "https://www.youtube.com/watch?v=qbUXHTWZ9vk", "Nuclear Blast Records"],
      ["The Reckoning", "https://www.youtube.com/watch?v=yV8USmxRzw0", "Napalm Records"]
    ],
    "Running Wild": [
      ["Raw Ride", "https://www.youtube.com/watch?v=-D8TKMpYLrI", "Noise Records"],
      ["Final Gates", "https://www.youtube.com/watch?v=WWy4nZQM9KA", "Noise Records"],
      ["Riding The Storm", "https://www.youtube.com/watch?v=Hg_uIQa_5es", "Noise Records"]
    ],
    "Motörhead": [
      ["Ace Of Spades", "https://www.youtube.com/watch?v=3mbvWn1EY6g", "Motörhead Official"],
      ["Killed By Death", "https://www.youtube.com/watch?v=LZ5fIKmn1ok", "Motörhead Official"],
      ["Rock Out", "https://www.youtube.com/watch?v=tHV7AwkzYWg", "Motörhead Official"],
      ["Whorehouse Blues", "https://www.youtube.com/watch?v=6fQc57t7VSA", "Motörhead Official"],
      ["Overkill", "https://www.youtube.com/watch?v=MlzTET_8SQg", "Motörhead Official"]
    ],
    "Dio": [
      ["Rainbow In The Dark", "https://www.youtube.com/watch?v=PrBUjXaRSUQ", "RHINO"],
      ["Holy Diver", "https://www.youtube.com/watch?v=2lvs2FzF64o", "RHINO"],
      ["The Last In Line", "https://www.youtube.com/watch?v=360xvnsduDg", "RHINO"],
      ["Rock 'n' Roll Children", "https://www.youtube.com/watch?v=D0JWch9baEQ", "RHINO"],
      ["All The Fools Sailed Away", "https://www.youtube.com/watch?v=pq330xEyTuY", "RHINO"]
    ],
    "Manowar": [
      ["Gloves Of Metal (Special Edition)", "https://www.youtube.com/watch?v=jyjNkG3yKak", "MANOWAR"],
      ["The Heart of Steel MMXIV", "https://www.youtube.com/watch?v=zlCqgQMjuNw", "MANOWAR"],
      ["Army Of The  Immortals", "https://www.youtube.com/watch?v=t8ULKl7-lo4", "MANOWAR"],
      ["Warriors of the World United", "https://www.youtube.com/watch?v=hhHcNGZ5OBI", "MANOWAR"],
      ["The Gods Made Heavy Metal", "https://www.youtube.com/watch?v=g4rlGog0XRc", "MANOWAR"]
    ],
    "Loudness": [
      ["Soul on Fire", "https://www.youtube.com/watch?v=OFayf6YiNak", "earMUSIC"],
      ["OEOEO", "https://www.youtube.com/watch?v=AeTB6WoVtao", "earMUSIC"],
      ["Tengoku No Tobira (Heaven's Door)", "https://www.youtube.com/watch?v=ETpm_9_mcLc", "earMUSIC"],
      ["The power of truth", "https://www.youtube.com/watch?v=3y_A94v9vFE", "LOUDNESSofficial"],
      ["Like Hell", "https://www.youtube.com/watch?v=_ZetnzeGVUQ", "LOUDNESSofficial"]
    ],
    /* Power metal — videoclipes oficiais */
    "Helloween": [
      ["I Want Out", "https://www.youtube.com/watch?v=FjV8SHjHvHk", "Helloween"],
      ["Are You Metal?", "https://www.youtube.com/watch?v=XfSUCJACyKs", "Helloween"],
      ["Best Time", "https://www.youtube.com/watch?v=UoHtkR7SEB0", "Helloween"],
      ["If I Could Fly", "https://www.youtube.com/watch?v=23Cca-7UX-E", "Helloween"],
      ["Paint A New World", "https://www.youtube.com/watch?v=kDXfR-0MwJM", "Helloween"]
    ],
    "Gamma Ray": [
      ["Rise", "https://www.youtube.com/watch?v=Ajxi-ARL2bY", "earMUSIC"],
      ["Empathy", "https://www.youtube.com/watch?v=Z2Bv4UkCyEA", "earMUSIC"],
      ["To The Metal", "https://www.youtube.com/watch?v=H8oBoRYmydc", "earMUSIC"]
    ],
    "Blind Guardian": [
      ["The Bard's Song", "https://www.youtube.com/watch?v=n63UbX5kzAc", "Blind Guardian"],
      ["A Voice In The Dark", "https://www.youtube.com/watch?v=eIZNb96EQJ8", "Blind Guardian"],
      ["Another Stranger Me", "https://www.youtube.com/watch?v=WNJ6kzE5nA8", "Blind Guardian"],
      ["Secrets Of The American Gods", "https://www.youtube.com/watch?v=ReaFJ_MD2cs", "Nuclear Blast Records"],
      ["Deliver Us From Evil", "https://www.youtube.com/watch?v=d1mkqz422lg", "Nuclear Blast Records"]
    ],
    "Stratovarius": [
      ["Eagleheart", "https://www.youtube.com/watch?v=UGJV6cJkFcc", "Stratovarius Official"],
      ["Hunting High and Low", "https://www.youtube.com/watch?v=kG4uQ6Tk7fY", "Stratovarius Official"],
      ["A Million Light Years Away", "https://www.youtube.com/watch?v=Anwio7FVUyI", "Stratovarius Official"],
      ["If The Story Is Over", "https://www.youtube.com/watch?v=U2Lc6Ph-m5M", "earMUSIC"],
      ["Unbreakable", "https://www.youtube.com/watch?v=cfYkn1LAPKY", "earMUSIC"]
    ],
    "Rhapsody of Fire": [
      ["Sea Of Fate", "https://www.youtube.com/watch?v=TunaJNTkc04", "Nuclear Blast Records"],
      ["Chains Of Destiny", "https://www.youtube.com/watch?v=DxM6gD-NUBY", "AFM Records"],
      ["Rain Of Fury", "https://www.youtube.com/watch?v=_tF692t0I9c", "AFM Records"],
      ["Challenge the Wind", "https://www.youtube.com/watch?v=yHT1bB87U6A", "AFM Records"],
      ["Un'Ode Per L'Eroe", "https://www.youtube.com/watch?v=5DbqswpFk0E", "AFM Records"]
    ],
    "HammerFall": [
      ["Glory To The Brave", "https://www.youtube.com/watch?v=YLQtS84ccyk", "Nuclear Blast Records"],
      ["Hector's Hymn", "https://www.youtube.com/watch?v=PtGFIrvtiAs", "Nuclear Blast Records"],
      ["Bloodbound", "https://www.youtube.com/watch?v=BSDsYmZREwo", "Nuclear Blast Records"],
      ["Avenge The Fallen", "https://www.youtube.com/watch?v=Niebgo_BD2Q", "Nuclear Blast Records"],
      ["Any Means Necessary", "https://www.youtube.com/watch?v=vkmlujV-TvU", "Nuclear Blast Records"]
    ],
    "Sabaton": [
      ["Templars", "https://www.youtube.com/watch?v=B10ECkQXQtU", "Sabaton and Better Noise Music"],
      ["Soldier Of Heaven", "https://www.youtube.com/watch?v=LYI3eegIJlI", "Sabaton and Nuclear Blast Records"],
      ["A Tiger Among Dragons", "https://www.youtube.com/watch?v=auPilyhiDDc", "Sabaton and Better Noise Music"],
      ["The Last Stand", "https://www.youtube.com/watch?v=i9BupglHdtM", "Sabaton and Nuclear Blast Records"],
      ["I, Emperor", "https://www.youtube.com/watch?v=FhitH0BnDX4", "Sabaton and Better Noise Music"]
    ],
    "Angra": [
      ["Silent Call", "https://www.youtube.com/watch?v=bpvkkQXyt-c", "Angra"],
      ["Final Light", "https://www.youtube.com/watch?v=yp1vXOiKVgk", "Angra"],
      ["Black Hearted Soul", "https://www.youtube.com/watch?v=4VIteJzGCr8", "Angra"],
      ["Ride Into The Storm", "https://www.youtube.com/watch?v=64YSuGo_QKQ", "Reigning Phoenix Music"],
      ["Tide Of Changes", "https://www.youtube.com/watch?v=x_kH0Php1sA", "Reigning Phoenix Music"]
    ],
    "Shaman": [
      ["Here I Am", "https://www.youtube.com/watch?v=6Ge21BOyips", "Shaman Band Official"],
      ["Ritual", "https://www.youtube.com/watch?v=L1EznLy-5ak", "Shaman Band Official"],
      ["Time Will Come", "https://www.youtube.com/watch?v=tK4AT5uI_gg", "Shaman Band Official"],
      ["More", "https://www.youtube.com/watch?v=nKCn5RHpPRE", "Shaman Band Official"],
      ["Ancient Winds", "https://www.youtube.com/watch?v=KbXuNXcyJ3M", "Shaman Band Official"]
    ],
    "DragonForce": [
      ["Through the Fire and Flames", "https://www.youtube.com/watch?v=0jgrCKhxE1s", "DragonForce and Herman Li"],
      ["Hunger of the Beast", "https://www.youtube.com/watch?v=VDh_SzEZR_0", "DragonForce and 3 more"],
      ["Razorblade Meltdown", "https://www.youtube.com/watch?v=Ht737SA3X1M", "DragonForce"],
      ["Neverending Nightmare", "https://www.youtube.com/watch?v=nNuzCI4RpAI", "DragonForce and 3 more"],
      ["Burning Heart (ft. Alissa White-Gluz)", "https://www.youtube.com/watch?v=y0Th1P3ef5o", "DragonForce and 3 more"]
    ],
    /* Speed metal — videoclipes oficiais */
    "Agent Steel": [
      ["Way of the Mechanism", "https://www.youtube.com/watch?v=EEIxx1jlyeo", "Agent Steel Official"]
    ],
    "Savage Grace": [
      ["Star Crossed Lovers", "https://www.youtube.com/watch?v=8GOl45qRypA", "Massacre Records"],
      ["Automoton", "https://www.youtube.com/watch?v=v10rDor5T8A", "Massacre Records"],
      ["Stealin' My Heart Away", "https://www.youtube.com/watch?v=m5P6M07ek24", "Massacre Records"],
      ["Rendezvous", "https://www.youtube.com/watch?v=9TZnBSAtlEE", "SavageGraceVEVO"]
    ],
    "Enforcer": [
      ["Mesmerized By Fire", "https://www.youtube.com/watch?v=o8qr6stR7dI", "Enforcer"],
      ["Nostalgia", "https://www.youtube.com/watch?v=XhfrJAPbOCY", "Nuclear Blast Records"],
      ["Running In Menace", "https://www.youtube.com/watch?v=uMJfJqP3HSA", "Nuclear Blast Records"],
      ["Die For The Devil", "https://www.youtube.com/watch?v=LSvSxlOv6F4", "Nuclear Blast Records"],
      ["Coming Alive", "https://www.youtube.com/watch?v=Kjm4OyFrGY0", "Nuclear Blast Records"]
    ],
    "Ranger": [
      ["Storm Of Power", "https://www.youtube.com/watch?v=cHN9fBRGhs0", "RangerVEVO"]
    ],
    "Midnight": [
      ["Fucking Speed and Darkness", "https://www.youtube.com/watch?v=Gfy1guqjuzU", "Metal Blade Records"],
      ["Szex Witchery", "https://www.youtube.com/watch?v=v5BLur53iDg", "Metal Blade Records"],
      ["Cleveland Metal", "https://www.youtube.com/watch?v=kacGFOY92rY", "Metal Blade Records"],
      ["F.O.A.L.", "https://www.youtube.com/watch?v=LeCAZz3Rhss", "Metal Blade Records"]
    ],
    "Bütcher": [
      ["Keep The Steele (Flamin' Hot)", "https://www.youtube.com/watch?v=60s93M3K2Fo", "Bütcher Speed Metal"],
      ["45 RPM Metal", "https://www.youtube.com/watch?v=hiWIyMG_AdY", "Bütcher Speed Metal"],
      ["Elektrik Exekutioner", "https://www.youtube.com/watch?v=ojXP1QyPnec", "Bütcher Speed Metal"],
      ["Thermonuklear Road Warrior", "https://www.youtube.com/watch?v=TLCaSnMfj_4", "Bütcher Speed Metal"],
      ["666 Goats Carry My Chariot", "https://www.youtube.com/watch?v=HBJrAfSVmB4", "Bütcher Speed Metal"]
    ],
    /* Groove metal — videoclipes oficiais */
    "Machine Head": [
      ["ØUTSIDER", "https://www.youtube.com/watch?v=-V225Y64scQ", "Machine Head"],
      ["Now We Die", "https://www.youtube.com/watch?v=zSiKETBjARk", "Machine Head"],
      ["Do or Die", "https://www.youtube.com/watch?v=dol9afjkDV0", "Machine Head"],
      ["CHØKE ØN THE ASHES ØF YØUR HATE", "https://www.youtube.com/watch?v=rxyxGqLm8fU", "Machine Head"],
      ["BØNESCRAPER", "https://www.youtube.com/watch?v=2yayUQhH-N0", "Machine Head"]
    ],
    "Lamb of God": [
      ["Into Oblivion", "https://www.youtube.com/watch?v=QIKEy_xgBjk", "Lamb of God"],
      ["St. Catherine's Wheel", "https://www.youtube.com/watch?v=8Alu6zyuTp4", "Lamb of God"],
      ["Redneck", "https://www.youtube.com/watch?v=oqdZpxkzNvc", "Lamb of God"],
      ["Laid to Rest", "https://www.youtube.com/watch?v=HL9kaJZw8iw", "Lamb of God"],
      ["Ruin", "https://www.youtube.com/watch?v=iFm9v0wvEnw", "Lamb of God"]
    ],
    "Soulfly": [
      ["Prophecy", "https://www.youtube.com/watch?v=hDhs1qaJKlA", "SOULFLY"],
      ["No Pain = No Power", "https://www.youtube.com/watch?v=LxmW2wbG0Es", "SOULFLY and Nuclear Blast Records"],
      ["Favela / Dystopia", "https://www.youtube.com/watch?v=O2Z80Zh1K2g", "SOULFLY and Nuclear Blast Records"],
      ["Archangel", "https://www.youtube.com/watch?v=0WMMdgttj_0", "Nuclear Blast Records"],
      ["Unleash", "https://www.youtube.com/watch?v=jcC1WHSChWo", "Roadrunner Records"]
    ],
    "Chimaira": [
      ["Resurrection", "https://www.youtube.com/watch?v=mzv7O9siFXY", "Nuclear Blast Records"],
      ["Destroy And Dominate", "https://www.youtube.com/watch?v=QcAsXVSDWC4", "Nuclear Blast Records"],
      ["Nothing Remains", "https://www.youtube.com/watch?v=gIScWpfZ2Z4", "Roadrunner Records"],
      ["Power Trip", "https://www.youtube.com/watch?v=s-AMAIUBBhU", "Roadrunner Records"],
      ["Down Again", "https://www.youtube.com/watch?v=HUwE_w7-cx0", "Roadrunner Records"]
    ],
    "DevilDriver": [
      ["Strike and Kill", "https://www.youtube.com/watch?v=FEx__rRXxII", "Napalm Records and DevilDriver"],
      ["Hold Back The Day", "https://www.youtube.com/watch?v=aXPi5U6BLeo", "Roadrunner Records"],
      ["I Could Care Less", "https://www.youtube.com/watch?v=B9_nsXgtD6k", "Roadrunner Records"],
      ["Clouds Over California", "https://www.youtube.com/watch?v=i8XOCwVXlS4", "Roadrunner Records"],
      ["Dig Your Own Grave", "https://www.youtube.com/watch?v=MmxM1USsT2s", "Napalm Records"]
    ],
    "Ektomorf": [
      ["HERETIC", "https://www.youtube.com/watch?v=TqzP08N-myg", "ektomorfHU"],
      ["Suicide Note", "https://www.youtube.com/watch?v=w4mgM29OPM0", "ektomorfHU"],
      ["Numb And Sick", "https://www.youtube.com/watch?v=qRGC-0P5fqE", "AFM Records"],
      ["You Can't Control Me", "https://www.youtube.com/watch?v=eWw2E77aG64", "AFM Records"],
      ["I'm Your Last Hope", "https://www.youtube.com/watch?v=78x6NyTcwXw", "AFM Records"]
    ],
    /* Melodic death metal — videoclipes oficiais */
    "In Flames": [
      ["Take This Life", "https://www.youtube.com/watch?v=GRiC35zeziU", "In Flames and Nuclear Blast Records"],
      ["Meet Your Maker", "https://www.youtube.com/watch?v=e_MSqS1-Ubs", "Nuclear Blast Records and In Flames"],
      ["Alias", "https://www.youtube.com/watch?v=fV6q5BrS0Bw", "In Flames and Nuclear Blast Records"],
      ["The Quiet Place", "https://www.youtube.com/watch?v=2d1pRlRxkJw", "In Flames and Nuclear Blast Records"],
      ["Cloud Connected", "https://www.youtube.com/watch?v=B7iIS91fMAc", "In Flames and Nuclear Blast Records"]
    ],
    "Dark Tranquillity": [
      ["Not Nothing", "https://www.youtube.com/watch?v=pBsVsLRSgfE", "Century Media Records"],
      ["Focus shift", "https://www.youtube.com/watch?v=yCeRS3nhSKE", "Dark Tranquillity"],
      ["Wayward Eyes", "https://www.youtube.com/watch?v=u9NAqPr40VU", "Century Media Records"],
      ["Forward Momentum", "https://www.youtube.com/watch?v=suhuQlYZwtE", "Century Media Records"],
      ["Therein", "https://www.youtube.com/watch?v=pqRceAh2Jck", "Century Media Records"]
    ],
    "Soilwork": [
      ["Let This River Flow", "https://www.youtube.com/watch?v=GNm0j1ETqG0", "Soilwork"],
      ["Witan", "https://www.youtube.com/watch?v=IBlmuFqpk0A", "Soilwork"],
      ["Stabbing The Drama", "https://www.youtube.com/watch?v=_4HveGUEfZI", "Soilwork"],
      ["Rejection Role", "https://www.youtube.com/watch?v=VKZBFts4lPo", "Nuclear Blast Records"],
      ["Övergivenheten", "https://www.youtube.com/watch?v=8lnviIWjliE", "Nuclear Blast Records"]
    ],
    "Kalmah": [
      ["Seventh Swamphony", "https://www.youtube.com/watch?v=RcxlexAJycY", "Spinefarm"],
      ["12 Gauge", "https://www.youtube.com/watch?v=9L4rHQu3npQ", "Spinefarm"],
      ["Take Me Away", "https://www.youtube.com/watch?v=Qrw0UUqr4vk", "Spinefarm"],
      ["Blood Ran Cold", "https://www.youtube.com/watch?v=LyOm55DW3HY", "Spinefarm"]
    ],
    "Omnium Gatherum": [
      ["My Pain", "https://www.youtube.com/watch?v=i5wDoaM_HDQ", "Century Media Records"],
      ["The Darkest City", "https://www.youtube.com/watch?v=BK8eDu-tuSA", "Century Media Records"],
      ["Frontiers", "https://www.youtube.com/watch?v=ubmuUiozKyo", "Century Media Records"],
      ["Reckoning", "https://www.youtube.com/watch?v=gowDWEr5SDY", "Century Media Records"],
      ["Fortitude", "https://www.youtube.com/watch?v=8B0BBq4skoY", "Century Media Records"]
    ],
    "Be'lakor": [
      ["Valence", "https://www.youtube.com/watch?v=nR3a9Ul9alM", "Napalm Records"],
      ["Hidden Window", "https://www.youtube.com/watch?v=pYZQVgL84rA", "Napalm Records"],
      ["Foothold", "https://www.youtube.com/watch?v=08jzDDxTO_4", "Napalm Records"],
      ["Absit Omen", "https://www.youtube.com/watch?v=oOHdA7KCDHo", "Be'lakor"],
      ["The Dream and the Waking", "https://www.youtube.com/watch?v=VsgEOXlaaI8", "Be'lakor"]
    ],
    "The Black Dahlia Murder": [
      ["Moonlight Equilibrium", "https://www.youtube.com/watch?v=aRUJU1G1VJY", "The Black Dahlia Murder"],
      ["Miasma", "https://www.youtube.com/watch?v=niQXK2krrZQ", "The Black Dahlia Murder"],
      ["Funeral Thirst", "https://www.youtube.com/watch?v=6HbZDHfMyXM", "Metal Blade Records"],
      ["What A Horrible Night To Have A Curse", "https://www.youtube.com/watch?v=mEACzoMJuMA", "Metal Blade Records"],
      ["Goat of Departure", "https://www.youtube.com/watch?v=q4kCyXLwhN0", "Metal Blade Records"]
    ],
    /* Grindcore e deathgrind — videoclipes oficiais */
    "Brutal Truth": [
      ["Sugar Daddy", "https://www.youtube.com/watch?v=c8Ih-dX-LDE", "RelapseRecords"],
      ["Get A Therapist...Spare The World", "https://www.youtube.com/watch?v=Ifru1ekJgVE", "RelapseRecords"],
      ["Dead Smart", "https://www.youtube.com/watch?v=lT3lZNZMUFU", "RelapseRecords"],
      ["Malice / Fuck Cancer", "https://www.youtube.com/watch?v=_5LLqdT4wmg", "RelapseRecords"]
    ],
    "Terrorizer": [
      ["Hordes of Zombies", "https://www.youtube.com/watch?v=kTPO5A4KFlc", "Season of Mist"]
    ],
    "Nasum": [
      ["Wrath", "https://www.youtube.com/watch?v=GVR9LanXmJ4", "RelapseRecords"],
      ["Shadows", "https://www.youtube.com/watch?v=kCFAazNBMPs", "NasumOfficial"]
    ],
    "Pig Destroyer": [
      ["Piss Angel", "https://www.youtube.com/watch?v=BEDGec_sQow", "RelapseRecords and Pig Destroyer"],
      ["The Torture Fields", "https://www.youtube.com/watch?v=ZDn084oMsL4", "RelapseRecords and Pig Destroyer"],
      ["Loathsome", "https://www.youtube.com/watch?v=R_SqtCNhv44", "RelapseRecords and Pig Destroyer"],
      ["Mt. Skull", "https://www.youtube.com/watch?v=7IMhNSro3GE", "RelapseRecords and Pig Destroyer"],
      ["Gravedancer", "https://www.youtube.com/watch?v=GvjGipvKaF0", "RelapseRecords and Pig Destroyer"]
    ],
    "Wormrot": [
      ["Grieve / Weeping Willow / Voiceless Choir", "https://www.youtube.com/watch?v=VVk_C_wp1j0", "Earache Records"],
      ["Behind Closed Doors", "https://www.youtube.com/watch?v=yJGYqFAzsHc", "Earache Records"],
      ["Voiceless Choir", "https://www.youtube.com/watch?v=JkShFMwqIAQ", "Earache Records"],
      ["Buried the Sun/Face Of Disgrace", "https://www.youtube.com/watch?v=6SflG4us5qw", "Earache Records"]
    ],
    "Cattle Decapitation": [
      ["Your Disposal", "https://www.youtube.com/watch?v=szOlMfoN-jU", "Cattle Decapitation"],
      ["Dead End Residents", "https://www.youtube.com/watch?v=2J4JiS9-br8", "Metal Blade Records and Cattle Decapitation"],
      ["Kingdom of Tyrants: The Extended Minifilm Version", "https://www.youtube.com/watch?v=Il5TVnQw30g", "Cattle Decapitation"],
      ["Scourge of the Offspring", "https://www.youtube.com/watch?v=ksCKFkioYL8", "Metal Blade Records"],
      ["A Photic Doom", "https://www.youtube.com/watch?v=HfeZniCvaXs", "Metal Blade Records"]
    ],
    "Misery Index": [
      ["Decline and Fall", "https://www.youtube.com/watch?v=jrX-JQx1k7I", "Misery Index Official"],
      ["New Salem", "https://www.youtube.com/watch?v=5H86kI_v5Jk", "Season of Mist"],
      ["Traitors", "https://www.youtube.com/watch?v=hB8JQ1kHHbo", "RelapseRecords"],
      ["Conquistadores", "https://www.youtube.com/watch?v=2aBXIPZUlx4", "RelapseRecords"],
      ["Naysayer", "https://www.youtube.com/watch?v=ZQY62Xq7EF4", "Season of Mist"]
    ],
    /* Metal progressivo — videoclipes oficiais */
    "Dream Theater": [
      ["Another Day", "https://www.youtube.com/watch?v=LYtiDCXLAcQ", "Dream Theater"],
      ["Pull Me Under", "https://www.youtube.com/watch?v=mipc-JxrhRk", "Dream Theater"],
      ["Night Terror", "https://www.youtube.com/watch?v=2IPT60hvGw4", "Dream Theater"],
      ["The Gift Of Music", "https://www.youtube.com/watch?v=fae4FQ4McSY", "Dream Theater"],
      ["Bend The Clock", "https://www.youtube.com/watch?v=JuZ2zp-6lLY", "Dream Theater"]
    ],
    "Fates Warning": [
      ["Seven Stars", "https://www.youtube.com/watch?v=Q87WWwDuB6I", "Fates Warning"],
      ["Point Of View", "https://www.youtube.com/watch?v=eRe7MTZ_Ucg", "Metal Blade Records"],
      ["Through Different Eyes", "https://www.youtube.com/watch?v=XDf04d-vTfQ", "Metal Blade Records"],
      ["Monument", "https://www.youtube.com/watch?v=gbRQyJ2uuNw", "Metal Blade Records"],
      ["Silent Cries", "https://www.youtube.com/watch?v=7NueziW79pU", "Metal Blade Records"]
    ],
    "Queensrÿche": [
      ["Silent Lucidity", "https://www.youtube.com/watch?v=jhat-xUQ6dw", "Queensrÿche"],
      ["Jet City Woman", "https://www.youtube.com/watch?v=EHapAsmvGEU", "Queensrÿche"],
      ["Anybody Listening?", "https://www.youtube.com/watch?v=T_3P8yffABE", "Queensrÿche"],
      ["Empire", "https://www.youtube.com/watch?v=NSTct2FFamw", "Queensrÿche"],
      ["Another Rainy Night", "https://www.youtube.com/watch?v=V5fuP3teihg", "Queensrÿche"]
    ],
    "Opeth": [
      ["§7", "https://www.youtube.com/watch?v=lebYPPES5ss", "Reigning Phoenix Music and Opeth"],
      ["Paragraph One", "https://www.youtube.com/watch?v=jUHrVfeIw44", "Opeth"],
      ["Universal Truth", "https://www.youtube.com/watch?v=ypdlAMXIvCM", "Opeth"],
      ["Era", "https://www.youtube.com/watch?v=98wXIjkO4i0", "Opeth"],
      ["Porcelain Heart", "https://www.youtube.com/watch?v=D0cDmm7Cz_k", "Roadrunner Records"]
    ],
    "Tool": [
      ["Schism", "https://www.youtube.com/watch?v=MM62wjLrgmA", "TOOL"],
      ["Vicarious", "https://www.youtube.com/watch?v=h_TUP2vuaDs", "TOOL"],
      ["Sober", "https://www.youtube.com/watch?v=nspxAG12Cpc", "TOOL"],
      ["Parabola", "https://www.youtube.com/watch?v=-_nQhGR0K8M", "TOOL"],
      ["Ænema", "https://www.youtube.com/watch?v=CehYA3omb5o", "TOOL"]
    ],
    "Between the Buried and Me": [
      ["Astral Body", "https://www.youtube.com/watch?v=iRbnY8EK4Ew", "Metal Blade Records"],
      ["The Coma Machine", "https://www.youtube.com/watch?v=R40wAZxMsTg", "Metal Blade Records"],
      ["Lay Your Ghosts to Rest", "https://www.youtube.com/watch?v=t5a4fZTNal8", "Metal Blade Records"],
      ["Memory Palace", "https://www.youtube.com/watch?v=CEpu2keRMwI", "Metal Blade Records"]
    ],
    "Haken": [
      ["delirium", "https://www.youtube.com/watch?v=mBv0TLSahW4", "Haken"],
      ["The Alphabet of Me", "https://www.youtube.com/watch?v=LQJ-e75ZSj8", "Haken"],
      ["Taurus", "https://www.youtube.com/watch?v=4FQBK4CFWbI", "Haken"],
      ["Lovebite", "https://www.youtube.com/watch?v=MjqRKeTOTk8", "Haken"],
      ["Lapse", "https://www.youtube.com/watch?v=EdabtT7mUGI", "Haken"]
    ],
    "Leprous": [
      ["Like A Sunken Ship", "https://www.youtube.com/watch?v=fAFPje41KtY", "InsideOutMusicTV"],
      ["The Price", "https://www.youtube.com/watch?v=0G9Qd_84YZs", "InsideOutMusicTV"],
      ["Alleviate", "https://www.youtube.com/watch?v=12eFq16CXSU", "InsideOutMusicTV"],
      ["Below", "https://www.youtube.com/watch?v=4nPwBSaJmgI", "InsideOutMusicTV"],
      ["Atonement", "https://www.youtube.com/watch?v=k-po0_DnsJk", "InsideOutMusicTV"]
    ],
    /* Folk, pagan e viking metal — videoclipes oficiais */
    "Bathory": [
      ["One Rode To Asa Bay", "https://www.youtube.com/watch?v=cE-UIbpag3I", "Bathory"],
      ["Born for Burning", "https://www.youtube.com/watch?v=KZ2RxFAyaBY", "Bathory"],
      ["Ring of Gold", "https://www.youtube.com/watch?v=n-NzW0dbSXo", "Bathory"],
      ["Necromansy", "https://www.youtube.com/watch?v=YmwgeY7ydDs", "Bathory"],
      ["Woman of Dark Desires", "https://www.youtube.com/watch?v=uryRdqFdvhw", "Bathory"]
    ],
    "Enslaved": [
      ["Solar Will", "https://www.youtube.com/watch?v=K8yPilIDAH0", "Nuclear Blast Records and Enslaved"],
      ["The Watcher", "https://www.youtube.com/watch?v=CGOHk2J4jV4", "Enslaved"],
      ["Forest Dweller", "https://www.youtube.com/watch?v=VwfHfQX6WSw", "Nuclear Blast Records"],
      ["Kingdom", "https://www.youtube.com/watch?v=IesJyfZ-P8A", "Nuclear Blast Records"],
      ["What Else Is There?", "https://www.youtube.com/watch?v=7_3WnNAJDRM", "Nuclear Blast Records"]
    ],
    "Finntroll": [
      ["Solsagan", "https://www.youtube.com/watch?v=mkVwA__Fk9g", "Century Media Records"],
      ["Under Bergets Rot", "https://www.youtube.com/watch?v=tEzuxkkGyWQ", "Century Media Records"],
      ["Forsen", "https://www.youtube.com/watch?v=ew6syPV1ZOY", "Century Media Records"],
      ["Häxbrygd", "https://www.youtube.com/watch?v=GclKDei5hHU", "Century Media Records"],
      ["Mask", "https://www.youtube.com/watch?v=zS1LyuY0qmI", "Century Media Records"]
    ],
    "Korpiklaani": [
      ["Aita", "https://www.youtube.com/watch?v=YALBFRma2cw", "Korpiklaani"],
      ["Vodka", "https://www.youtube.com/watch?v=g4LofIXbvrM", "Korpiklaani"],
      ["Gotta Go Home", "https://www.youtube.com/watch?v=107BmEbJl2k", "Korpiklaani"],
      ["Tequila", "https://www.youtube.com/watch?v=xoLmeOBn4ck", "Korpiklaani"],
      ["Saunaan", "https://www.youtube.com/watch?v=9zZYH2tvHQg", "Korpiklaani"]
    ],
    "Eluveitie": [
      ["The Call Of The Mountains", "https://www.youtube.com/watch?v=-w2m-TeLi6I", "Nuclear Blast Records and eluveitieofficial"],
      ["Omnos", "https://www.youtube.com/watch?v=msRy4vcSX4k", "Nuclear Blast Records and eluveitieofficial"],
      ["Inis Mona", "https://www.youtube.com/watch?v=iijKLHCQw5o", "Nuclear Blast Records and eluveitieofficial"],
      ["A Rose For Epona", "https://www.youtube.com/watch?v=_1lXdLus2WI", "Nuclear Blast Records and eluveitieofficial"],
      ["Thousandfold", "https://www.youtube.com/watch?v=kb8WGig0MLU", "Nuclear Blast Records and eluveitieofficial"]
    ],
    "Týr": [
      ["The Guardian Lie", "https://www.youtube.com/watch?v=wopcrBgWcGk", "Týr and 5 more"],
      ["Cycle of Misery", "https://www.youtube.com/watch?v=gsMQA5Xc1Gw", "Týr and 5 more"],
      ["Slaughter Chords", "https://www.youtube.com/watch?v=Laqltz_OXr0", "Týr and 5 more"],
      ["Dragons Never Die", "https://www.youtube.com/watch?v=mueo9kIlWS4", "Metal Blade Records and Týr"],
      ["Axes", "https://www.youtube.com/watch?v=IuirrWbZDM8", "Metal Blade Records and Týr"]
    ],
    "Arkona": [
      ["Kob", "https://www.youtube.com/watch?v=If6o5Z1Aj8U", "Napalm Records"],
      ["Serbia", "https://www.youtube.com/watch?v=pU6RZx7JKiE", "Napalm Records"],
      ["V pogonie za beloj ten'yu", "https://www.youtube.com/watch?v=bW0-UxyXpUo", "Napalm Records"],
      ["Ugasaya", "https://www.youtube.com/watch?v=vSoEjPBCHKw", "Napalm Records"],
      ["Prometeus", "https://www.youtube.com/watch?v=mWFLCU0irEE", "Debemur Morti Productions"]
    ],
    "Moonsorrow": [
      ["Suden Tunti", "https://www.youtube.com/watch?v=btI0AiJAC70", "Century Media Records"]
    ],
    "Primordial": [
      ["How It Ends", "https://www.youtube.com/watch?v=Qb-uKgHHMHk", "Metal Blade Records"],
      ["To Hell or the Hangman", "https://www.youtube.com/watch?v=b7-FYDMtqo8", "Metal Blade Records"],
      ["Wield Lightning to Split the Sun", "https://www.youtube.com/watch?v=brptIF2sq1c", "Metal Blade Records"],
      ["Stolen Years", "https://www.youtube.com/watch?v=7qzzOYMng0k", "Metal Blade Records"],
      ["Babel's Tower", "https://www.youtube.com/watch?v=FpuwbyM5BKc", "Metal Blade Records"]
    ],
    "Tuatha de Danann": [
      ["Turn", "https://www.youtube.com/watch?v=lh1Uv0SLETY", "Tuatha de Danann"],
      ["The Nameless", "https://www.youtube.com/watch?v=dV5kerClU0o", "Tuatha de Danann"],
      ["The Dance Of Little Ones", "https://www.youtube.com/watch?v=S7K89A4G-Eg", "Tuatha de Danann"],
      ["Thinking Allowed feat. May Undead and Guilherme de Siervi", "https://www.youtube.com/watch?v=HBimTPenYq8", "Tuatha de Danann"],
      ["KING", "https://www.youtube.com/watch?v=HAEjt0w_cgE", "Tuatha de Danann"]
    ],
    /* Metal sinfônico — videoclipes oficiais */
    "Nightwish": [
      ["Perfume Of The Timeless", "https://www.youtube.com/watch?v=oHCaZmIzr0o", "Nightwish"],
      ["Storytime", "https://www.youtube.com/watch?v=09MTDBb8qro", "Nightwish"],
      ["The Day Of...", "https://www.youtube.com/watch?v=SLTindqhIpQ", "Nightwish"],
      ["Sleeping Sun", "https://www.youtube.com/watch?v=_yMCSDbwaCo", "Nightwish"],
      ["Amaranth", "https://www.youtube.com/watch?v=B-ALlPLAEbs", "Nightwish"]
    ],
    "Epica": [
      ["Cross The Divide", "https://www.youtube.com/watch?v=fXeGXZqckF8", "EPICA and Nuclear Blast Records"],
      ["Fight To Survive", "https://www.youtube.com/watch?v=hccXTr_AJSc", "EPICA and Nuclear Blast Records"],
      ["Abyss of Time", "https://www.youtube.com/watch?v=sTbk3SfUq9Q", "EPICA"],
      ["The Ghost In Me (Danse Macabre)", "https://www.youtube.com/watch?v=BWoTDpU5G9k", "EPICA"],
      ["The Skeleton Key", "https://www.youtube.com/watch?v=kWZmpZTDtkU", "EPICA"]
    ],
    "Within Temptation": [
      ["Through Fire & Ashes (feat. S10)", "https://www.youtube.com/watch?v=ALq6X-OucWI", "Within Temptation and S10"],
      ["The Purge", "https://www.youtube.com/watch?v=yoBIQkL4r0s", "Within Temptation"],
      ["Fire And Ice", "https://www.youtube.com/watch?v=ve2pS-jxXz0", "Within Temptation"],
      ["Shot In The Dark", "https://www.youtube.com/watch?v=mLz61g0JLxQ", "Within Temptation"],
      ["Don’t Pray For Me", "https://www.youtube.com/watch?v=J60IPPvLhWA", "Within Temptation"]
    ],
    "Kamelot": [
      ["Ghost Opera", "https://www.youtube.com/watch?v=J-TUufvK0gU", "KAMELOT"],
      ["Rule The World", "https://www.youtube.com/watch?v=qJeqUW-T5hE", "KAMELOT"],
      ["Love You To Death", "https://www.youtube.com/watch?v=y9BwQGYDLXg", "KAMELOT"],
      ["The Human Stain", "https://www.youtube.com/watch?v=4n3LobCY5HE", "KAMELOT"],
      ["Sacrimony (Angel of Afterlife)", "https://www.youtube.com/watch?v=LvWT-7l6vJU", "KAMELOT"]
    ],
    "Therion": [
      ["To Mega Therion", "https://www.youtube.com/watch?v=2ZQ0BsNi24A", "Therion"],
      ["Summer Night City", "https://www.youtube.com/watch?v=yAQwSGGKNhg", "Therion"],
      ["The Beauty In Black", "https://www.youtube.com/watch?v=48PjMywmTq0", "Therion"],
      ["Initials BB", "https://www.youtube.com/watch?v=scdffAiRllY", "Therion"],
      ["Son of The Staves of Time", "https://www.youtube.com/watch?v=YY-EOYJQMMY", "Nuclear Blast Records"]
    ],
    "Xandria": [
      ["Eclipse", "https://www.youtube.com/watch?v=p-a_6KZPV1w", "Napalm Records and Xandria_Official"],
      ["Northstar", "https://www.youtube.com/watch?v=1rL7_c_yn90", "Napalm Records and Xandria_Official"],
      ["Colours", "https://www.youtube.com/watch?v=nZ0zHvYSEsQ", "Napalm Records and Xandria_Official"],
      ["The Shannon's Home", "https://www.youtube.com/watch?v=MytSLqCkfcI", "Napalm Records and Xandria_Official"],
      ["You Will Never Be Our God ft. Ralf Scheepers", "https://www.youtube.com/watch?v=tyNK37-a0ec", "Napalm Records"]
    ],
    "Delain": [
      ["The Reaping", "https://www.youtube.com/watch?v=wC2d18Fxe4o", "Napalm Records and Delain Official"],
      ["Burning Bridges", "https://www.youtube.com/watch?v=OpJ1ma3I0Ag", "Napalm Records and Delain Official"],
      ["Beneath", "https://www.youtube.com/watch?v=5P5rgMFXvbM", "Napalm Records and Delain Official"],
      ["The Quest And The Curse", "https://www.youtube.com/watch?v=QKmVMaF60zA", "Napalm Records and Delain Official"],
      ["Masters Of Destiny", "https://www.youtube.com/watch?v=nT14mlv92t4", "Napalm Records and Delain Official"]
    ],
    /* Metal gótico — videoclipes oficiais */
    "Type O Negative": [
      ["September Sun", "https://www.youtube.com/watch?v=g_Qqhabjync", "Nuclear Blast Records"],
      ["The Profit Of Doom", "https://www.youtube.com/watch?v=BwzhOrAnJ-E", "Nuclear Blast Records"],
      ["Halloween In Heaven", "https://www.youtube.com/watch?v=xU7kDt3rVuo", "Nuclear Blast Records"],
      ["Love You To Death", "https://www.youtube.com/watch?v=xD5No_JRrZw", "Roadrunner Records"],
      ["Christian Woman", "https://www.youtube.com/watch?v=3sMALbhJU6M", "Roadrunner Records"]
    ],
    "Lacuna Coil": [
      ["I WISH YOU WERE D3AD", "https://www.youtube.com/watch?v=H86cL4NBZRg", "lacunacoil"],
      ["In The Mean Time (feat. Ash Costello)", "https://www.youtube.com/watch?v=63z4mNFXJGY", "lacunacoil"],
      ["Gravity", "https://www.youtube.com/watch?v=O1npCRnErxw", "lacunacoil"],
      ["Swamped XX", "https://www.youtube.com/watch?v=kqghHMHVUtE", "lacunacoil"],
      ["Blood, Tears, Dust", "https://www.youtube.com/watch?v=s9sVUqOhcPU", "lacunacoil"]
    ],
    "Moonspell": [
      ["NIGHT ETERNAL", "https://www.youtube.com/watch?v=tMhdmQAaIys", "Moonspell"],
      ["Far From God", "https://www.youtube.com/watch?v=hLPVuLzlJPs", "Napalm Records and Moonspell"],
      ["Cross Your Heart", "https://www.youtube.com/watch?v=YxNpXNKU0aE", "Napalm Records and Moonspell"],
      ["Extinct", "https://www.youtube.com/watch?v=KXWMYmNcUqI", "Napalm Records"],
      ["Everything Invaded", "https://www.youtube.com/watch?v=SP3M-Et52N0", "Century Media Records"]
    ],
    "Tiamat": [
      ["Brighter Than The Sun", "https://www.youtube.com/watch?v=aqyjQ6-avK8", "Century Media Records"],
      ["Whatever That Hurts", "https://www.youtube.com/watch?v=iB9YYC-8jwY", "Century Media Records"],
      ["The Sleeping Beauty", "https://www.youtube.com/watch?v=KPS4HEc8KLQ", "Century Media Records"],
      ["Vote For Love", "https://www.youtube.com/watch?v=MAvVTRsMAOg", "Century Media Records"],
      ["Cain", "https://www.youtube.com/watch?v=YjIg5lrbEwU", "Century Media Records"]
    ],
    "The Gathering": [
      ["all you are", "https://www.youtube.com/watch?v=Qw6gUhmt87w", "TheGatheringband"],
      ["No bird call", "https://www.youtube.com/watch?v=alUdIFc8fb0", "TheGatheringband"],
      ["Liberty Bell", "https://www.youtube.com/watch?v=AB-5AFagZNc", "Century Media Records"],
      ["Leaves", "https://www.youtube.com/watch?v=t5PySbFS6Tg", "Century Media Records"],
      ["In Motion", "https://www.youtube.com/watch?v=ZCSaR1nGYog", "Century Media Records"]
    ],
    "Tristania": [
      ["Year of the Rat", "https://www.youtube.com/watch?v=-S_QhVHGKZQ", "Napalm Records"]
    ],
    "HIM": [
      ["Right Here In My Arms", "https://www.youtube.com/watch?v=-SQGJ0rfIEk", "HIM"],
      ["Join Me In Death", "https://www.youtube.com/watch?v=1V4AscLidWg", "HIM"],
      ["Killing Loneliness", "https://www.youtube.com/watch?v=CQ9JdDAbKH0", "HIM"],
      ["Buried Alive By Love", "https://www.youtube.com/watch?v=QO2DUDKmaEk", "HIM"]
    ],
    /* Nu metal — videoclipes oficiais */
    "Korn": [
      ["Worst Is On Its Way", "https://www.youtube.com/watch?v=wjttaL8y_DA", "KoRn"],
      ["Freak On A Leash", "https://www.youtube.com/watch?v=jRGrNDV2mKc", "KoRn"],
      ["Everything I've Known", "https://www.youtube.com/watch?v=Y70T6m6_c7o", "KoRn"],
      ["Falling Away From Me", "https://www.youtube.com/watch?v=2s3iGpDqQpQ", "KoRn"],
      ["Blind", "https://www.youtube.com/watch?v=SGK00Q7xx-s", "KoRn"]
    ],
    "Deftones": [
      ["Hexagram", "https://www.youtube.com/watch?v=yP4dFHSd-iw", "Deftones"],
      ["Change (In The House Of Flies)", "https://www.youtube.com/watch?v=WPpDyIJdasg", "Deftones"],
      ["Sextape", "https://www.youtube.com/watch?v=f0pdwd0miqs", "Deftones"],
      ["Minerva", "https://www.youtube.com/watch?v=mLa0-sQg1YM", "Deftones"],
      ["Back To School (Mini Maggit)", "https://www.youtube.com/watch?v=1gxZIL4zpIQ", "Deftones"]
    ],
    "Slipknot": [
      ["Surfacing", "https://www.youtube.com/watch?v=DMj8yYRYq_c", "Slipknot"],
      ["The Nameless", "https://www.youtube.com/watch?v=HES_J1YKFQs", "Slipknot"],
      ["Duality", "https://www.youtube.com/watch?v=6fVE8kSM43I", "Slipknot"],
      ["Spit It Out", "https://www.youtube.com/watch?v=ZPUZwriSX4M", "Slipknot"],
      ["Psychosocial", "https://www.youtube.com/watch?v=5abamRO41fE", "Slipknot"]
    ],
    "Limp Bizkit": [
      ["Break Stuff", "https://www.youtube.com/watch?v=ZpUYjpKg9KY", "limpbizkit"],
      ["Nookie", "https://www.youtube.com/watch?v=JTMVOzPPtiw", "limpbizkit"],
      ["Boiler", "https://www.youtube.com/watch?v=qex0OjXolzc", "limpbizkit"],
      ["Counterfeit", "https://www.youtube.com/watch?v=xDdGrlylcEU", "limpbizkit"],
      ["Eat You Alive", "https://www.youtube.com/watch?v=Cb24kLd459Y", "limpbizkit"]
    ],
    "Linkin Park": [
      ["In The End", "https://www.youtube.com/watch?v=eVTXPUF4Oz4", "Linkin Park"],
      ["BURN IT DOWN", "https://www.youtube.com/watch?v=dxytyRy-O1k", "Linkin Park"],
      ["Waiting For The End", "https://www.youtube.com/watch?v=5qF_qbaWt3Q", "Linkin Park"],
      ["Numb", "https://www.youtube.com/watch?v=kXYiU_JCYtU", "Linkin Park"],
      ["Faint", "https://www.youtube.com/watch?v=LYU-8IFcDPw", "Linkin Park"]
    ],
    "System of a Down": [
      ["Toxicity", "https://www.youtube.com/watch?v=iywaBOMvYLI", "System Of A Down"],
      ["Chop Suey!", "https://www.youtube.com/watch?v=CSvFpBOe8eY", "System Of A Down"],
      ["Sugar", "https://www.youtube.com/watch?v=5vBGOrI6yBk", "System Of A Down"],
      ["Aerials", "https://www.youtube.com/watch?v=L-iepu3EtyE", "System Of A Down"],
      ["B.Y.O.B.", "https://www.youtube.com/watch?v=zUzd9KyIDrM", "System Of A Down"]
    ],
    "Disturbed": [
      ["Voices", "https://www.youtube.com/watch?v=AwLxg-yvEmc", "Disturbed"],
      ["The Animal", "https://www.youtube.com/watch?v=dwxUgefMStM", "Disturbed"],
      ["Down With The Sickness", "https://www.youtube.com/watch?v=09LTT0xwdfw", "Disturbed"],
      ["Land Of Confusion", "https://www.youtube.com/watch?v=YV4oYkIeGJc", "Disturbed"],
      ["Prayer", "https://www.youtube.com/watch?v=DWSlOCEzRGo", "Disturbed"]
    ],
    "Mudvayne": [
      ["Dig", "https://www.youtube.com/watch?v=YIqbdnaPcT8", "Mudvayne"],
      ["Happy?", "https://www.youtube.com/watch?v=anbrb2u9GYI", "Mudvayne"],
      ["Not Falling", "https://www.youtube.com/watch?v=uhqRMzoyV4g", "Mudvayne"],
      ["Forget to Remember", "https://www.youtube.com/watch?v=3ea_7J1hffs", "Mudvayne"]
    ],
    /* Metalcore — videoclipes oficiais */
    "Killswitch Engage": [
      ["Hate By Design", "https://www.youtube.com/watch?v=nG7n93dShNQ", "Killswitch Engage"],
      ["My Last Serenade", "https://www.youtube.com/watch?v=4w3fqr-K9Fk", "Killswitch Engage"],
      ["The Arms Of Sorrow", "https://www.youtube.com/watch?v=hkJAaHyrWdQ", "Killswitch Engage"],
      ["Rose of Sharyn", "https://www.youtube.com/watch?v=FiGNxER_FLU", "Killswitch Engage"],
      ["Strength Of The Mind", "https://www.youtube.com/watch?v=iAipqW5YDH4", "Killswitch Engage"]
    ],
    "As I Lay Dying": [
      ["My Own Grave", "https://www.youtube.com/watch?v=Q0wbyQRRQJA", "As I Lay Dying"],
      ["A Greater Foundation", "https://www.youtube.com/watch?v=CHXmHssCHY8", "As I Lay Dying"],
      ["Redefined", "https://www.youtube.com/watch?v=UnQUDQpnG3M", "As I Lay Dying"],
      ["Through Struggle", "https://www.youtube.com/watch?v=8RXgpfZE17w", "As I Lay Dying"],
      ["Polarized", "https://www.youtube.com/watch?v=aE_bJgctpu8", "As I Lay Dying"]
    ],
    "Trivium": [
      ["The Terror", "https://www.youtube.com/watch?v=qbVF3QTzWqc", "Trivium"],
      ["Crown In The Grave", "https://www.youtube.com/watch?v=q08vc253eKw", "Trivium"],
      ["Watch The World Burn", "https://www.youtube.com/watch?v=HB_Ertr-PuQ", "Trivium"],
      ["Strife", "https://www.youtube.com/watch?v=IIvSXocE6YY", "Trivium"],
      ["Dead Inside Of Me", "https://www.youtube.com/watch?v=I5qZI_v8eGs", "Trivium"]
    ],
    "Bullet for My Valentine": [
      ["Tears Don't Fall", "https://www.youtube.com/watch?v=9sTQ0QdkN3Q", "Bullet For My Valentine"],
      ["All These Things I Hate (Revolve Around Me)", "https://www.youtube.com/watch?v=4q3KTBBsbpE", "Bullet For My Valentine"],
      ["Waking The Demon", "https://www.youtube.com/watch?v=q2I0ulTZWXA", "Bullet For My Valentine"],
      ["Hearts Burst Into Fire", "https://www.youtube.com/watch?v=0n3cUPTKnl0", "Bullet For My Valentine"],
      ["Scream Aim Fire", "https://www.youtube.com/watch?v=gqI-6xag8Mg", "Bullet For My Valentine"]
    ],
    "Parkway Drive": [
      ["Sleepwalker", "https://www.youtube.com/watch?v=AVDcwAE1dl0", "Parkway Drive"],
      ["Vice Grip", "https://www.youtube.com/watch?v=5ItHNdrPEh0", "Epitaph Records and Parkway Drive"],
      ["Wild Eyes", "https://www.youtube.com/watch?v=YuG4-lewUTs", "Epitaph Records and Parkway Drive"],
      ["Bottom Feeder", "https://www.youtube.com/watch?v=QmtRMoMWUKE", "Epitaph Records and Parkway Drive"],
      ["The Greatest Fear", "https://www.youtube.com/watch?v=CxvMf9PnImQ", "Parkway Drive and Epitaph Records"]
    ],
    "August Burns Red": [
      ["Behemoth", "https://www.youtube.com/watch?v=1P4TAZFpROc", "augustburnsred and Fearless Records"],
      ["Sonic Salvation ft. Jamie Hails", "https://www.youtube.com/watch?v=GqPdg5i_imo", "augustburnsred and 2 more"],
      ["Beauty In Tragedy", "https://www.youtube.com/watch?v=u-noYJ459dE", "augustburnsred"],
      ["Standing In The Storm", "https://www.youtube.com/watch?v=tns_LUxPRo0", "Fearless Records"],
      ["Identity", "https://www.youtube.com/watch?v=ngNJGkcpdgk", "Fearless Records"]
    ],
    "Architects": [
      ["Day In Day Out", "https://www.youtube.com/watch?v=8H2JaF4KGGo", "Century Media Records"],
      ["Early Grave", "https://www.youtube.com/watch?v=LgZWEAhj3Uo", "Century Media Records"],
      ["Buried At Sea", "https://www.youtube.com/watch?v=bFl8-ecBvcQ", "Century Media Records"],
      ["Machine", "https://www.youtube.com/watch?v=z5e-Fud8Nxs", "Architects and Epitaph Records"],
      ["Broken Mirror", "https://www.youtube.com/watch?v=tYAR-Jcj1uQ", "Architects and Epitaph Records"]
    ],
    "Bring Me the Horizon": [
      ["Dehumanized", "https://www.youtube.com/watch?v=ilqeDbu4E8Y", "Bring Me The Horizon"],
      ["LosT", "https://www.youtube.com/watch?v=xv-70a6yXfM", "Bring Me The Horizon"],
      ["Shadow Moses", "https://www.youtube.com/watch?v=-k9qDxyxS3s", "Bring Me The Horizon"],
      ["Follow You", "https://www.youtube.com/watch?v=-tVWt2RDsoM", "Bring Me The Horizon"],
      ["Kool-Aid", "https://www.youtube.com/watch?v=Jq4NhAnnD0Q", "Bring Me The Horizon"]
    ],
    /* Expansão Death Metal — videoclipes oficiais (canal da banda ou da gravadora) */
    "Abnormality": [["Monarch Omega", "https://www.youtube.com/watch?v=lBf1kM0wBfg", "AbnormalityOfficial"], ["Cymatic Hallucinations", "https://www.youtube.com/watch?v=20ld1q3TiVs", "Metal Blade Records"], ["Mechanisms of Omniscience", "https://www.youtube.com/watch?v=ZEtRaoDKQhk", "Metal Blade Records"], ["Curb Stomp", "https://www.youtube.com/watch?v=YV0kV5ULjl4", "Metal Blade Records"], ["Fabrication of the Enemy", "https://www.youtube.com/watch?v=WAjiigDftE8", "AbnormalityOfficial"]],
    "Abramelin": [["Full Gore Whore", "https://www.youtube.com/watch?v=_Du2wrWF7mY", "Hammerheart Records"]],
    "Abysmal Dawn": [["Cradle of Affliction", "https://www.youtube.com/watch?v=cK2Ssw1xqis", "Season of Mist"], ["Inanimate", "https://www.youtube.com/watch?v=U1KGuUKh5Zg", "RelapseRecords"], ["Perfecting Slavery", "https://www.youtube.com/watch?v=oxE6yLZRv4s", "RelapseRecords"], ["Programmed to Consume", "https://www.youtube.com/watch?v=Bv3DSr0bees", "RelapseRecords"], ["In Service Of Time", "https://www.youtube.com/watch?v=96iTl9W3kqs", "RelapseRecords"]],
    "Acheron": [["I am Heathen", "https://www.youtube.com/watch?v=RAe_cPZaV8E", "VINCENT CROWLEY"], ["Let Us Depart", "https://www.youtube.com/watch?v=fCo4pQ01jNg", "VINCENT CROWLEY"], ["Thou Art Lord", "https://www.youtube.com/watch?v=Jvu7QIsMmOQ", "VINCENT CROWLEY"], ["Shemhamforash", "https://www.youtube.com/watch?v=2YcIT-oe2pE", "VINCENT CROWLEY"], ["Ave Satanas", "https://www.youtube.com/watch?v=v0OjJEtXiC8", "VINCENT CROWLEY"]],
    "Acid Death": [["Hall Of Mirrors", "https://www.youtube.com/watch?v=1_aWvljd7P8", "Acid Death"], ["Eidolon", "https://www.youtube.com/watch?v=zQ0zahjJQKU", "Acid Death"], ["Singularity", "https://www.youtube.com/watch?v=DcfpW7wEpik", "Acid Death"]],
    "Advent of Bedlam": [["The Panama Experience, as December's Cold Winter (Now Advent Of Bedlam - English Subtiles)", "https://www.youtube.com/watch?v=4uJSZC6h8Qs", "Advent Of Bedlam"], ["The Stench Of Your Faith", "https://www.youtube.com/watch?v=_G0L_QyREkk", "Advent Of Bedlam"], ["Nimrod's Rebellion", "https://www.youtube.com/watch?v=WvQPAtafZQU", "Advent Of Bedlam"], ["Creatures of Yore", "https://www.youtube.com/watch?v=g53_f7VOYvM", "Advent Of Bedlam"], ["Olympus Mons", "https://www.youtube.com/watch?v=bW7jVAbSM6I", "Advent Of Bedlam"]],
    "Aeon": [["God Ends Here", "https://www.youtube.com/watch?v=hRmPiYHrCs8", "Metal Blade Records"], ["Forgiveness Denied", "https://www.youtube.com/watch?v=_2JrLQl_9GI", "Metal Blade Records"], ["Falling Stars", "https://www.youtube.com/watch?v=Q_KZ48DQJqA", "Aeon music and Eternal Records"], ["Aeons Black", "https://www.youtube.com/watch?v=IZf_cLvZyys", "Metal Blade Records"], ["[MV] AEON", "https://www.youtube.com/watch?v=QxxP3VtdU0M", "AEON"]],
    "Aeternus": [["Existentialist Hunter", "https://www.youtube.com/watch?v=F-KfWf76vlI", "Agonia Records"]],
    "Akercocke": [["Axiom", "https://www.youtube.com/watch?v=VzdFTth68pM", "Earache Records"], ["Leviathan", "https://www.youtube.com/watch?v=rbN0yq6FA2A", "Earache Records"], ["Insentience", "https://www.youtube.com/watch?v=4lSopguFClQ", "PeacevilleRecords"]],
    "Analepsy": [["Locus of Dawning", "https://www.youtube.com/watch?v=7JZO15xXFqQ", "ANALEPSY Official"], ["Edge of Chaos", "https://www.youtube.com/watch?v=Lir2PaRRWIc", "ANALEPSY Official"], ["Recursive Singularity", "https://www.youtube.com/watch?v=IiyG2jGoYwQ", "ANALEPSY Official"], ["Fractured Continuum", "https://www.youtube.com/watch?v=81utyrkbfgU", "ANALEPSY Official"], ["Cryogenic Rebirth", "https://www.youtube.com/watch?v=WMZYMnShGik", "ANALEPSY Official"]],
    "Antropofagus": [["Hymns of Acrimony", "https://www.youtube.com/watch?v=80Rx5mg0zt4", "Agonia Records"], ["Origin", "https://www.youtube.com/watch?v=1biz_OPRlQM", "Agonia Records"]],
    "Archspire": [["Drone Corpse Aviator", "https://www.youtube.com/watch?v=MlnGYcMpxgU", "Season of Mist"], ["Bleed the Future", "https://www.youtube.com/watch?v=_VOUyfPjxOk", "Season of Mist"], ["Golden Mouth of Ruin", "https://www.youtube.com/watch?v=LY8RFaMs0Ac", "Season of Mist"], ["Involuntary Doppelgänger", "https://www.youtube.com/watch?v=1lsnTQyGI78", "Season of Mist"]],
    "Augury": [["Illusive Golden Age", "https://www.youtube.com/watch?v=IuD8xo6LdnU", "The Artisan Era"], ["The Living Vault", "https://www.youtube.com/watch?v=-fluBrwZCC8", "The Artisan Era"], ["Carrion Tide", "https://www.youtube.com/watch?v=fr3g_vSGfLc", "The Artisan Era"]],
    "Azarath": [["Herald of the Unseen", "https://www.youtube.com/watch?v=V-ONYWXIDAU", "Agonia Records"], ["Beyond the Gates of Burning Ghats", "https://www.youtube.com/watch?v=VdIHCe1A0Qs", "Agonia Records"], ["Sancta Dei Meretrix", "https://www.youtube.com/watch?v=07UhhIWQapk", "Agonia Records"], ["At The Gates Of Understanding", "https://www.youtube.com/watch?v=PkOqzLUXPAU", "Agonia Records"]],
    "Baest": [["Genesis", "https://www.youtube.com/watch?v=qMbrq9iQ0Nk", "Century Media Records and BAEST"], ["Ecclesia", "https://www.youtube.com/watch?v=QV6xaDrs8MI", "Century Media Records and BAEST"], ["Crosswhore", "https://www.youtube.com/watch?v=9qquMbcxc4o", "Century Media Records and BAEST"], ["Bones", "https://www.youtube.com/watch?v=TR7h0DEu7T4", "BAEST"], ["Vortex", "https://www.youtube.com/watch?v=YFXLO0R3exs", "Century Media Records and BAEST"]],
    "Beheaded": [["Għadam", "https://www.youtube.com/watch?v=I7a3eC_PIC0", "Agonia Records"], ["Il-Kittieb", "https://www.youtube.com/watch?v=t2B43MYXo6U", "Agonia Records"], ["Beast Incarnate", "https://www.youtube.com/watch?v=qADbY53U3Cg", "Beheaded Official"], ["The Horror Breathes (NEW SONG 2016)", "https://www.youtube.com/watch?v=XZd0okJk1Lk", "Beheaded Official"], ["The Charlatan's Enunciation", "https://www.youtube.com/watch?v=Tv2Zw83q7K4", "Agonia Records"]],
    "Beyond Creation": [["Earthborn Evolution", "https://www.youtube.com/watch?v=ovzRpdxRj0Q", "Season of Mist"], ["Reverence", "https://www.youtube.com/watch?v=64f4SKak_IY", "Season of Mist and BeyondCreationMetal"], ["The Afterlife", "https://www.youtube.com/watch?v=FlCKGESPTNI", "Season of Mist"], ["Theatrical Delirium", "https://www.youtube.com/watch?v=aBNb3HR-ihA", "Season of Mist"], ["Coexistence", "https://www.youtube.com/watch?v=yW3g1kblCk4", "Season of Mist"]],
    "Blindfolded and Led to the Woods": [["The Inevitable Fate of the Universe", "https://www.youtube.com/watch?v=oFdLU3A0pvU", "Blindfolded and Led to the Woods"], ["METHLEHEM", "https://www.youtube.com/watch?v=pMQDKiPyFHs", "Prosthetic Records"], ["Compulsion", "https://www.youtube.com/watch?v=eukYFFiYA-k", "Blindfolded and Led to the Woods"], ["Atop the Wings of a Magpie (feat. Karl Sanders)", "https://www.youtube.com/watch?v=yy-zVWb7Sno", "Blindfolded and Led to the Woods"], ["CAUSTIC BURNS", "https://www.youtube.com/watch?v=YvdQPk9E5ts", "Prosthetic Records"]],
    "Blood Incantation": [["Meticulous Soul Devourment", "https://www.youtube.com/watch?v=K0zpfyfuWHI", "Blood Incantation and Century Media Records"], ["Obliquity of the Ecliptic", "https://www.youtube.com/watch?v=O9WYceFbHw4", "Blood Incantation"], ["Inner Paths (to Outer Space)", "https://www.youtube.com/watch?v=FcYzciq9GVs", "Century Media Records"], ["Luminescent Bridge", "https://www.youtube.com/watch?v=7VwJvS0ugcw", "Blood Incantation"], ["Dawn", "https://www.youtube.com/watch?v=rw6KdHs9lL4", "Blood Incantation and Century Media Records"]],
    "Blood Red Throne": [["Transparent Existence", "https://www.youtube.com/watch?v=ok75VeAzyMY", "Nuclear Blast Records"], ["Itika", "https://www.youtube.com/watch?v=Gt4u18UWD_M", "Nuclear Blast Records"], ["Gore Encore", "https://www.youtube.com/watch?v=bU1Cx760Dpk", "Candlelight"], ["6:7", "https://www.youtube.com/watch?v=evs6jiXCdkM", "Nuclear Blast Records"]],
    "Brodequin": [["Of Pillars and Trees", "https://www.youtube.com/watch?v=yh7awqeuZJQ", "Season of Mist"]],
    "Broken Flesh": [["Consumed By Death", "https://www.youtube.com/watch?v=lQvKcPGke7U", "Luxor Records"], ["Burnt Offering", "https://www.youtube.com/watch?v=IDJzN8tEL4s", "Broken Flesh"], ["Scorned", "https://www.youtube.com/watch?v=VTsjG2tAYOk", "Luxor Records"], ["Stripped, Stabbed, & Crucified", "https://www.youtube.com/watch?v=vSn7ysipO6w", "Broken Flesh"], ["Acrid Stench", "https://www.youtube.com/watch?v=NcxKQDlU4eQ", "Broken Flesh"]],
    "Broken Hope": [["Outback Incest Clan", "https://www.youtube.com/watch?v=3kCqQPs1t1k", "Century Media Records"], ["The Flesh Mechanic", "https://www.youtube.com/watch?v=VrP1nS9gOMU", "Century Media Records"], ["The Carrion Eaters", "https://www.youtube.com/watch?v=qRZRRxLxCMM", "Century Media Records"], ["Mutilated and Assimilated", "https://www.youtube.com/watch?v=eJuwGdZVB3E", "Century Media Records"]],
    "Brutally Deceased": [["Where No Gods Dare", "https://www.youtube.com/watch?v=VSODn-44Aq4", "Brutally Deceased Official"], ["Bloodstreams", "https://www.youtube.com/watch?v=rqSg2i03NFo", "Brutally Deceased Official"], ["The Art of Dying", "https://www.youtube.com/watch?v=VO-Gjp2DdX0", "Brutally Deceased Official"], ["Asceticism (A Seance of Death Eternal)", "https://www.youtube.com/watch?v=q4p68k9Q7rI", "Brutally Deceased Official"], ["At One with the Dead", "https://www.youtube.com/watch?v=zC2ufmUe7Jw", "Brutally Deceased Official"]],
    "Carbonized": [["Lacerated And Carbonized - Psychoactive Heritage", "https://www.youtube.com/watch?v=N68uLLS-UuI", "Carbonized"]],
    "Cerebral Bore": [["Maniacal Miscreation", "https://www.youtube.com/watch?v=tG46oJBGhNg", "Earache Records"]],
    "Coprofago": [["The Domain of Logic", "https://www.youtube.com/watch?v=j9X_gAHz8iA", "Coprofago"], ["Time zero", "https://www.youtube.com/watch?v=uCWd9UAbM9U", "Coprofago"], ["La idea de borde", "https://www.youtube.com/watch?v=vYuATCid4Rk", "Coprofago"]],
    "Corpse Garden": [["Suspended Over The Abyss", "https://www.youtube.com/watch?v=iDTaNdomzAU", "Corpse Garden"], ["Selenomantic Ecstasies", "https://www.youtube.com/watch?v=COQI9IPs0VA", "Corpse Garden"], ["IAO 269", "https://www.youtube.com/watch?v=SnOQNOiZGD0", "Corpse Garden"]],
    "Crypta": [["A Portrait of Decay", "https://www.youtube.com/watch?v=FohGGZLyynU", "Napalm Records and Crypta"], ["The Other Side Of Anger", "https://www.youtube.com/watch?v=WESOssx4e-k", "Napalm Records"], ["From The Ashes", "https://www.youtube.com/watch?v=rvYn45PfdcY", "Napalm Records"], ["I Resign", "https://www.youtube.com/watch?v=t5pobBaJlv8", "Napalm Records"], ["Trial Of Traitors", "https://www.youtube.com/watch?v=MUYKDdwDidY", "Napalm Records"]],
    "Debauchery": [["Let There Be Blood", "https://www.youtube.com/watch?v=7W8EU9HykoI", "Massacre Records"], ["Bloodcrushing Heavy Metal", "https://www.youtube.com/watch?v=KuRbyuhB4ys", "Massacre Records"], ["Going To Hell", "https://www.youtube.com/watch?v=nZK6w99YvNw", "Massacre Records"], ["Ironclad Declaration Of War", "https://www.youtube.com/watch?v=9dqkmPI2JlM", "Massacre Records"], ["German Warmachine", "https://www.youtube.com/watch?v=TGB58Im2azM", "Massacre Records"]],
    "Deceased": [["It's Alive", "https://www.youtube.com/watch?v=fPzR3_rUB74", "RelapseRecords"], ["Elly's Dementia", "https://www.youtube.com/watch?v=6SAHF8hyXNw", "RelapseRecords"], ["The Void of No Return", "https://www.youtube.com/watch?v=_z38OUs8tpM", "Deceased"]],
    "Decrepit Birth": [["The Resonance", "https://www.youtube.com/watch?v=JZYpTzLEgHc", "Decrepit Birth"], ["Epigenetic Triplicty", "https://www.youtube.com/watch?v=nILVpu1R5kU", "Nuclear Blast Records"], ["Hieroglyphic", "https://www.youtube.com/watch?v=z_B1BNm94e4", "Nuclear Blast Records"], ["Of Genocide", "https://www.youtube.com/watch?v=gGg02HmHTqA", "Decrepit Birth"], ["Symbiosis", "https://www.youtube.com/watch?v=kuwn_HwEUDk", "Decrepit Birth"]],
    "Deeds of Flesh": [["Nucleus", "https://www.youtube.com/watch?v=JBbe62tkLLo", "Unique Leader Records"], ["Virvum", "https://www.youtube.com/watch?v=odk-iHoshts", "Unique Leader Records"], ["Alyen Scourge", "https://www.youtube.com/watch?v=EC8-3PImbeA", "Unique Leader Records"], ["Amidst the Ruins", "https://www.youtube.com/watch?v=hVSnjC-LPM0", "Unique Leader Records"], ["Of What's to Come", "https://www.youtube.com/watch?v=iYj21LXVrUU", "Unique Leader Records"]],
    "Defeated Sanity": [["The Odour of Sanctity", "https://www.youtube.com/watch?v=ofVQwWZZeLI", "Season of Mist"], ["Accelerating The Rot", "https://www.youtube.com/watch?v=iRPETf9ix40", "Season of Mist"], ["Imposed Corporeal Inhabitation", "https://www.youtube.com/watch?v=I5iAhavRVbg", "Willowtip Records"], ["The Purging", "https://www.youtube.com/watch?v=nION0Hcm6Zw", "Defeated Sanity"], ["Verblendung (Passages Into Deformity) NEW", "https://www.youtube.com/watch?v=uerMNmU8ukE", "Defeated Sanity"]],
    "Deiphago": [["AngelRapeslay", "https://www.youtube.com/watch?v=7fFrroxPyYE", "DEIPHAGO"], ["Neuro-Satanic Circuit (Demo 2018)", "https://www.youtube.com/watch?v=Q4aiG_DjhW4", "DEIPHAGO"], ["Sex, Drinks & Metal", "https://www.youtube.com/watch?v=wDHZdZj6ebs", "DEIPHAGO"]],
    "Deivos": [["Dust of the Universe", "https://www.youtube.com/watch?v=lDYSG9SXogE", "Deivos"], ["Ochlocracy", "https://www.youtube.com/watch?v=knuOUaiMEB4", "Deivos"]],
    "Demigod": [["Tesumole", "https://www.youtube.com/watch?v=BPrimd4JgIs", "DEMIGOD"], ["new image", "https://www.youtube.com/watch?v=WkXCuhzTRpo", "DemiGod_official"]],
    "Demonical": [["My Kingdom Done", "https://www.youtube.com/watch?v=W_IN_CR5SGM", "Agonia Records"], ["To Become the Weapon", "https://www.youtube.com/watch?v=_8ULZNa4vOg", "Agonia Records"], ["We Conquer the Throne", "https://www.youtube.com/watch?v=30RGzZkeXaE", "Agonia Records"], ["Ravenous", "https://www.youtube.com/watch?v=71BWYE4oQNY", "DEMONICAL | official YouTube channel"], ["Baptized in Fire", "https://www.youtube.com/watch?v=geZPgyp2iM0", "DEMONICAL | official YouTube channel"]],
    "Deranged": [["Carnal Provision For The Rotten Masses", "https://www.youtube.com/watch?v=GQUcPpKBFvk", "Agonia Records"], ["The Frail Illusion Of Osteology", "https://www.youtube.com/watch?v=lBsbIpyH7rg", "Agonia Records"], ["Origins", "https://www.youtube.com/watch?v=LdI2Oi_9KPc", "Deranged (Deranged)"]],
    "Desecravity": [["Bloody Terpsichorean Art", "https://www.youtube.com/watch?v=Ebhc-fZZMXE", "DESECRAVITY Official"], ["Deviltry", "https://www.youtube.com/watch?v=UubndeGE8js", "DESECRAVITY Official"], ["False Oath", "https://www.youtube.com/watch?v=I4s0ZSmcaRA", "DESECRAVITY Official"], ["Impure Confrontation", "https://www.youtube.com/watch?v=G9oLvDiWElM", "DESECRAVITY Official"], ["Ominous Harbinger", "https://www.youtube.com/watch?v=wgpS_O2jpi0", "DESECRAVITY Official"]],
    "Deserted Fear": [["The Final Chapter", "https://www.youtube.com/watch?v=Pyw9GFs5LQ0", "Century Media Records"], ["Welcome To Reality", "https://www.youtube.com/watch?v=yJFEHZZz4vU", "Century Media Records"], ["At The End Of Our Reign", "https://www.youtube.com/watch?v=0vfMEmE31J0", "DESERTED FEAR"], ["Part Of The End", "https://www.youtube.com/watch?v=gPwVFceirGQ", "Century Media Records"], ["Follow The Light That Blinds", "https://www.youtube.com/watch?v=_RN3e5wOBK0", "Century Media Records"]],
    "Desultory": [["Winter", "https://www.youtube.com/watch?v=l_ut2t5cIBA", "Metal Blade Records"], ["Our Departure", "https://www.youtube.com/watch?v=-sjC5rlGGdc", "Pulverised Records"]],
    "Devangelic": [["Udug-Hul Incantation", "https://www.youtube.com/watch?v=qP471NUwwvE", "Willowtip Records and devangelicvideo"], ["Eyes Of Abzu", "https://www.youtube.com/watch?v=cdcPUgT_0gE", "Willowtip Records"], ["Sirius, Draconis, Capricornus", "https://www.youtube.com/watch?v=RFRCmk7SQDw", "Willowtip Records and devangelicvideo"]],
    "Devourment": [["Pious Impiety", "https://www.youtube.com/watch?v=jQ26iMGJbW4", "RelapseRecords"], ["Parasitic Eruption", "https://www.youtube.com/watch?v=iiOlkgBLfT4", "RelapseRecords"], ["Cognitive Sedation Butchery", "https://www.youtube.com/watch?v=VfewJfnPyo0", "RelapseRecords"], ["A Virulent Strain of Retaliation", "https://www.youtube.com/watch?v=LgPvf-QaAoY", "RelapseRecords"]],
    "Disentomb": [["The Decaying Light", "https://www.youtube.com/watch?v=RMgSx1SI7To", "Unique Leader Records"], ["No God Unconquered (ft. Jonny Davy from JOB FOR A COWBOY)", "https://www.youtube.com/watch?v=K5NhEpZ3FE4", "Unique Leader Records"], ["Indecipherable Sermons of Gloom", "https://www.youtube.com/watch?v=DuMS-_8wIrc", "Unique Leader Records"], ["Undying Dysphoria", "https://www.youtube.com/watch?v=XaP9Wmd-ZTQ", "Unique Leader Records"]],
    "Dyscarnate": [["Iron Strengthens Iron", "https://www.youtube.com/watch?v=3Lrjiqph1PE", "Unique Leader Records"], ["Backbreaker", "https://www.youtube.com/watch?v=iZ7VInHEH0k", "Dyscarnate"], ["Nothing Seems Right", "https://www.youtube.com/watch?v=HPq-jTPJYY8", "Unique Leader Records"], ["In the Face of Armageddon", "https://www.youtube.com/watch?v=oKZxEyJbst0", "Siege Music"], ["Traitors in the Palace", "https://www.youtube.com/watch?v=xgdJ3y2wmNY", "Unique Leader Records"]],
    "Endseeker": [["Spiritual Euphoria", "https://www.youtube.com/watch?v=zxbDKvkRkiI", "Metal Blade Records"], ["Endseeker x Lord Of The Lost - True Survivor", "https://www.youtube.com/watch?v=STZ7O13Suhk", "Metal Blade Records and 2 more"], ["ENDSEEKER   Possessed By The Flame", "https://www.youtube.com/watch?v=eQXkdGHtKRU", "EndseekeR"], ["Cure", "https://www.youtube.com/watch?v=yAYpG6y9HxQ", "Metal Blade Records"], ["The Harvest", "https://www.youtube.com/watch?v=6srRjoR09AQ", "Metal Blade Records"]],
    "Entrails": [["In Pieces", "https://www.youtube.com/watch?v=YeurxdwV25o", "Metal Blade Records"], ["Beyond the Flesh", "https://www.youtube.com/watch?v=xY4U4_zHJ0E", "Metal Blade Records"], ["The Pyre", "https://www.youtube.com/watch?v=VibsOSHLToQ", "Metal Blade Records"], ["Crawl in Your Guts", "https://www.youtube.com/watch?v=_DpyUFJLSrU", "Metal Blade Records"], ["Serial Murder (Death Squad)", "https://www.youtube.com/watch?v=c7ppvoeEKK8", "Metal Blade Records"]],
    "Ex Deo": [["Imperator", "https://www.youtube.com/watch?v=sSVkjiUxW0M", "Napalm Records"], ["The Roman", "https://www.youtube.com/watch?v=Wd31BmdJSoI", "Napalm Records"], ["The Final War (Battle Of Actium)", "https://www.youtube.com/watch?v=qcfaltp8CL0", "Nuclear Blast Records"], ["Vitellius", "https://www.youtube.com/watch?v=Www3VXe0wak", "Reigning Phoenix Music"], ["Romulus", "https://www.youtube.com/watch?v=l38JxFUCh0I", "Nuclear Blast Records"]],
    "Exhumed": [["The Iron Graveyard", "https://www.youtube.com/watch?v=5_o5cUIAxr8", "RelapseRecords"], ["Unsafe at Any Speed", "https://www.youtube.com/watch?v=g3983bGgnKU", "RelapseRecords"], ["The Matter of Splatter", "https://www.youtube.com/watch?v=DBF1VJw9g1g", "RelapseRecords"], ["Shovelhead", "https://www.youtube.com/watch?v=SLrh2Pefdao", "RelapseRecords"], ["Drained of Color", "https://www.youtube.com/watch?v=gRrxy8sYojo", "RelapseRecords"]],
    "Exocrine": [["Backdraft", "https://www.youtube.com/watch?v=QiVBbpGdLPA", "Unique Leader Records"], ["Dying Light", "https://www.youtube.com/watch?v=oXmE3uwkcGc", "Unique Leader Records"], ["Maelstrom", "https://www.youtube.com/watch?v=Afl6zx2beX8", "Unique Leader Records"], ["Legend", "https://www.youtube.com/watch?v=A8fhLMXnghI", "Season of Mist"], ["Eidolon", "https://www.youtube.com/watch?v=lPrs_OJMr1A", "Season of Mist"]],
    "Fleshcrawl": [["Chapel Of Guts", "https://www.youtube.com/watch?v=mYSaRVAL4mc", "DMG - Powered by Reigning Phoenix Music and 2 more"], ["Mass Obliteration", "https://www.youtube.com/watch?v=iRtF2cT6zNg", "Apostasy Records"], ["Blood Dominion", "https://www.youtube.com/watch?v=NPiF73Z_NYI", "DMG - Powered by Reigning Phoenix Music and 2 more"], ["Ossuary Rituals", "https://www.youtube.com/watch?v=gc7daqXJItQ", "Apostasy Records"], ["Embers Of Wrath", "https://www.youtube.com/watch?v=kb0mu-Ar8Iw", "DMG - Powered by Reigning Phoenix Music and 2 more"]],
    "Frozen Soul": [["No Place Of Warmth (Feat. Gerard Way)", "https://www.youtube.com/watch?v=RR7gvLGpDms", "Century Media Records and Frozen Soul"], ["Invoke War (Feat. Machine Head)", "https://www.youtube.com/watch?v=AxbTi5IhGuw", "Century Media Records and Frozen Soul"], ["Glacial Domination (feat. Matthew K. Heafy of Trivium)", "https://www.youtube.com/watch?v=R01HY21O4jg", "Century Media Records and Frozen Soul"], ["DEATHWEAVER", "https://www.youtube.com/watch?v=W_tzH59DErE", "Century Media Records and Frozen Soul"], ["Morbid Effigy (ft. John Gallagher of Dying Fetus)", "https://www.youtube.com/watch?v=07wp-yDNzdc", "Century Media Records and Frozen Soul"]],
    "Funeratus": [["Accept The Death", "https://www.youtube.com/watch?v=wUn9zOo09R0", "Funeratus Death Metal"], ["Godless", "https://www.youtube.com/watch?v=j2GiaExNrMM", "Funeratus Death Metal"], ["536", "https://www.youtube.com/watch?v=VSZYXelWQYo", "Funeratus Death Metal"], ["Rise And Fall Again", "https://www.youtube.com/watch?v=4xIK_riuqeQ", "Funeratus Death Metal"], ["Soldier’s Death", "https://www.youtube.com/watch?v=zBfKtS6qA0Y", "Funeratus Death Metal"]],
    "Gatecreeper": [["The Black Curtain", "https://www.youtube.com/watch?v=jtYRHkssqDo", "Nuclear Blast Records and GATECREEPER"], ["Mistaken For Dead", "https://www.youtube.com/watch?v=xs-xaPFEXzo", "Nuclear Blast Records and GATECREEPER"], ["Caught in the Treads", "https://www.youtube.com/watch?v=-wlPEoBmFGE", "Nuclear Blast Records and GATECREEPER"], ["From The Ashes", "https://www.youtube.com/watch?v=TLFAmWeCzRk", "RelapseRecords"], ["Stronghold", "https://www.youtube.com/watch?v=5ZsvdPd4CAk", "RelapseRecords"]],
    "Goat Semen": [["GHOULS OF DESOLATION", "https://www.youtube.com/watch?v=CNOMBEE74bc", "Goat Semen Official"]],
    "Goatwhore": [["Apocalyptic Havoc", "https://www.youtube.com/watch?v=_u8rVrUDgRU", "Metal Blade Records"], ["Born Of Satan's Flesh", "https://www.youtube.com/watch?v=Tk1Y1HL_IcY", "Metal Blade Records"], ["Angels Hung from the Arches of Heaven", "https://www.youtube.com/watch?v=g4JZft_lr0c", "Metal Blade Records"], ["Forever Consumed Oblivion", "https://www.youtube.com/watch?v=6uCz_qfFbrU", "Metal Blade Records"], ["Baring Teeth for Revolt", "https://www.youtube.com/watch?v=9FT5FowymII", "Metal Blade Records"]],
    "God Dethroned": [["The Judas Paradox", "https://www.youtube.com/watch?v=PRsUePUuHz0", "Reigning Phoenix Music"], ["The World Ablaze", "https://www.youtube.com/watch?v=0vBogAvuq3Y", "Metal Blade Records"], ["Annihilation Crusade", "https://www.youtube.com/watch?v=COJ58_Z8p-s", "Metal Blade Records"], ["Illuminati", "https://www.youtube.com/watch?v=vj9hcFj66BY", "Metal Blade Records"], ["Book of Lies", "https://www.youtube.com/watch?v=eEVA_baMx34", "Metal Blade Records"]],
    "Gorod": [["Forgiveness", "https://www.youtube.com/watch?v=0ooSyHdyntE", "GOROD"], ["Bekhten's Curse", "https://www.youtube.com/watch?v=WBU1H-9yvmQ", "GOROD"], ["The Orb", "https://www.youtube.com/watch?v=A8SgAUGXXPo", "GOROD"], ["We Are the Sun Gods", "https://www.youtube.com/watch?v=vbxSWm96INc", "GOROD"], ["The Mystic Triad of Artistry", "https://www.youtube.com/watch?v=7VepOcr_E2Y", "GOROD"]],
    "Gory Blister": [["Relentless Fear", "https://www.youtube.com/watch?v=nAkLup4Vc9o", "Eclipse Records and Gory Blister"], ["Profound Sedation", "https://www.youtube.com/watch?v=uthpgpKeo8A", "Eclipse Records and Gory Blister"], ["Push Out the Venom", "https://www.youtube.com/watch?v=oqd3xDvQ80U", "Eclipse Records and Gory Blister"], ["Greedy Existence", "https://www.youtube.com/watch?v=j5HcMhYoWAg", "Eclipse Records and Gory Blister"], ["Graveyard Of Angels", "https://www.youtube.com/watch?v=1p2y8GZ5ERY", "Gory Blister"]],
    "Hail of Bullets": [["Warsaw Rising", "https://www.youtube.com/watch?v=tb059wP_uNY", "Metal Blade Records"], ["Operation Z", "https://www.youtube.com/watch?v=kA3thya_gRs", "Metal Blade Records"], ["Red Wolves Of Stalin", "https://www.youtube.com/watch?v=LkwtzMjpCqI", "Agonia Records"], ["Swoop of the Falcon", "https://www.youtube.com/watch?v=_rmyI5Zmwhw", "Metal Blade Records"]],
    "Hate": [["Threnody", "https://www.youtube.com/watch?v=8-6VyYrMnlw", "Hate Official"], ["Iphigenia", "https://www.youtube.com/watch?v=TaBwktSm7zU", "Metal Blade Records"], ["Sovereign Sanctity", "https://www.youtube.com/watch?v=VfM0PpXMAFA", "Metal Blade Records"], ["Bellum Regiis", "https://www.youtube.com/watch?v=HUtHF8Mf6Cw", "Metal Blade Records"], ["Resurgence", "https://www.youtube.com/watch?v=VvHPGPSbq5I", "Metal Blade Records"]],
    "Hate Eternal": [["I, Monarch", "https://www.youtube.com/watch?v=fO_FutBvDh8", "Earache Records"], ["The Victorious Reign", "https://www.youtube.com/watch?v=WdPDz3MVd6Y", "Earache Records"], ["Bringer Of Storms", "https://www.youtube.com/watch?v=bNcwrLVA4pY", "Metal Blade Records"], ["Powers That Be", "https://www.youtube.com/watch?v=j-dDtF3xLQs", "Earache Records"], ["Nothingness of Being", "https://www.youtube.com/watch?v=gLNozH1QUgg", "Season of Mist"]],
    "Horrendous": [["Preterition Hymn", "https://www.youtube.com/watch?v=zlhwkmI4xC4", "Season of Mist"], ["The Idolater", "https://www.youtube.com/watch?v=zHbup5I0UV4", "Season of Mist"], ["Ontological Mysterium", "https://www.youtube.com/watch?v=Dz8tHOwWHnk", "Season of Mist"]],
    "Hour of Penance": [["Devotion for Tyranny", "https://www.youtube.com/watch?v=5fauuRWORbg", "Agonia Records"], ["Reforging the Crowns", "https://www.youtube.com/watch?v=3LkEOqf8U-M", "Prosthetic Records"], ["Blight And Conquer", "https://www.youtube.com/watch?v=jK5AHukD_aM", "Agonia Records"], ["Flames Of Merciless Gods", "https://www.youtube.com/watch?v=rImzWmasXNA", "Agonia Records"], ["Sedition Through Scorn", "https://www.youtube.com/watch?v=wIdZ-OK3OQ0", "Prosthetic Records"]],
    "Hypnos": [["GET INSPIRED BY THE LIGHT", "https://www.youtube.com/watch?v=-LLEVk_GuJw", "HYPNOS official"], ["IN GRIEF / TOO OLD TO CRY", "https://www.youtube.com/watch?v=zM4h_gxzaPk", "HYPNOS official"], ["THE BLACKCROW", "https://www.youtube.com/watch?v=YcuRE7eLDOQ", "HYPNOS official"], ["INVERTED / CHASING THE APOSTLES", "https://www.youtube.com/watch?v=0FqzJxc3K3U", "HYPNOS official"], ["ONE FLESH, ONE BLOOD", "https://www.youtube.com/watch?v=lzs1vAJO-8o", "HYPNOS official"]],
    "Hypocrisy": [["Chemical Whore", "https://www.youtube.com/watch?v=uJRUq90EC_A", "Hypocrisy"], ["Eraser", "https://www.youtube.com/watch?v=Ja_hDxivKrI", "Hypocrisy"], ["Roswell 47", "https://www.youtube.com/watch?v=wwIqTDWmV8A", "Hypocrisy"], ["They Will Arrive", "https://www.youtube.com/watch?v=5qLmqVEWUS8", "Hypocrisy"], ["Left To Rot", "https://www.youtube.com/watch?v=HzgCQw47u0Q", "Hypocrisy"]],
    "Imperious Malevolence": [["The Hellfire's Cruelty", "https://www.youtube.com/watch?v=wQjad7COqCg", "Imperious Malevolence"]],
    "Ingested": [["Concrete Casket", "https://www.youtube.com/watch?v=YvlIPANVfIU", "Ingested"], ["Narcissistic Apathy", "https://www.youtube.com/watch?v=RXEEuCxcTys", "Ingested"], ["Nefarious Tongues", "https://www.youtube.com/watch?v=p9I5Oo5yJIw", "Ingested and Metal Blade Records"], ["From Hollow Words feat. Sven de Caluwé", "https://www.youtube.com/watch?v=k01uLrSvVzQ", "Metal Blade Records"], ["Better off Dead", "https://www.youtube.com/watch?v=okJxSojEf-s", "Unique Leader Records"]],
    "Internal Bleeding": [["Focus", "https://www.youtube.com/watch?v=p8aF09qpj1Q", "Unique Leader Records"], ["Final Justice", "https://www.youtube.com/watch?v=8NdRRY_kmC4", "Unique Leader Records"], ["Overthrow Creation", "https://www.youtube.com/watch?v=KiNNDlIMO7g", "Unique Leader Records"], ["Fabricating Bliss", "https://www.youtube.com/watch?v=bxY7TbkdqmY", "Unique Leader Records"], ["Castigo Corpus Meum", "https://www.youtube.com/watch?v=wHO2a7behqs", "Internal Bleeding"]],
    "Internal Suffering": [["Rituals", "https://www.youtube.com/watch?v=7_ovW9VI7Ds", "New Standard Elite"], ["Summoning The Ancient Ones", "https://www.youtube.com/watch?v=tjwnztCoSVA", "Internal Suffering"], ["Legion", "https://www.youtube.com/watch?v=pdRCd6Tn6kg", "Internal Suffering"], ["Chaotic Matrix", "https://www.youtube.com/watch?v=7mlf_fiOiGc", "Internal Suffering"], ["Colossal Vortex", "https://www.youtube.com/watch?v=g3LQ6epkTvA", "Internal Suffering"]],
    "Jungle Rot": [["Apocalyptic Dawn", "https://www.youtube.com/watch?v=mCEf1kH6_6I", "Unique Leader Records"], ["Worst Case Scenario", "https://www.youtube.com/watch?v=mmUM5ec00A8", "Napalm Records"], ["Terror Regime", "https://www.youtube.com/watch?v=cAEf33fN9LY", "Jungle Rot"], ["Rise Up and Revolt", "https://www.youtube.com/watch?v=5lfMgygdUR8", "Jungle Rot"], ["Blind Devotion", "https://www.youtube.com/watch?v=ARUjuOsttpE", "Jungle Rot"]],
    "Kaamos": [["Corpus Vermis", "https://www.youtube.com/watch?v=KVm8114CctA", "KAAMOS"], ["Lucifer Rising", "https://www.youtube.com/watch?v=NYRqDmygGu8", "KAAMOS"], ["Blood Of Chaos", "https://www.youtube.com/watch?v=EBLtLAAvdmI", "KAAMOS"], ["Inaugurating Evil", "https://www.youtube.com/watch?v=CzTXukojifU", "KAAMOS"], ["Curse Of Aeons", "https://www.youtube.com/watch?v=x5Y6zQQp8oM", "KAAMOS"]],
    "Kaoteon": [["Cryptic Divinity", "https://www.youtube.com/watch?v=uMobQ-kVMlg", "KAOTEON"], ["Damnatio Memoriae (featuring ex-Obscura & ex-Marduk members)", "https://www.youtube.com/watch?v=gVHcFrVcdEg", "KAOTEON"], ["Neither God Nor Master", "https://www.youtube.com/watch?v=WHpUEk51RFM", "KAOTEON"], ["The Will  (featuring ex-Obscura & ex-Marduk members)", "https://www.youtube.com/watch?v=1IRCx83-2Pw", "KAOTEON"], ["The Oculus Eye", "https://www.youtube.com/watch?v=ZZSnFtgYI0E", "KAOTEON"]],
    "Katalepsy": [["Taedium Vitae", "https://www.youtube.com/watch?v=TcyEqE0YtoY", "Unique Leader Records"], ["Those Who Rot The Souls", "https://www.youtube.com/watch?v=ZT1W6pRla5k", "Unique Leader Records"], ["Evidence Of Near Death (E.N.D.)", "https://www.youtube.com/watch?v=PZBCkWzT7Zc", "Unique Leader Records"]],
    "Lost Soul": [["Atlantis", "https://www.youtube.com/watch?v=yc3s9OqGsUg", "Apostasy Records"]],
    "Malevolent Creation": [["Release The Soul", "https://www.youtube.com/watch?v=w4PIwx1lZSE", "Century Media Records"], ["Decimated", "https://www.youtube.com/watch?v=X9P4BNE2rfg", "Century Media Records"], ["To Die at Hand", "https://www.youtube.com/watch?v=VYgq95IC550", "Malevolent Creation"], ["Joe Black", "https://www.youtube.com/watch?v=jdLuqyv7nRE", "Malevolent Creation"], ["Slaughter of Innocence", "https://www.youtube.com/watch?v=GOrINaC37Po", "Malevolent Creation"]],
    "Malignancy": [["Biological Absurdity", "https://www.youtube.com/watch?v=AnPNinBbAow", "Willowtip Records"]],
    "Man Must Die": [["Antisocial Network", "https://www.youtube.com/watch?v=G9A9crN1bww", "Lifeforce Records"]],
    "Mass Infection": [["Nihilism Reigns", "https://www.youtube.com/watch?v=XRqt2LRk5Zk", "Mass Infection"], ["PRAISED BY ALL THE ENTITIES", "https://www.youtube.com/watch?v=33OScqE0X-w", "Mass Infection"], ["Enslave The Earth", "https://www.youtube.com/watch?v=HNeL0yp3Nbw", "Mass Infection"]],
    "Memoriam": [["Undefeated", "https://www.youtube.com/watch?v=zlhLxXD5ERw", "Nuclear Blast Records"], ["Surrounded by Death", "https://www.youtube.com/watch?v=cZPcMu0AyHw", "Nuclear Blast Records"], ["Nothing Remains", "https://www.youtube.com/watch?v=ZcU2ToPwTSk", "Nuclear Blast Records"], ["Requiem For Mankind", "https://www.youtube.com/watch?v=22cTn0u-WzQ", "Nuclear Blast Records"], ["Bleed The Same", "https://www.youtube.com/watch?v=puOhySwpa-w", "Nuclear Blast Records"]],
    "Mercyless": [["I Am Hell", "https://www.youtube.com/watch?v=bDwNCui50ug", "MERCYLESS"], ["LAQUEUM DIABOLI", "https://www.youtube.com/watch?v=QJjZxkTcx-U", "MERCYLESS"], ["Christianist", "https://www.youtube.com/watch?v=FinE_EZSYVc", "MERCYLESS"], ["I VOMIT THIS WORLD", "https://www.youtube.com/watch?v=for7izK7jCU", "MERCYLESS OFFICIAL"], ["Without Christ", "https://www.youtube.com/watch?v=lZdhHbCByUc", "MERCYLESS"]],
    "Monstrosity": [["Banished to the Skies", "https://www.youtube.com/watch?v=YG_MpdBELJ8", "Metal Blade Records"], ["The Colossal Rage", "https://www.youtube.com/watch?v=rBvrXQ64oDA", "Metal Blade Records"], ["Cosmic Pandemia", "https://www.youtube.com/watch?v=KcHGRzm9oOI", "Metal Blade Records"], ["The Atrophied", "https://www.youtube.com/watch?v=gGj7c-qvYAQ", "Metal Blade Records"]],
    "Necrophagia": [["The Wicked", "https://www.youtube.com/watch?v=okCJfS5ATuo", "Season of Mist"]],
    "Necrophobic": [["Nordanvind", "https://www.youtube.com/watch?v=3SDGgerlckg", "Century Media Records"], ["Blinded By Light, Enlightened By Darkness", "https://www.youtube.com/watch?v=HgBTIfjfhQM", "Century Media Records"], ["Mirror Black", "https://www.youtube.com/watch?v=Rwhkk6oYYCE", "Century Media Records"], ["Revelation 666", "https://www.youtube.com/watch?v=v89wy0nZyxc", "Century Media Records"], ["Devil's Spawn Attack (Feat. Schmier / DESTRUCTION)", "https://www.youtube.com/watch?v=8V-UfAzwaMo", "Century Media Records"]],
    "Necrot": [["Drill the Skull", "https://www.youtube.com/watch?v=hzhUZ1GEths", "Tankcrimes"]],
    "Necrowretch": [["Dii Mauri", "https://www.youtube.com/watch?v=gWDTbYi_Aeo", "Season of Mist"], ["Vae Victis", "https://www.youtube.com/watch?v=O9YFDE5rQMQ", "Season of Mist"], ["Numidian Knowledge", "https://www.youtube.com/watch?v=GTE_a_SZkXU", "Season of Mist"], ["Satanic Slavery", "https://www.youtube.com/watch?v=MiwY6UmzVRY", "Season of Mist"], ["Putrid Death Sorcery", "https://www.youtube.com/watch?v=cZXjp30gn7k", "Century Media Records"]],
    "Nephasth": [["Damned Knowledge", "https://www.youtube.com/watch?v=vSb--IstcMs", "Nephasth"]],
    "Nervosa": [["Impending Doom", "https://www.youtube.com/watch?v=H3vgFPNHFcI", "Napalm Records and NERVOSA"], ["Guided By Evil", "https://www.youtube.com/watch?v=9xs2YGGrbZA", "Napalm Records"], ["Slave Machine", "https://www.youtube.com/watch?v=-bOpQD6eJnY", "Napalm Records and NERVOSA"], ["Kill The Silence", "https://www.youtube.com/watch?v=35Rys0jGnM0", "Napalm Records"], ["Masked Betrayer", "https://www.youtube.com/watch?v=45nftQN0IoI", "NERVOSA"]],
    "Nocturnus": [["Alter Reality", "https://www.youtube.com/watch?v=UDc60PDV64c", "Earache Records"]],
    "Obscenity": [["Ordeal", "https://www.youtube.com/watch?v=IYu3YIfjgkE", "Obscenity"]],
    "Ophiolatry": [["Death Tour", "https://www.youtube.com/watch?v=9Fr3TqFyF5Q", "Ophiolatry official"], ["Jesus Complex", "https://www.youtube.com/watch?v=uxPo5FPAq8I", "Ophiolatry official"], ["Abyss of Alienation", "https://www.youtube.com/watch?v=woP0Z8TpoFE", "Ophiolatry official"], ["Somehow - Ophiolatry (2021)", "https://www.youtube.com/watch?v=j5iBvWOspLg", "Ophiolatry official"]],
    "Opprobrium": [["Massacre Of The Unborn", "https://www.youtube.com/watch?v=uDPoxHNiD_Y", "Opprobrium"], ["Turmoil Under The Sun", "https://www.youtube.com/watch?v=eeOMMjuuv9w", "Opprobrium"], ["Mortify", "https://www.youtube.com/watch?v=xMnchVQzGwA", "Opprobrium"], ["Freezing Torment", "https://www.youtube.com/watch?v=oprJ_LvD15s", "Opprobrium"]],
    "Organectomy": [["Retinal Scars", "https://www.youtube.com/watch?v=fhQh0vCqVM8", "Organectomy Official"], ["Tracheal Hanging", "https://www.youtube.com/watch?v=A_x-qjRNwcY", "Organectomy Official"], ["Concrete", "https://www.youtube.com/watch?v=NhR88ZLCuFs", "Unique Leader Records"], ["Terror Form", "https://www.youtube.com/watch?v=DgQMLQ8RMFE", "Unique Leader Records"], ["Corpsethrone", "https://www.youtube.com/watch?v=9J1CDIRzrTM", "Organectomy Official"]],
    "Origin": [["Chaosmos", "https://www.youtube.com/watch?v=CdHV0E7qyJ0", "Nuclear Blast Records"], ["Finite", "https://www.youtube.com/watch?v=MIMW0aHN0ks", "RelapseRecords"], ["Portal", "https://www.youtube.com/watch?v=GZy1cVH8NjU", "RelapseRecords"], ["Cascading Failures, Diminishing Returns", "https://www.youtube.com/watch?v=QHJjahutfxw", "Nuclear Blast Records"]],
    "Overthrust": [["Victims of Curse", "https://www.youtube.com/watch?v=7Wg0XGee7Ao", "Overthrust"]],
    "Paganizer": [["Devoured", "https://www.youtube.com/watch?v=q7X_OhEY2PI", "XtreemMusic"], ["Aftermath Bleeder", "https://www.youtube.com/watch?v=9CrEjHCidkQ", "XtreemMusic"]],
    "Panzerchrist": [["Sabbath Of The Rat", "https://www.youtube.com/watch?v=7lPolbsFLsA", "Emanzipation Productions"], ["Blood Leeches", "https://www.youtube.com/watch?v=DDZ-5_1Ka_4", "Emanzipation Productions"]],
    "Pathogen": [["Severed & Frayed", "https://www.youtube.com/watch?v=pQLjA1frIqg", "pathogenofficial"]],
    "Pyre": [["Funeral Pyre - Pyre", "https://www.youtube.com/watch?v=gqrGXVmn3yw", "Pyre"], ["Chained To Ossuaries", "https://www.youtube.com/watch?v=owuWFXHoJvg", "Pyre official"], ["Wreath Of Crucifix", "https://www.youtube.com/watch?v=vRpIesjaXX0", "Pyre official"], ["Ornaments of Bones", "https://www.youtube.com/watch?v=KF2jVL67rcs", "Pyre official"]],
    "Pyrexia": [["Day One", "https://www.youtube.com/watch?v=MDsnM0HfDpg", "Pyrexia Official"], ["The Day The Earth Shook", "https://www.youtube.com/watch?v=K46dXx9RCdU", "Unique Leader Records"], ["Panzer Tank Lobotomy", "https://www.youtube.com/watch?v=8fbE37nXolQ", "Pyrexia Official"], ["Rule of 2", "https://www.youtube.com/watch?v=bEcKr6-wIfU", "Pyrexia Official"], ["Wrath", "https://www.youtube.com/watch?v=YV039CymZKg", "Pyrexia Official"]],
    "Pyrrhon": [["Sleeper Agent", "https://www.youtube.com/watch?v=sBZKQzd6VVs", "RelapseRecords"], ["Balkanized", "https://www.youtube.com/watch?v=PXjT_E7mUis", "RelapseRecords"]],
    "Queiron": [["DENIAL UPON THE HEAVENLY SCORN", "https://www.youtube.com/watch?v=-10JVfyxljI", "QUEIRON DEATH METAL BAND"], ["DEATH METAL LEGACY", "https://www.youtube.com/watch?v=LipGwke1PFs", "QUEIRON DEATH METAL BAND"]],
    "Rebaelliun": [["Ignite", "https://www.youtube.com/watch?v=Roay7GTG_90", "Rebaelliun Death Metal"], ["Anarchy", "https://www.youtube.com/watch?v=V_uHA95z3Ik", "Rebaelliun Death Metal"], ["All Hail The Regicide", "https://www.youtube.com/watch?v=Jmajv5zTkFg", "Agonia Records"], ["The Messiah", "https://www.youtube.com/watch?v=VLOt_I9lU3k", "Rebaelliun Death Metal"], ["Vile", "https://www.youtube.com/watch?v=d64AxVgQEHw", "Agonia Records"]],
    "Revel in Flesh": [["Torture Throne", "https://www.youtube.com/watch?v=VGU-X6fMAAY", "Bonecrushing Räschness (REVEL IN FLESH)"], ["In The Name Of The Flesh", "https://www.youtube.com/watch?v=xkl1HReA-S0", "CycloneEmpireTV"], ["Casket Ride", "https://www.youtube.com/watch?v=gI58PrzlNjU", "Bonecrushing Räschness (REVEL IN FLESH)"], ["The ending in fire", "https://www.youtube.com/watch?v=lLjCuDYFf-Q", "Bonecrushing Räschness (REVEL IN FLESH)"], ["As Souls Descend", "https://www.youtube.com/watch?v=zhY5rfvA2jA", "CycloneEmpireTV"]],
    "Revocation": [["The Grip Tightens", "https://www.youtube.com/watch?v=C_Eg4NgoUNg", "RelapseRecords"], ["Dismantle The Dictator", "https://www.youtube.com/watch?v=mmg3jr7Bhfo", "RelapseRecords"], ["Data Corpse", "https://www.youtube.com/watch?v=aUIBUv58q5E", "Metal Blade Records and Revocation"], ["Diabolical Majesty", "https://www.youtube.com/watch?v=moN0-W8k_mg", "Metal Blade Records"], ["Nihilistic Violence", "https://www.youtube.com/watch?v=NK85pJt8VzU", "Metal Blade Records"]],
    "Revulsed": [["Dimensional Madness", "https://www.youtube.com/watch?v=OD9JxWuzWf4", "REVULSED HORROR DEATH"], ["Together As One", "https://www.youtube.com/watch?v=_fqC-NlVJjo", "REVULSED HORROR DEATH"], ["Armputated", "https://www.youtube.com/watch?v=J10ilD_tiEs", "REVULSED HORROR DEATH"], ["Agonising Putrid Self Infliction", "https://www.youtube.com/watch?v=ruLi_SDVd-U", "Revulsed Death"]],
    "Ribspreader": [["As Gods Devour", "https://www.youtube.com/watch?v=0mtEiFZ2gds", "XtreemMusic"], ["Further Into Decay", "https://www.youtube.com/watch?v=iEgY7-2AQpg", "XtreemMusic"]],
    "Rivers of Nihil": [["Where Owls Know My Name", "https://www.youtube.com/watch?v=LBAXZto7uVc", "Metal Blade Records and Rivers of Nihil"], ["Water & Time", "https://www.youtube.com/watch?v=MZC2hfkdf2A", "Metal Blade Records and Rivers of Nihil"], ["The Void from Which No Sound Escapes", "https://www.youtube.com/watch?v=NF9J8NyA1ag", "Metal Blade Records and Rivers of Nihil"], ["The Silent Life", "https://www.youtube.com/watch?v=N6_WKGTeWH8", "Metal Blade Records and Rivers of Nihil"], ["Hellbirds", "https://www.youtube.com/watch?v=d9TyPPEdAIk", "Metal Blade Records and Rivers of Nihil"]],
    "Sadist": [["Accabadora", "https://www.youtube.com/watch?v=lsO1A2YbtJE", "Agonia Records"], ["Finger Food", "https://www.youtube.com/watch?v=plvqNx57yd0", "Agonia Records"], ["Sadist Ft. GnuQuartet - Den Siste Kamp", "https://www.youtube.com/watch?v=zimGSaulSbM", "Sadist"], ["Something to Pierce", "https://www.youtube.com/watch?v=FZmcilkXuEc", "Agonia Records"]],
    "Sanguisugabogg": [["Rotted Entanglement", "https://www.youtube.com/watch?v=V3kfMnzyb_w", "Century Media Records"], ["Abhorrent Contraception (Feat. Josh Welshman of Defeated Sanity)", "https://www.youtube.com/watch?v=moaTy4vQ2BY", "Century Media Records"], ["Dead As Shit", "https://www.youtube.com/watch?v=AjTa3tmsHNQ", "Century Media Records"], ["Gored In The Chest", "https://www.youtube.com/watch?v=d-Ao2XN_NuI", "Century Media Records"], ["Repulsive Demise", "https://www.youtube.com/watch?v=utecPDdPSQw", "Century Media Records"]],
    "Sceptic": [["Wolf As a Shepherd", "https://www.youtube.com/watch?v=OTQR9QJ273Q", "ScepticBand"], ["All I Can Devour", "https://www.youtube.com/watch?v=h0Aefzhj0wQ", "ScepticBand"], ["Wordbow", "https://www.youtube.com/watch?v=zoOHDa-5PnQ", "ScepticBand"], ["Sceptic   Nailed To Ignorance", "https://www.youtube.com/watch?v=YDsY6L1AgFo", "ScepticBand"], ["Sceptic Metalfest - Wolf As Shepherd", "https://www.youtube.com/watch?v=8JdxFybtpi8", "ScepticBand"]],
    "Seance": [["J'adore", "https://www.youtube.com/watch?v=WdA2roBObDc", "Séance"]],
    "Severe Dementia": [["DEMENTED MENTATION BY SEVERE DEMENTIA", "https://www.youtube.com/watch?v=370STJvycbE", "Severe Dementia"]],
    "Severe Torture": [["The Death of Everything", "https://www.youtube.com/watch?v=orVLU3ZVkAg", "Season of Mist"], ["Torn From The Jaws of Death", "https://www.youtube.com/watch?v=jw4NbYxXcGU", "Season of Mist"], ["Severe Torture 'Decree of Darkness", "https://www.youtube.com/watch?v=7EhiD0hozdc", "Earache Records"]],
    "Sickening Horror": [["The Day The Worms Became Kings", "https://www.youtube.com/watch?v=460AfjWNc1I", "Sickening Horror"], ["Outburst", "https://www.youtube.com/watch?v=EFKPWIai3ns", "Sickening Horror Official"], ["The Winter That Never Came", "https://www.youtube.com/watch?v=db_3qdkgLYk", "Sickening Horror"], ["Interstellar", "https://www.youtube.com/watch?v=uulYrIJ2UoM", "Sickening Horror"]],
    "Skeletal Remains": [["Relentless Appetite", "https://www.youtube.com/watch?v=LFn884mlxVw", "Century Media Records"], ["Void of Despair", "https://www.youtube.com/watch?v=Nm5mfVG1Ozs", "Century Media Records"], ["Dissectasy", "https://www.youtube.com/watch?v=sR3c7-GT3g0", "Century Media Records"], ["Congregation of Flesh", "https://www.youtube.com/watch?v=wkUIKljX9ww", "Century Media Records"], ["Seismic Abyss", "https://www.youtube.com/watch?v=jss2oSGJ604", "Century Media Records"]],
    "Skinless": [["From Sacrifice To Survival", "https://www.youtube.com/watch?v=WndMWUmLaG4", "RelapseRecords"], ["Deviation Will Not Be Tolerated", "https://www.youtube.com/watch?v=niKYzXjaWBM", "RelapseRecords"], ["Skull Session", "https://www.youtube.com/watch?v=XLETMkD2Q9U", "RelapseRecords"], ["The Optimist", "https://www.youtube.com/watch?v=6rZJ4D-a1bA", "RelapseRecords"], ["Flamethrower", "https://www.youtube.com/watch?v=Tei8EXrBKLc", "Skinless"]],
    "Soreption": [["The Artificial North", "https://www.youtube.com/watch?v=0CS_TDabluo", "Unique Leader Records"], ["The Anti-Present", "https://www.youtube.com/watch?v=tiWSEpDY6h4", "SUMERIAN"], ["Children Of The Automaton", "https://www.youtube.com/watch?v=HqrhKYeJ5Kw", "SUMERIAN"], ["Engineering the Void", "https://www.youtube.com/watch?v=2mxQJbifKqY", "Unique Leader Records"], ["Utopia", "https://www.youtube.com/watch?v=Av0Cr5nVYq0", "Unique Leader Records"]],
    "Sotajumala": [["Kuolinjulistus", "https://www.youtube.com/watch?v=huHT3J68EzI", "Sotajumala"], ["Sinä et ole yhtään mitään (Raunioissa 2015)", "https://www.youtube.com/watch?v=imUUv64TWIY", "Sotajumala"], ["Paratiisin kutsu", "https://www.youtube.com/watch?v=TlEUS_XzMSI", "Sotajumala"], ["Oikeutus", "https://www.youtube.com/watch?v=u8nRTkK1zCE", "Sotajumala"]],
    "Svart Crown": [["Orgasmic Spiritual Ecstasy", "https://www.youtube.com/watch?v=rPwz0ROyLaI", "Century Media Records"], ["Blessed Be The Fools", "https://www.youtube.com/watch?v=cDhFk2WxOW0", "Century Media Records"], ["Khimba Rites", "https://www.youtube.com/watch?v=IKqEyUlGPBY", "Century Media Records"], ["Manifestatio Symptoms", "https://www.youtube.com/watch?v=m-HLuTfdjc8", "Svart Crown"], ["They Will Not Take Our Death in Vain", "https://www.youtube.com/watch?v=Tovt9lTzlTg", "Svart Crown"]],
    "The Chasm": [["The Gravefields", "https://www.youtube.com/watch?v=_y73Qiw4J6w", "The Chasm"], ["Revenge Rises/Drowned in the Mournful Blood", "https://www.youtube.com/watch?v=4fKcC8IUzTA", "The Chasm"], ["My Tideless Seas", "https://www.youtube.com/watch?v=khJnjqm60Ns", "The Chasm"], ["Architects of Melancholic Apocalypse", "https://www.youtube.com/watch?v=p_T5BbcNc8w", "The Chasm"], ["A Keen But Empty Sight", "https://www.youtube.com/watch?v=OgZH_OexPnw", "The Chasm"]],
    "The Faceless": [["Deconsecrate", "https://www.youtube.com/watch?v=rzlT-vw60tM", "SUMERIAN"], ["Accelerated Evolution", "https://www.youtube.com/watch?v=uoYf7llHmNo", "SUMERIAN"]],
    "The Zenith Passage": [["Divinertia II [Photosensitivity Warning: Flashing Lights]", "https://www.youtube.com/watch?v=yCRUPmig3no", "Metal Blade Records"], ["Lexicontagion", "https://www.youtube.com/watch?v=BnN8S3glTQ8", "Metal Blade Records and The Zenith Passage"], ["Fleshbound Reliquary", "https://www.youtube.com/watch?v=6G-LealKoW0", "Metal Blade Records and The Zenith Passage"], ["Deus Deceptor", "https://www.youtube.com/watch?v=1LgOqWTJXZU", "Unique Leader Records"], ["Algorithmic Salvation", "https://www.youtube.com/watch?v=SGZ7VEQec6s", "Unique Leader Records"]],
    "Trauma": [["Walk Away", "https://www.youtube.com/watch?v=p4qVUXg46Xk", "Massacre Records"], ["Death Of The Angel", "https://www.youtube.com/watch?v=nRy50HYOyM0", "Massacre Records"]],
    "Undeath": [["MORE INSANE", "https://www.youtube.com/watch?v=OCB6ybFdTkg", "Prosthetic Records"], ["BRANDISH THE BLADE", "https://www.youtube.com/watch?v=tPvbdbGNjAk", "Prosthetic Records"], ["RISE FROM THE GRAVE", "https://www.youtube.com/watch?v=23umtsJ3A7A", "Prosthetic Records"], ["FIEND FOR CORPSES", "https://www.youtube.com/watch?v=8wox5YVRfJo", "Prosthetic Records"], ["ACIDIC TWILIGHT VISIONS", "https://www.youtube.com/watch?v=gTpYYJLcVEg", "Prosthetic Records"]],
    "Vastum": [["Memento Mori", "https://www.youtube.com/watch?v=p_lGRxITh84", "Vastum Official"], ["Sorrisi Finti", "https://www.youtube.com/watch?v=bHWGxP1YvKM", "Vastum Official"]],
    "Venom Prison": [["Judges Of The Underworld", "https://www.youtube.com/watch?v=xFGB7x-TZHk", "Century Media Records"], ["Nemesis", "https://www.youtube.com/watch?v=hRY2aytvq-c", "Century Media Records"], ["Comfort Of Complicity", "https://www.youtube.com/watch?v=nOc4w8BOmLE", "Century Media Records"], ["Self Inflicted Violence", "https://www.youtube.com/watch?v=ZkD8aWCS4bo", "Venom Prison"], ["Uterine Industrialisation", "https://www.youtube.com/watch?v=HcPeBbgCmLo", "Venom Prison"]],
    "Vomit the Soul": [["Repulsive Shores Into Oblivion", "https://www.youtube.com/watch?v=FD-6DJAIxH4", "Unique Leader Records"], ["Bloodtime", "https://www.youtube.com/watch?v=_Ti6yvsMg2A", "Unique Leader Records"], ["Cold", "https://www.youtube.com/watch?v=FDRPCE2MlGI", "Unique Leader Records"], ["The Lost Aurea", "https://www.youtube.com/watch?v=5Nyr2f8uizA", "Unique Leader Records"]],
    "Vomitory": [["Regorge in the Morgue", "https://www.youtube.com/watch?v=DRLygJjEC5g", "Metal Blade Records and Vomitory"], ["Raped, Strangled, Sodomized, Dead", "https://www.youtube.com/watch?v=adj6ys1a4uI", "Metal Blade Records and Vomitory"], ["Wrath Unbound", "https://www.youtube.com/watch?v=Kq-PdDuC2xo", "Metal Blade Records and Vomitory"], ["All Heads Are Gonna Roll", "https://www.youtube.com/watch?v=u1f0GOCOA5Y", "Metal Blade Records and Vomitory"], ["For Gore and Country", "https://www.youtube.com/watch?v=voOD1qQ9BYY", "Metal Blade Records and Vomitory"]],
    "Wombbath": [["Underneath The Rotten Soil (Downfall Rising 2015)", "https://www.youtube.com/watch?v=j0ek-aX5xfE", "Wombbath Official"], ["Wombbath   The Weakest Flesh   2018", "https://www.youtube.com/watch?v=sQqdyOxSjVo", "Wombbath Official"], ["To Suffer Eternally (NEW SONG)", "https://www.youtube.com/watch?v=n4C9gVvO3a0", "Wombbath Official"]],
    "Wormed": [["Automaton Virtulague", "https://www.youtube.com/watch?v=Hggq8ab3ixQ", "Season of Mist"], ["Computronium Pulsar Nanarchy", "https://www.youtube.com/watch?v=4Bqb_b1UOnQ", "Season of Mist"], ["Cryptoubiquity", "https://www.youtube.com/watch?v=l5zIHfr3dnY", "Season of Mist"], ["Neomorph Mindkind", "https://www.youtube.com/watch?v=mv7W8kqS40E", "Season of Mist"]],
    /* Expansão Doom Metal — videoclipes oficiais */
    "16": [["16 - \"Her Little \"Accident\"\"", "https://www.youtube.com/watch?v=aJYwrrn07EU", "RelapseRecords"]],
    "40 Watt Sun": [["Closure", "https://www.youtube.com/watch?v=vDjXXIv9uOQ", "40 Watt Sun"], ["Between Times", "https://www.youtube.com/watch?v=jTq5FhDJK9Q", "Metal Blade Records"]],
    "Acid King": [["Destination Psych/Beyond Vision", "https://www.youtube.com/watch?v=B76JnaGKXKk", "Blues Funeral Recordings"], ["Acid King \"Mind's Eye\" Official visualiser", "https://www.youtube.com/watch?v=m2hooGBrRkw", "Blues Funeral Recordings"]],
    "Acrimony": [["The Fascist", "https://www.youtube.com/watch?v=B4_4qpMFEzI", "Acrimonyband"]],
    "Amenra": [["Forlorn", "https://www.youtube.com/watch?v=RCWA_YdAnjQ", "RelapseRecords"], ["Salve Mater", "https://www.youtube.com/watch?v=WDcKPlRHKQo", "RelapseRecords"], ["De Evenmens", "https://www.youtube.com/watch?v=dEI5tJDD2fc", "RelapseRecords"]],
    "Ancestors": [["Gone", "https://www.youtube.com/watch?v=t7jg7n1Fsw8", "Pelagic Records"]],
    "Ashes You Leave": [["Summers End", "https://www.youtube.com/watch?v=JPc17Dp3F1M", "Ashes You Leave"]],
    "Ava Inferi": [["Dança Das Ondas", "https://www.youtube.com/watch?v=I8auLKJkuN4", "Season of Mist"], ["Venice In Fog", "https://www.youtube.com/watch?v=1w6d180yCt0", "Season of Mist"], ["Majesty", "https://www.youtube.com/watch?v=Jd4sk-ShlUg", "Season of Mist"], ["The Living End", "https://www.youtube.com/watch?v=ykiR1eVzP8Y", "Season of Mist"], ["Last Sign of Summer", "https://www.youtube.com/watch?v=S4gPy2VE8NE", "Season of Mist"]],
    "Avatarium": [["Pearls And Coffins", "https://www.youtube.com/watch?v=fYWC6ZlRmjA", "Nuclear Blast Records"], ["Rubicon", "https://www.youtube.com/watch?v=npPd5f0GZQo", "Nuclear Blast Records"], ["I See You Better In The Dark (2024) // Official Music Video // AFM Records", "https://www.youtube.com/watch?v=VFKfPIV_aZc", "AFM Records"], ["Death, Where Is Your Sting (2022) // Official Music Video // AFM Records", "https://www.youtube.com/watch?v=u-IGNzCsUx8", "AFM Records"], ["The Starless Sleep", "https://www.youtube.com/watch?v=swO-VOEdIBA", "Nuclear Blast Records"]],
    "Baroness": [["Chlorine & Wine", "https://www.youtube.com/watch?v=DnYO7iQfQDQ", "Baroness"], ["Beneath the Rose", "https://www.youtube.com/watch?v=TxBGFgqOvaU", "Baroness"], ["Shock Me", "https://www.youtube.com/watch?v=t6OCeW6FVvY", "Baroness"], ["\"A Horse Called Golgotha\"", "https://www.youtube.com/watch?v=8qii59-7JAM", "RelapseRecords"], ["Last Word", "https://www.youtube.com/watch?v=T7vROjNY9Gk", "Baroness"]],
    "Beastwars": [["LEVITATE", "https://www.youtube.com/watch?v=BaMoJUj3X4c", "beastwars band"], ["Damn the Sky", "https://www.youtube.com/watch?v=2i1A6z3AmzI", "beastwars band"], ["WITCHES", "https://www.youtube.com/watch?v=qa3rH4YjmHs", "beastwars band"], ["DUNE", "https://www.youtube.com/watch?v=CIZQHR6-Ngg", "beastwars band"], ["LAKE OF FIRE", "https://www.youtube.com/watch?v=1Btg5TcsYUc", "beastwars band"]],
    "Bell Witch": [["Beneath The Mask", "https://www.youtube.com/watch?v=L3iOLAcAayo", "Bell Witch"]],
    "Big Business": [["Big Business \"The Drift\" Music Video", "https://www.youtube.com/watch?v=d9GY35tovA0", "Hydra Head Records"]],
    "Bilocate": [["Resurgence (2025 New Single ) Official Video", "https://www.youtube.com/watch?v=CjZEpEMkFBs", "BilocateOfficial"], ["Days Of Joy", "https://www.youtube.com/watch?v=SEbEP4Zf5NA", "BilocateOfficial"], ["Studio Moments \"Summoning the Bygones\"", "https://www.youtube.com/watch?v=VgVGQ7B8-rc", "BilocateOfficial"]],
    "Bison B.C.": [["Anxiety Puke / Lovelessness", "https://www.youtube.com/watch?v=a2GC3oh1h1s", "Metal Blade Records"]],
    "Black Tusk": [["\"Truth Untold\"", "https://www.youtube.com/watch?v=yJXIvu4HqiY", "RelapseRecords"], ["\"In Days of Woe\"", "https://www.youtube.com/watch?v=oLXsi7YJjrU", "RelapseRecords"], ["\"Dance on Your Grave\" (Official Music Video) 2024", "https://www.youtube.com/watch?v=rUVgmcXuZm4", "Season of Mist"], ["\"Red Eyes, Black Skies\"", "https://www.youtube.com/watch?v=sVCxkjZ2cQQ", "RelapseRecords"]],
    "Blood Ceremony": [["Goodbye Gemini", "https://www.youtube.com/watch?v=YHhpJLZwZqg", "Rise Above Records"], ["Powers of Darkness", "https://www.youtube.com/watch?v=nrxo0k7RKV0", "Rise Above Records"], ["Let it Come Down. New single 2014", "https://www.youtube.com/watch?v=AW9VPOYolDI", "Rise Above Records"], ["Heaven & Hell", "https://www.youtube.com/watch?v=EhOHVpVUHvM", "Rise Above Records"]],
    "Body Void": [["FLESH MARKET", "https://www.youtube.com/watch?v=PzoeFo1cjiQ", "Prosthetic Records"], ["'COP SHOW' (OFFICIAL LYRIC VIDEO)", "https://www.youtube.com/watch?v=opRcNv5Sba0", "Prosthetic Records"]],
    "Boris": [["BORIS \"PINK\"", "https://www.youtube.com/watch?v=bREC4gvH5Gw", "Boris"], ["Boris \"korosu\" (Official Music Video) 4K Up Convert", "https://www.youtube.com/watch?v=X03lokwIrGc", "Boris"], ["BORIS \"ibitsu\"", "https://www.youtube.com/watch?v=6T_mxtyPjDQ", "Boris"], ["My name is blank", "https://www.youtube.com/watch?v=yBHB3l1ZtVg", "RelapseRecords"], ["Nosferatou", "https://www.youtube.com/watch?v=pARGYDYqisU", "RelapseRecords"]],
    "Catacombs": [["Your Hell Awaits", "https://www.youtube.com/watch?v=YWWK6x4sEwQ", "CATACOMBS"], ["CATACOMBS CA || HAIR PIN TRIGGER", "https://www.youtube.com/watch?v=sQHxPK7zuTw", "CATACOMBS CA"]],
    "Cathedral": [["Hopkins (Witchfinder General)", "https://www.youtube.com/watch?v=JKV7WUM-Ots", "Earache Records"], ["Ebony Tears (Official Video) [1991]", "https://www.youtube.com/watch?v=EgbQ3oiMPPc", "Earache Records"], ["Ride (Official Video) [1993]", "https://www.youtube.com/watch?v=ROFcltshgqI", "Earache Records"], ["Ride", "https://www.youtube.com/watch?v=Q-08wmIm440", "CathedralVEVO"]],
    "Celeste": [["Strange", "https://www.youtube.com/watch?v=A1AJEv50Ld4", "Celeste"], ["Tonight Tonight", "https://www.youtube.com/watch?v=SH900hV0Xe0", "Celeste"], ["Stop This Flame", "https://www.youtube.com/watch?v=UE3sTF3oj6w", "Celeste"], ["Des Torrents De Coups", "https://www.youtube.com/watch?v=WmRIfUw1ymo", "Nuclear Blast Records"], ["Lately (Official Video) ft. Gotts Street Park", "https://www.youtube.com/watch?v=4WGHP2K5K2Q", "Celeste"]],
    "Chat Pile": [["Deep Blue (Official Music Video) **Strobe Warning**", "https://www.youtube.com/watch?v=4jMsE6KcuAg", "The Flenser and Chat Pile"], ["Masc", "https://www.youtube.com/watch?v=h8YoyzosPDw", "The Flenser and Chat Pile"], ["Shrine", "https://www.youtube.com/watch?v=xoOMJzcumaY", "The Flenser and Chat Pile"], ["Dallas Beltway", "https://www.youtube.com/watch?v=W1zvQmPGa8Q", "Chat Pile"], ["PEN I S MALL", "https://www.youtube.com/watch?v=kIfoN_Q1TIY", "The Flenser and Chat Pile"]],
    "Church of Misery": [["Brother Bishop", "https://www.youtube.com/watch?v=HYHb42yTIqo", "Metal Blade Records"], ["I, Motherfucker (Ted Bundy)", "https://www.youtube.com/watch?v=aRm_JThG35g", "Metal Blade Records"]],
    "Cirith Ungol": [["Join the Legion", "https://www.youtube.com/watch?v=arbKXu3W1v8", "Metal Blade Records"], ["Atom Smasher", "https://www.youtube.com/watch?v=lXad-fBSncE", "Metal Blade Records"], ["Brutish Manchild", "https://www.youtube.com/watch?v=fcjZzD4u170", "Metal Blade Records"], ["Velocity (S.E.P.)", "https://www.youtube.com/watch?v=bw19MabSnfs", "Metal Blade Records"]],
    "Conan": [["Foehammer (Official Video) | Napalm Records", "https://www.youtube.com/watch?v=-of5C1OHX_8", "Napalm Records"], ["Volt Thrower (Official Video) | Napalm Records", "https://www.youtube.com/watch?v=3kY8-Vhiq7w", "Napalm Records"]],
    "Confessor": [["Wig Stand", "https://www.youtube.com/watch?v=v9M9I62JNZI", "Season of Mist"], ["Sour Times (2004)", "https://www.youtube.com/watch?v=cF46oj88DwI", "Season of Mist"], ["Cross The Bar", "https://www.youtube.com/watch?v=x0SrO2o_cC0", "Season of Mist"], ["LORD by Judge Confessor", "https://www.youtube.com/watch?v=ZH6UhatX15w", "Judge Confessor"]],
    "Conjurer": [["Hang Them In Your Head", "https://www.youtube.com/watch?v=c1lpgXRi2Sc", "Nuclear Blast Records and Conjurer"], ["All Apart", "https://www.youtube.com/watch?v=Dky47KMpCWQ", "Nuclear Blast Records and Conjurer"], ["Choke", "https://www.youtube.com/watch?v=u_KCxp5CSvg", "Nuclear Blast Records and Conjurer"], ["Rot", "https://www.youtube.com/watch?v=nQy90xn-zvE", "Nuclear Blast Records and Conjurer"]],
    "Corrosion of Conformity": [["Baad Man", "https://www.youtube.com/watch?v=v2k_nwPpgtg", "Nuclear Blast Records"], ["You Or Me", "https://www.youtube.com/watch?v=E_oI4R664xo", "Nuclear Blast Records and Corrosion of Conformity"], ["Stone Breaker", "https://www.youtube.com/watch?v=gL6eHJ8texY", "Corrosion of Conformity"], ["Gimme Some Moore", "https://www.youtube.com/watch?v=01t_AchaYdM", "Nuclear Blast Records and Corrosion of Conformity"], ["The Luddite", "https://www.youtube.com/watch?v=TusKotRru_c", "Nuclear Blast Records and Corrosion of Conformity"]],
    "Crypt Sermon": [["Heavy is the Crown of Bone Official Video (Dark Descent Records 2024)", "https://www.youtube.com/watch?v=Edx1tziAbZA", "Dark Descent Records"], ["Glimmers in the Underworld (Dark Descent Records 2024)", "https://www.youtube.com/watch?v=odMeQI1qR_Q", "Dark Descent Records"], ["Thunder (Perfect Mind) (Dark Descent Records 2024)", "https://www.youtube.com/watch?v=WVXlNhCwEEs", "Dark Descent Records"], ["Only Ash and Dust (Dark Descent Records 2025)", "https://www.youtube.com/watch?v=Y3XyvoVLdhk", "Dark Descent Records"], ["Key of Solomon", "https://www.youtube.com/watch?v=xNdc8tdjWvI", "Dark Descent Records"]],
    "Cult of Luna": [["Leave Me Here", "https://www.youtube.com/watch?v=mJAcOdvln8k", "Earache Records"], ["The Watchtower", "https://www.youtube.com/watch?v=SLZKcv3xFLE", "Earache Records"], ["Back To Chapel Town", "https://www.youtube.com/watch?v=5CXiI0AnaCY", "Cult of Luna"], ["The Silent Man (A Dawn to Fear pt. 1)", "https://www.youtube.com/watch?v=P6Yd_vpek1M", "Metal Blade Records"], ["The Silent Man", "https://www.youtube.com/watch?v=XoFJA24GhfA", "Metal Blade Records"]],
    "Cultura Tres": [["The World and Its Lies [OFFICIAL VIDEO] 🇻🇪🇧🇷🇨🇴 2023", "https://www.youtube.com/watch?v=JmEBAYoUREE", "Cultura Tres"], ["The Land [OFFICIAL VIDEO] 🇻🇪🇧🇷🇨🇴 2023", "https://www.youtube.com/watch?v=6wN8N7F5fLc", "Cultura Tres"], ["Zombies [OFFICIAL VIDEO] 🇻🇪🇧🇷🇨🇴 2024", "https://www.youtube.com/watch?v=mwOC7eks0BU", "Cultura Tres"], ["Signs [OFFICIAL VIDEO] 🇻🇪🇧🇷🇨🇴 2023", "https://www.youtube.com/watch?v=-Q9Bl16ssmg", "Cultura Tres"], ["Crosses And Lines [2008 🇻🇪🇨🇴]", "https://www.youtube.com/watch?v=lOIVT5ZnT0M", "Cultura Tres"]],
    "Deinonychus": [["The Weak Have Taken The Earth", "https://www.youtube.com/watch?v=exg0dUKJDF0", "MY KINGDOM MUSIC"], ["For This I Silence You", "https://www.youtube.com/watch?v=CdYiqN1wgko", "MY KINGDOM MUSIC"]],
    "Dirge": [["Carrion Shrine", "https://www.youtube.com/watch?v=Pyvtb853_DU", "dirgeparis"]],
    "Doomocracy": [["A Taste of Absinthe (Official Video Clip)", "https://www.youtube.com/watch?v=6XAyzvUQ45E", "Doomocracy"], ["Faceless (Official Lyric Video) \"Doom Metal\"", "https://www.youtube.com/watch?v=BFzQv8_rxg8", "Doomocracy"], ["Ghosts of the Past [official lyric video]", "https://www.youtube.com/watch?v=vMB3EAU0KEo", "Doomocracy"]],
    "Dopelord": [["The Witching Hour Bell", "https://www.youtube.com/watch?v=Y7qdVmmQrUc", "Dopelord Dopelord"], ["Navigator", "https://www.youtube.com/watch?v=5rV4YXgqnVE", "Dopelord Dopelord"], ["Hail Satan", "https://www.youtube.com/watch?v=_jBlfM3nZyM", "Dopelord Dopelord"], ["Dead Inside (I & II)", "https://www.youtube.com/watch?v=TZj6JpzSZlo", "Dopelord Dopelord"], ["World Beneath Us", "https://www.youtube.com/watch?v=0txky81Byvo", "Dopelord Dopelord"]],
    "Down": [["Conjure", "https://www.youtube.com/watch?v=cC9wh_CNSY4", "DOWN"], ["Blood Oath", "https://www.youtube.com/watch?v=551y9o4NEiE", "Nuclear Blast Records"], ["They Walk The Night", "https://www.youtube.com/watch?v=Ehv6uhIGXdI", "Nuclear Blast Records"], ["The Myth", "https://www.youtube.com/watch?v=bKOyGjvCHdg", "Nuclear Blast Records"], ["Stone The Crow", "https://www.youtube.com/watch?v=Kdnki7XBzPE", "DOWN"]],
    "Draconian": [["Misanthrope River (Official Video) | Napalm Records", "https://www.youtube.com/watch?v=Nvd8IKYsZ9E", "Napalm Records and Draconian"], ["Cold Heavens (Official Video) | Napalm Records", "https://www.youtube.com/watch?v=SzKKOXVcD4Y", "Napalm Records and Draconian"], ["Sleepwalkers (Official Video) | Napalm Records", "https://www.youtube.com/watch?v=K32zXX8hP7c", "Napalm Records"], ["Stellar Tombs (Official Video) | Napalm Records", "https://www.youtube.com/watch?v=bQlboFvHGQ4", "Napalm Records"], ["The Sethian (Official Video) | Napalm Records", "https://www.youtube.com/watch?v=-phF9gy10Jk", "Napalm Records"]],
    "Elder": [["Capture/Release", "https://www.youtube.com/watch?v=Vo73AyUfVz0", "ELDER"], ["Elder Island | Purely Educational", "https://www.youtube.com/watch?v=ErOcdoarzxY", "Elder Island"], ["Elder Island | Ordinary Love", "https://www.youtube.com/watch?v=_5StdGODy38", "Elder Island"], ["Elder   Endless Return", "https://www.youtube.com/watch?v=CAQEdH_OJbg", "ELDER"], ["Through Zero", "https://www.youtube.com/watch?v=CII5XCjIL4Y", "ELDER"]],
    "Forgotten Tomb": [["Nightfloating", "https://www.youtube.com/watch?v=ma_LZgAQisg", "Agonia Records"], ["Second Chances (Official 360 VR Video)", "https://www.youtube.com/watch?v=BtxD19BMifM", "Agonia Records"], ["We Owe You Nothing", "https://www.youtube.com/watch?v=A1kSraEcGpQ", "Forgotten Tomb"], ["We Owe You Nothing (UNCENSORED)", "https://www.youtube.com/watch?v=8mwk_ZY6zKo", "Agonia Records"], ["Hurt Yourself And The Ones You Love", "https://www.youtube.com/watch?v=4J8cQF694Ts", "Forgotten Tomb"]],
    "Fudge Tunnel": [["Grey", "https://www.youtube.com/watch?v=Ne5512NS_0Q", "Earache Records"], ["Tweezers", "https://www.youtube.com/watch?v=jC_Ok67I3q8", "Earache Records"], ["Rudge With a G", "https://www.youtube.com/watch?v=cu_H1y5NGcA", "Earache Records"]],
    "Funeral": [["\"My Own Grave\"", "https://www.youtube.com/watch?v=WmFrf9uzH-0", "Season of Mist"]],
    "Gallhammer": [["World To Be Ashes", "https://www.youtube.com/watch?v=6balaHGQg38", "PeacevilleRecords"], ["Blind My Eyes (from Ruin of a Church DVD)", "https://www.youtube.com/watch?v=2fTiyOO1nZE", "PeacevilleRecords"], ["Hallucination", "https://www.youtube.com/watch?v=Hnxu9x-k_eI", "PeacevilleRecords"], ["Ruin of a Church", "https://www.youtube.com/watch?v=yYLFNZ7rK5Q", "PeacevilleRecords"]],
    "Grand Magus": [["Hammer Of The North", "https://www.youtube.com/watch?v=gGBpOZpmq1U", "Roadrunner Records"], ["Freja's Choice", "https://www.youtube.com/watch?v=_2Ita9XJICY", "Nuclear Blast Records"], ["Steel Versus Steel", "https://www.youtube.com/watch?v=fOV9ElWyMIc", "Nuclear Blast Records"], ["Untamed", "https://www.youtube.com/watch?v=PpnYolT-QXA", "Nuclear Blast Records"], ["Skybound", "https://www.youtube.com/watch?v=hdAO-UuIXBA", "Nuclear Blast Records"]],
    "Green Carnation": [["In Your Paradise", "https://www.youtube.com/watch?v=_FWGHgS6Wh8", "Season of Mist"], ["The Shores of Melancholia", "https://www.youtube.com/watch?v=X8neY4GKxzY", "Season of Mist"], ["Loneliness Untold, Loneliness Unfold", "https://www.youtube.com/watch?v=80YHWswH8k8", "Season of Mist"], ["Unconditional Artificial Chemistry", "https://www.youtube.com/watch?v=D7BdKB_VqjE", "Season of Mist"], ["Leaves of Yesteryear", "https://www.youtube.com/watch?v=X0BD5KGuZ1M", "Season of Mist"]],
    "Green Lung": [["Let The Devil In", "https://www.youtube.com/watch?v=_OhbOO2HBUw", "Nuclear Blast Records and GREEN LUNG"], ["Maxine (Witch Queen)", "https://www.youtube.com/watch?v=15cbXHjC9oM", "Nuclear Blast Records and GREEN LUNG"], ["Black Magick Radio", "https://www.youtube.com/watch?v=68hJKOiKGQo", "Nuclear Blast Records and GREEN LUNG"], ["Evil in this House", "https://www.youtube.com/watch?v=ISrZImai8cQ", "Nuclear Blast Records and GREEN LUNG"], ["Dance to the Grave", "https://www.youtube.com/watch?v=7EeepVS9OXA", "GREEN LUNG and Nuclear Blast Records"]],
    "Greenmachine": [["I'll Never Be", "https://www.youtube.com/watch?v=gHbDhKFOAcc", "GreenMachine"]],
    "Hamferð": [["Frosthvarv", "https://www.youtube.com/watch?v=_IJEP40xqSg", "Metal Blade Records"], ["Ábær", "https://www.youtube.com/watch?v=nzTXA4oEcgE", "Metal Blade Records"], ["Marrusorg", "https://www.youtube.com/watch?v=NdKuXawjPUA", "Metal Blade Records"], ["Hvölja", "https://www.youtube.com/watch?v=_givHMmibdI", "Metal Blade Records"], ["Evst", "https://www.youtube.com/watch?v=TROFEhsHDXM", "Hamferd Official"]],
    "Hangman's Chair": [["Who Wants To Die Old", "https://www.youtube.com/watch?v=aE-RXxJXSgw", "Nuclear Blast Records and Hangman's Chair"], ["Loner", "https://www.youtube.com/watch?v=AKHuh134pyQ", "Nuclear Blast Records and Hangman's Chair"], ["Kowloon Lights", "https://www.youtube.com/watch?v=b46lN5zqSjQ", "Nuclear Blast Records and Hangman's Chair"], ["The Worst is Yet To Come", "https://www.youtube.com/watch?v=m-htfV1Druo", "Nuclear Blast Records and Hangman's Chair"], ["Cold & Distant", "https://www.youtube.com/watch?v=5_Dtd49M4o0", "Nuclear Blast Records and Hangman's Chair"]],
    "High on Fire": [["Burning Down", "https://www.youtube.com/watch?v=MJ9yIWBb4pY", " High On Fire"], ["\"Rumors of War\"", "https://www.youtube.com/watch?v=89h-X-tZa_w", "RelapseRecords"], ["\"Hung, Drawn, and Quartered\"", "https://www.youtube.com/watch?v=OmsXYwrZxV8", "RelapseRecords"], ["Fertile Green", "https://www.youtube.com/watch?v=_rq9a30prJ0", " High On Fire"]],
    "Hooded Menace": [["\"Crumbling Insanity\"", "https://www.youtube.com/watch?v=R7LLqRYOPZ0", "RelapseRecords"], ["Portrait Without a Face", "https://www.youtube.com/watch?v=eylIsTVj5U0", "Season of Mist"], ["\"Those Who Absorb The Night\" (Official Music Video) 2021", "https://www.youtube.com/watch?v=jiuTCf9w-_E", "Season of Mist"]],
    "Hour of 13": [["Who's to Blame?", "https://www.youtube.com/watch?v=fDrx0DsCEH8", "Earache Records"]],
    "Inter Arma": [["Concrete Cliffs", "https://www.youtube.com/watch?v=YmMG38vfgSE", "RelapseRecords"], ["\"The Summer Drones\"", "https://www.youtube.com/watch?v=g82e8fOE3rQ", "RelapseRecords"], ["Howling Lands", "https://www.youtube.com/watch?v=HabdnpT9chA", "RelapseRecords"], ["\"The Paradise Gallows\"", "https://www.youtube.com/watch?v=z84Xkg8acS4", "RelapseRecords"], ["\"Destroyer\"", "https://www.youtube.com/watch?v=SFlnUng_274", "RelapseRecords"]],
    "Iron Monkey": [["9-13", "https://www.youtube.com/watch?v=_JH0os_xukQ", "RelapseRecords"], ["Toadcrucifier - R.I.P.PER", "https://www.youtube.com/watch?v=K2nY03dOUvg", "RelapseRecords"], ["Misanthropizer", "https://www.youtube.com/watch?v=tjH7NyKwlLM", "RelapseRecords"], ["Supagorgonizer", "https://www.youtube.com/watch?v=bXrRUAyNjDY", "Earache Records"]],
    "Isis": [["The Power Of Myself Is Moving", "https://www.youtube.com/watch?v=Mz9sSzt4yvI", "IsisVEVO"]],
    "Isole": [["The Songs of the Whales", "https://www.youtube.com/watch?v=SEyEt930Nss", "Hammerheart Records"], ["Beyond The Horizon", "https://www.youtube.com/watch?v=rCalQO4xHe4", "Hammerheart Records"], ["Written In The Sand", "https://www.youtube.com/watch?v=PycqJjlxypM", "Hammerheart Records"]],
    "Jucifer": [["She Tides The Deep", "https://www.youtube.com/watch?v=dAST8LCOfng", "JUCIFERUSA"], ["Hennin Hardine Music Video", "https://www.youtube.com/watch?v=P251GvCkX6g", "Jucifer Archive"], ["Decapitating The Regime (District of Dystopia album) Official Video", "https://www.youtube.com/watch?v=OtOVdOiTwWA", "JUCIFERUSA"]],
    "Jupiterian": [["Procession Towards the Monolith", "https://www.youtube.com/watch?v=mkWuZBT94r4", "Jupiterian Doom"]],
    "Kadavar": [["Die Baby Die", "https://www.youtube.com/watch?v=fE6AqV43bz8", "Nuclear Blast Records"], ["Come Back Life", "https://www.youtube.com/watch?v=4xgi91s7zf8", "Nuclear Blast Records"], ["LIES", "https://www.youtube.com/watch?v=14sZ4rPL1hk", "KADAVAR"], ["Doomsday Machine", "https://www.youtube.com/watch?v=L2SdzgPj3_o", "Nuclear Blast Records"], ["Last Living Dinosaur", "https://www.youtube.com/watch?v=qHqF22EQc3A", "Nuclear Blast Records"]],
    "Khanate": [["Dead", "https://www.youtube.com/watch?v=MUlcHaAaTAA", "Khanate"], ["Like A Poisoned Dog (Edit) - Official Visual", "https://www.youtube.com/watch?v=uXtakd4ulkY", "Khanate"], ["Wings From Spine", "https://www.youtube.com/watch?v=z5HCTfh4V00", "Khanate"]],
    "Khemmis": [["Living Pyre", "https://www.youtube.com/watch?v=ArXF9cAa2XA", "Nuclear Blast Records and Khemmis"], ["Invocation of the Dreamer", "https://www.youtube.com/watch?v=MYTVQUv0NEI", "Nuclear Blast Records and Khemmis"], ["Isolation", "https://www.youtube.com/watch?v=xZd2liHm8P8", "Nuclear Blast Records"], ["Beneath the Scythe", "https://www.youtube.com/watch?v=I4yT1gnNqts", "Nuclear Blast Records and Khemmis"], ["Gilded Chambers", "https://www.youtube.com/watch?v=pOwqxHd6xTE", "Nuclear Blast Records and Khemmis"]],
    "Knut": [["Over You", "https://www.youtube.com/watch?v=wu62G-0UnAI", "KNUTOFFICIAL"], ["KNUT Burn", "https://www.youtube.com/watch?v=ZoY3PI0qjzw", "KNUT"], ["Riding Home", "https://www.youtube.com/watch?v=RL_4-_oEzvQ", "KNUTOFFICIAL"], ["Seasides / official video", "https://www.youtube.com/watch?v=O6lo57CKEL8", "KNUT"]],
    "Kylesa": [["Unspoken", "https://www.youtube.com/watch?v=VlbC-hk25Aw", "Season of Mist"], ["Lost and Confused", "https://www.youtube.com/watch?v=Si1jHQbU8r0", "Season of Mist"], ["Tired Climb", "https://www.youtube.com/watch?v=M5DLnT5uobA", "Season of Mist"], ["Vulture's Landing", "https://www.youtube.com/watch?v=0xGLQLhGYAk", "Season of Mist"]],
    "KYPCK": [["1917", "https://www.youtube.com/watch?v=DGJ5yHPGRfk", "Century Media Records"]],
    "Lake of Tears": [["House Of The Setting Sun (2012) // Official Music Video // AFM Records", "https://www.youtube.com/watch?v=6eu_PVAeKEM", "AFM Records"], ["Illwill (2011) // Official Music Video // AFM Records", "https://www.youtube.com/watch?v=IN1IPeQIg6c", "AFM Records"], ["In wait and in worries (2021) // OFFICIAL LYRIC VIDEO // AFM Records", "https://www.youtube.com/watch?v=1eZ4RRtj6uw", "AFM Records"], ["At The Destination (2020) // Official Lyric Video // AFM Records", "https://www.youtube.com/watch?v=CSHwD6JFRcI", "AFM Records"]],
    "Mantar": [["Halsgericht", "https://www.youtube.com/watch?v=bn7xvOy_r7Q", "Metal Blade Records"], ["Odysseus", "https://www.youtube.com/watch?v=ImKjDr63AYE", "Metal Blade Records"], ["Cross The Cross", "https://www.youtube.com/watch?v=B-KjHGpMxag", "Nuclear Blast Records"], ["Cosmic Abortion", "https://www.youtube.com/watch?v=viXpkTRLG78", "Metal Blade Records"]],
    "Mar de Grises": [["Sleep just one dawn", "https://www.youtube.com/watch?v=ucKb3KXE8P4", "Mar de Grises"], ["Surrender to the Fall (Official Lyric Video)", "https://www.youtube.com/watch?v=l7gx40Kh2FU", "Mar de Grises"], ["The Bell and The Solar Gust", "https://www.youtube.com/watch?v=XitPSrOTZ8k", "Season of Mist"]],
    "Melvins": [["Honey Bucket", "https://www.youtube.com/watch?v=3RMmIJn_4FA", "MELVINS"], ["Revolve", "https://www.youtube.com/watch?v=19y8V_WCtTI", "MELVINS"], ["Hooch", "https://www.youtube.com/watch?v=U9LzoUxz74I", "MELVINS"], ["Queen", "https://www.youtube.com/watch?v=sgd_IjQrPv4", "MELVINS"], ["Lizzy", "https://www.youtube.com/watch?v=UmlJ0bexfDM", "MELVINS"]],
    "Memory Garden": [["The Evangelist", "https://www.youtube.com/watch?v=6mw8T9bXKTE", "Metal Blade Records"]],
    "Minotauri": [["Zvukovi", "https://www.youtube.com/watch?v=dFiBMNyNxK4", "Minotauri"], ["STANI!", "https://www.youtube.com/watch?v=EO33JWS-YDg", "Minotauri"]],
    "Minsk": [["\"White Wings\"", "https://www.youtube.com/watch?v=WCAbO7bSwBI", "RelapseRecords"]],
    "Mirror of Deception": [["\"Meander\" OFFICIAL MUSIC VIDEO", "https://www.youtube.com/watch?v=3CxvYN3-bmU", "Mirror of Deception Official"], ["\"Immortal\" Video OFFICIAL MUSIC VIDEO", "https://www.youtube.com/watch?v=_DhhxlojF6s", "Mirror of Deception Official"], ["\"At my Shore\" Video OFFICIAL MUSIC VIDEO", "https://www.youtube.com/watch?v=8kek_IbKEs0", "Mirror of Deception Official"]],
    "Mistress": [["Calling The Guards (Official Promo Video)", "https://www.youtube.com/watch?v=Jzos4Q_Bza8", "MistressRocks"]],
    "Mourning Beloveth": [["A Terrible Beauty Is Born (Official Music Video) | Death/Doom Metal", "https://www.youtube.com/watch?v=hOf24w_b7jI", "Mourning Beloveth"], ["A Terrible Beauty is Born (Alternate Colour official video)", "https://www.youtube.com/watch?v=P8eXGnLiL-o", "Mourning Beloveth"], ["Mourning Beloveth Promo", "https://www.youtube.com/watch?v=YH0mkunkvlc", "Mourning Beloveth"], ["It Almost Looked Human", "https://www.youtube.com/watch?v=isEr9hS2YSs", "Mourning Beloveth"], ["The Mountains are Mine", "https://www.youtube.com/watch?v=Kc9Qp50gkF4", "Mourning Beloveth"]],
    "Mythological Cold Towers": [["Lost Path to Ma-Noa", "https://www.youtube.com/watch?v=JNI9GP4VudQ", "Alan Hamon (Mythological Cold Towers)"], ["Mythological Cold Towers", "https://www.youtube.com/watch?v=apyC1dBZX4c", "Alan Hamon (Mythological Cold Towers)"], ["LOST PATH TO MA NOA - NEW SONG", "https://www.youtube.com/watch?v=vkTPD-dPn8c", "Alan Hamon (Mythological Cold Towers)"]],
    "Ningen-Isu": [["NINGEN ISU /  Heartless Scat", "https://www.youtube.com/watch?v=CbI79e5iZKs", "NINGEN ISU"], ["人間椅子「さらば世界」（NINGEN ISU / FAREWELL TO THE WORLD）", "https://www.youtube.com/watch?v=PAHig2tFeLw", "NINGEN ISU"], ["NINGEN ISU /Toshishun", "https://www.youtube.com/watch?v=m3Zy8eceZdU", "NINGEN ISU"], ["人間椅子「まほろば」Music Video（NINGEN ISU / Mahoroba）", "https://www.youtube.com/watch?v=-t8zBpTmIxo", "NINGEN ISU"], ["NINGEN ISU /  The Caterpillar(人間椅子 / 芋虫) | Official Art Track", "https://www.youtube.com/watch?v=-vJEMwLH-kM", "NINGEN ISU"]],
    "Novembre": [["House Of Rain - (feat. Ann-Mari Edvardsen) - Official Video (taken from Words Of Indigo)", "https://www.youtube.com/watch?v=kt9EMZk9Lg4", "PeacevilleRecords"], ["Neptunian Hearts - Official Video (taken from Words Of Indigo)", "https://www.youtube.com/watch?v=DA_xRITnPPs", "PeacevilleRecords"], ["Your Holocene - Official Video (taken from Words Of Indigo)", "https://www.youtube.com/watch?v=jvEWHrgdls4", "PeacevilleRecords"]],
    "October Tide": [["Ögonblick Av Nåd", "https://www.youtube.com/watch?v=waRKlmTk3uY", "Agonia Records"], ["Peaceful, Quiet, Safe", "https://www.youtube.com/watch?v=_SSchMYPmW0", "October Tide"], ["Reckless Abandon (Official Video 2016)", "https://www.youtube.com/watch?v=JMEzbPCkVGQ", "October Tide"], ["Unprecedented Aggression", "https://www.youtube.com/watch?v=16d0bUs1mUc", "October Tide"], ["12 Days of Rain - 2021 Version (OFFICIAL STUDIO VIDEO)", "https://www.youtube.com/watch?v=yTSA4JLSA6c", "October Tide"]],
    "Old Man Gloom": [["The Lash", "https://www.youtube.com/watch?v=tXFdZx5SJD8", "Profound Lore Records"]],
    "Om": [["OM \"State of Non-Return\"", "https://www.youtube.com/watch?v=kKqoNrZ00Bg", "Drag City and OM Band"]],
    "On Thorns I Lay": [["\"Thorns of Fire\" (Official Music Video) 2023", "https://www.youtube.com/watch?v=CNWaG6WB7uo", "Season of Mist"], ["Eternal Silence", "https://www.youtube.com/watch?v=kJRHi5KKRyc", "ON THORNS I LAY"], ["\"Fallen From Grace\" (Official Lyric Video) 2023", "https://www.youtube.com/watch?v=feNtkoQbmGE", "Season of Mist"]],
    "Orange Goblin": [["\"The Fire At The Centre Of The Earth Is Mine\"", "https://www.youtube.com/watch?v=0zfO6QQTlpk", "PeacevilleRecords"], ["\"Sabbath Hex\"", "https://www.youtube.com/watch?v=KiGIvnnejRg", "Candlelight"], ["\"Ascend The Negative\" - Official Video (taken from Science, Not Fiction)", "https://www.youtube.com/watch?v=dGmqxEjhEeY", "PeacevilleRecords"], ["\"Acid Trial\"", "https://www.youtube.com/watch?v=IEY-KSCDQNg", "Candlelight"], ["\"Red Tide Rising\"", "https://www.youtube.com/watch?v=fHskFsdfeHg", "Candlelight"]],
    "Orchid": [["Mouths Of Madness", "https://www.youtube.com/watch?v=UvtAMFhbuRA", "Nuclear Blast Records"], ["Capricorn", "https://www.youtube.com/watch?v=hTygdeTwZ9U", "OrchidSF"], ["Helicopters", "https://www.youtube.com/watch?v=R-WCNfBp3o8", "Nuclear Blast Records"], ["Wizard Of War", "https://www.youtube.com/watch?v=VA_Q8ci7bag", "Nuclear Blast Records"]],
    "Orphaned Land": [["​ Sapari (featuring Schlomit Levi; OFFICIAL VIDEO)", "https://www.youtube.com/watch?v=AbCliCQnBUo", "Century Media Records"], ["Norra El Norra", "https://www.youtube.com/watch?v=lZUcWngEtcM", "Century Media Records"], ["Brother", "https://www.youtube.com/watch?v=qsPb1-uPIic", "Century Media Records"], ["All Is One", "https://www.youtube.com/watch?v=Bds3FALcR7M", "Century Media Records"]],
    "Pallbearer": [["Endless Place", "https://www.youtube.com/watch?v=2bA3ygVT0q4", "Nuclear Blast Records"], ["Where The Light Fades", "https://www.youtube.com/watch?v=EFPSYuLd7WE", "Nuclear Blast Records"], ["Forgotten Days", "https://www.youtube.com/watch?v=OuH3pX8tqCg", "Nuclear Blast Records"], ["I Saw The End", "https://www.youtube.com/watch?v=DNl_18Kr56g", "Nuclear Blast Records"], ["Daybreak (OFFICIAL TRACK VIDEO)", "https://www.youtube.com/watch?v=I-mNpOX0nTs", "Pallbearer"]],
    "Pantheist": [["Be Here (Official videoclip)", "https://www.youtube.com/watch?v=mQekKRTflhU", "Pantheist"], ["Metanoia", "https://www.youtube.com/watch?v=RletRgxDvB8", "Pantheist"], ["First Prayer", "https://www.youtube.com/watch?v=RdNDK2a68Y0", "Pantheist"], ["Wrath", "https://www.youtube.com/watch?v=YhiBo-e5eUE", "Pantheist"]],
    "Pelican": [["\"Dead Between The Walls\" OFFICIAL VIDEO", "https://www.youtube.com/watch?v=-PqSPAV1GVM", "Pelican"], ["\"Autumn Into Summer\" OFFICIAL VIDEO", "https://www.youtube.com/watch?v=VmnW_zmIHwI", "Pelican"], ["Deny the Absolute OFFICIAL VIDEO", "https://www.youtube.com/watch?v=RQtzU1Cxc6g", "Pelican"], ["Pelican \"Lost In The Headlights\" OFFICIAL VIDEO (2023 Remaster)", "https://www.youtube.com/watch?v=nS5qZcHgUVI", "Pelican"], ["Lathe Biosas", "https://www.youtube.com/watch?v=YI092yWHwBc", "Pelican"]],
    "Penance": [["Apathy", "https://www.youtube.com/watch?v=kRnbgguElGc", "Penance"], ["Makes Me Feel", "https://www.youtube.com/watch?v=g06GzKIgusA", "PENANCE"]],
    "Primitive Man": [["Social Contract", "https://www.youtube.com/watch?v=IEmwu1jDYI0", "RelapseRecords"], ["Menacing", "https://www.youtube.com/watch?v=IRkgHA_fr2I", "RelapseRecords"], ["\"Bag Man\" (Official Music Video) - CENSORED", "https://www.youtube.com/watch?v=Apj0qSMN_gA", "RelapseRecords"], ["Victim (Official Music Video) - CENSORED", "https://www.youtube.com/watch?v=uKpf8qx52Bg", "RelapseRecords"], ["Consumption", "https://www.youtube.com/watch?v=-ax7eiVyTxg", "RelapseRecords"]],
    "Raging Speedhorn": [["Every Night's Alright For Fighting", "https://www.youtube.com/watch?v=SJyG8b2tXWw", "Raging Speedhorn Official"], ["Night Wolf", "https://www.youtube.com/watch?v=mCu7ylblNHc", "Spinefarm"], ["Comin' In Hard", "https://www.youtube.com/watch?v=IKdFashkO9g", "Raging Speedhorn Official"], ["Raging Speedhorn 'Spitfire'", "https://www.youtube.com/watch?v=-aEuNrmjcZQ", "Raging Speedhorn Official"], ["Raging Speedhorn 'Hard To Kill'", "https://www.youtube.com/watch?v=BjoEr-3fMnw", "Raging Speedhorn Official"]],
    "Ramesses": [["HANA x RAMESSES REEZY | Ananthaye අනන්තයේ  | Official Music Video", "https://www.youtube.com/watch?v=tRHWJF3Xpnk", "HANA and Ramesses Reezy"], ["Ramesses Vs Xodus   Official Video", "https://www.youtube.com/watch?v=K0ymlyLVayY", "Ramesses"]],
    "Red Fang": [["\"Wires\"", "https://www.youtube.com/watch?v=WQPfQvLIseA", "RelapseRecords"], ["\"Prehistoric Dog\"", "https://www.youtube.com/watch?v=VufilzHKTqk", "RelapseRecords"], ["Why", "https://www.youtube.com/watch?v=e8m8OD_xVAI", "RelapseRecords"], ["Blood Like Cream", "https://www.youtube.com/watch?v=elfuaxHQWlQ", "Red Fang"], ["\"Hank Is Dead\"", "https://www.youtube.com/watch?v=UgV7hnjoyt0", "RelapseRecords"]],
    "Rigor Sardonicous": [["Commandment", "https://www.youtube.com/watch?v=I74JpT34_hI", "Rigor Sardonicous"], ["Voluntatem Dei", "https://www.youtube.com/watch?v=O-cLiqaSByA", "Rigor Sardonicous"], ["With God's Love", "https://www.youtube.com/watch?v=H9S8jAcRde4", "Rigor Sardonicous"], ["Death Cult", "https://www.youtube.com/watch?v=lq2Q2xbfZZs", "Rigor Sardonicous"], ["excerpt Actus Tragicus (1:45 ) - New Album Out Now 2026", "https://www.youtube.com/watch?v=uxKxz1XVK9c", "Rigor Sardonicous"]],
    "Runemagick": [["Archaic Magick (After The Red Sun)", "https://www.youtube.com/watch?v=R1IA_fgO11A", "Hammerheart Records"], ["The Nocturnal Vigil (Official Lyric Video)", "https://www.youtube.com/watch?v=6rY5CfB6uqM", "Hammerheart Records"]],
    "Rwake": [["\"Leviticus\"", "https://www.youtube.com/watch?v=BnsjYTw9j6s", "RelapseRecords"], ["You Swore We'd Always Be Together (Official Visualizer)", "https://www.youtube.com/watch?v=U5sn0eEy_t8", "RelapseRecords"]],
    "Sahg": [["Mortify", "https://www.youtube.com/watch?v=xeVBiGWbrYg", "Sahg"], ["Slip Off the Edge of the Universe", "https://www.youtube.com/watch?v=b-CF7vfXy2U", "Metal Blade Records"], ["Black Unicorn", "https://www.youtube.com/watch?v=62INfm-Xjeg", "Sahg"], ["Godless Faith", "https://www.youtube.com/watch?v=r_XMkqKC7jk", "Sahg"], ["Sanctimony", "https://www.youtube.com/watch?v=Kp1O9C_JnPM", "Sahg"]],
    "Shape of Despair": [["The Distant Dream Of Life", "https://www.youtube.com/watch?v=jUyk1R1gI5M", "Season of Mist"], ["Monotony Fields", "https://www.youtube.com/watch?v=dgfpQ39um2A", "Season of Mist"], ["Descending Inner Night", "https://www.youtube.com/watch?v=8bo7cysr6Lg", "Season of Mist"]],
    "Sheavy": [["sHEAVY What's up Mr.Zero", "https://www.youtube.com/watch?v=rAQK_mIkvIw", "sHEAVY"]],
    "Silent Stream of Godless Elegy": [["Lovin' On The Earth", "https://www.youtube.com/watch?v=rDADHkyDes4", "Silent Stream Of Godless Elegy"], ["Osamělí", "https://www.youtube.com/watch?v=_LNwDs8Mlwo", "Silent Stream Of Godless Elegy"], ["Garden", "https://www.youtube.com/watch?v=xC-vInqNQlE", "Silent Stream Of Godless Elegy"]],
    "Soilent Green": [["Antioxidant", "https://www.youtube.com/watch?v=AxcaIKMAJ3Y", "Metal Blade Records"], ["\"Leaves of Three\" (Official HD Music Video)", "https://www.youtube.com/watch?v=47kcWvvF5jo", "RelapseRecords"], ["Mental Acupuncture", "https://www.youtube.com/watch?v=3KoF4iafqCs", "Metal Blade Records"]],
    "Solace": [["Spiral Will", "https://www.youtube.com/watch?v=fM4SSefJ2jA", "Magnetic Eye Records"], ["I’ll Start ft. emawk Official Music Video", "https://www.youtube.com/watch?v=nu93b-AeoJ0", "Solace"], ["Watch the Quantum Of Solace Music Video \"Another Way To Die\" featuring Alicia Keys and Jack White", "https://www.youtube.com/watch?v=suXkdsftsVU", "QuantumOfSolace"], ["Inside Out (Official Lyric Video)", "https://www.youtube.com/watch?v=_iTQHLFTAA8", "Solace Music"]],
    "Sorcerer": [["The Dark Tower of the Sorcerer", "https://www.youtube.com/watch?v=ZxAJ6i_jKkY", "Metal Blade Records"], ["Dance With The Devil", "https://www.youtube.com/watch?v=qDOsaEIkRzU", "Metal Blade Records"], ["The Hammer of Witches", "https://www.youtube.com/watch?v=fp7IfOa_2Zc", "Metal Blade Records"], ["Lamenting of The Innocent", "https://www.youtube.com/watch?v=XoA9-85l7-w", "Metal Blade Records"], ["Morning Star", "https://www.youtube.com/watch?v=u_ottXoptV4", "Metal Blade Records"]],
    "Spirit Adrift": [["Barn Burner", "https://www.youtube.com/watch?v=pMPPMhRHtag", "Century Media Records"], ["Screaming from Beyond", "https://www.youtube.com/watch?v=yshT8qoLZwM", "Century Media Records"], ["Battle High", "https://www.youtube.com/watch?v=wQAoXtpJeQI", "Century Media Records"], ["Wake Up", "https://www.youtube.com/watch?v=BZXmz6oY3T8", "Century Media Records"], ["Hanged Man's Revenge", "https://www.youtube.com/watch?v=15mwMqpV3Ho", "Century Media Records"]],
    "Stoned Jesus": [["Here Come The Robots", "https://www.youtube.com/watch?v=63NdYQngxgs", "Stoned Jesus"], ["Shadowland", "https://www.youtube.com/watch?v=emSKuyFCmso", "Season of Mist"], ["Velvet", "https://www.youtube.com/watch?v=1OqTG9Ww7HM", "Season of Mist and Stoned Jesus"], ["Thessalia (Official Video) | Napalm Records", "https://www.youtube.com/watch?v=XhzOhK9J6EY", "Napalm Records"], ["Under the Skin", "https://www.youtube.com/watch?v=LS0nqds0J6Q", "Season of Mist and Stoned Jesus"]],
    "SubRosa": [["NO COMPLY", "https://www.youtube.com/watch?v=iPZdb35oui4", "Subrosa Music"], ["GALAXY", "https://www.youtube.com/watch?v=ga74Hs0Dtr8", "Subrosa Music"], ["Senseless Place", "https://www.youtube.com/watch?v=tbkkNZrKpTQ", "SubrosaMusicUk"]],
    "Sumac": [["Blight's End Angel", "https://www.youtube.com/watch?v=N0TtXIE6tGA", "Profound Lore Records"], ["Yma Sumac sings Queen of the Night and Clair de Lune", "https://www.youtube.com/watch?v=KOCr6nGxf2s", "Official Yma Sumac"]],
    "Sunn O)))": [["It Took the Night to Believe", "https://www.youtube.com/watch?v=uTVNJWThv38", "sunn O))) Band Official "], ["Candle Goat", "https://www.youtube.com/watch?v=a9FwrBD9TSU", "sunn O))) Band Official "], ["Orthodox Caveman", "https://www.youtube.com/watch?v=PINKOfupKRM", "sunn O))) Band Official "]],
    "Sólstafir": [["Fjara", "https://www.youtube.com/watch?v=A6j7mUxGz20", "Season of Mist"], ["Lágnætti", "https://www.youtube.com/watch?v=R8n8Uy5KmvU", "Season of Mist and Sólstafir "], ["Hula", "https://www.youtube.com/watch?v=4nkljmJVLxg", "Season of Mist and Sólstafir "], ["Hin Helga Kvöl", "https://www.youtube.com/watch?v=s6qKV8s9-BA", "Century Media Records and Sólstafir "], ["Her fall from Grace", "https://www.youtube.com/watch?v=NkZH0sCWGK8", "Season of Mist and Sólstafir "]],
    "The Foreshadowing": [["The Wave Is On The Right Side", "https://www.youtube.com/watch?v=JKB6WighYhg", "Lifeforce Records and THE FORESHADOWING"], ["Even If Some Day", "https://www.youtube.com/watch?v=z2xAX9TpZrQ", "Lifeforce Records and THE FORESHADOWING"], ["The Forsaken Son", "https://www.youtube.com/watch?v=8ufgVT92HPc", "Metal Blade Records"]],
    "The Gates of Slumber": [["The Gates of Slumber \"Full Moon Fever\" Official Lyric Video", "https://www.youtube.com/watch?v=fN6agEmq7pw", "The Gates of Slumber Official"]],
    "The Obsessed": [["\"Sacred\"", "https://www.youtube.com/watch?v=OYHayc_mcsw", "RelapseRecords"], ["Streetside", "https://www.youtube.com/watch?v=H-5eyVeEbhk", "TheObsessedVEVO"]],
    "The Ocean Collective": [["The Ocean \"Bathyalpelagic II: The Wish in Dreams\"", "https://www.youtube.com/watch?v=iZ83joKMyUs", "The Ocean Collective"]],
    "The Prophecy": [["Laglwar | Official Music Video", "https://www.youtube.com/watch?v=D1EXLSeSQ0I", "The Prophecy"], ["Respe", "https://www.youtube.com/watch?v=Puo5CnSvK78", "The Prophecy"], ["Jah'O | Official Video", "https://www.youtube.com/watch?v=HNxIqlixGgI", "The Prophecy"]],
    "The Sword": [["How Heavy This Axe", "https://www.youtube.com/watch?v=m9KbmRTgigQ", "The Sword"], ["Winter's Wolves", "https://www.youtube.com/watch?v=NYCreOzCxP8", "The Sword"], ["Freya", "https://www.youtube.com/watch?v=5uLqJxQgJfQ", "The Sword"], ["Tres Brujas", "https://www.youtube.com/watch?v=Hk9uevsHvAE", "The Sword"], ["Maiden, Mother & Crone", "https://www.youtube.com/watch?v=iL7ndxWgW5A", "The Sword"]],
    "Thou": [["Into the Marshlands", "https://www.youtube.com/watch?v=qExHr16RFU0", "THOU"], ["Unbidden Guest (Official Visualizer)", "https://www.youtube.com/watch?v=5Ud1PECpSnk", "THOU"]],
    "Thrones": [["Opening Credits | Game of Thrones | Season 8 (HBO)", "https://www.youtube.com/watch?v=TZE9gVF1QbA", "GameofThrones"], ["Official Opening Credits: Game of Thrones (HBO)", "https://www.youtube.com/watch?v=s7L2PVdrb_8", "GameofThrones"]],
    "Torche": [["UFO", "https://www.youtube.com/watch?v=VoXSSx9Pklw", "Hydra Head Records"], ["Healer", "https://www.youtube.com/watch?v=8SHjGLDY3ws", "torcheband"], ["Admission", "https://www.youtube.com/watch?v=9dc0n5UkMOI", "RelapseRecords"], ["\"Annihilation Affair\"", "https://www.youtube.com/watch?v=lWt7V-E9S7U", "torchetv"], ["Across The Shields", "https://www.youtube.com/watch?v=ZDjAVd2D0WI", "torcheband"]],
    "Triptykon": [["Aurorae", "https://www.youtube.com/watch?v=NmyWeOvF_Sg", "Century Media Records"], ["Tree Of Suffocating Souls", "https://www.youtube.com/watch?v=oMamBKqz_8U", "Century Media Records"], ["Shatter", "https://www.youtube.com/watch?v=xrRi25jZRFY", "Century Media Records"], ["In Shrouds Decayed (Album Track)", "https://www.youtube.com/watch?v=sbgas6GXR88", "Century Media Records"]],
    "Uncle Acid & the Deadbeats": [["UNCLE ACID & THE DEADBEATS  Mind Crawler OFFICIAL VIDEO", "https://www.youtube.com/watch?v=MW_GWB9VQCc", "Rise Above Records"], ["I'll Cut You Down", "https://www.youtube.com/watch?v=kSpsffboOAc", "Metal Blade Records"], ["Shockwave City (OFFICIAL PROMO)", "https://www.youtube.com/watch?v=wz9aqHp6mXQ", "Rise Above Records"]],
    "Unearthly Trance": [["\"Permanent Ice\"", "https://www.youtube.com/watch?v=OF7utwNdvaY", "RelapseRecords"], ["\"Into The Spiral\"", "https://www.youtube.com/watch?v=MopS1P5orbk", "RelapseRecords"], ["\"The Horsemen Arrive In The Night\"", "https://www.youtube.com/watch?v=u8-E0n3DJHg", "RelapseRecords"], ["\"Dream State Arsenal\" (Official Track)", "https://www.youtube.com/watch?v=UqVMYuMVbSs", "RelapseRecords"]],
    "Unorthodox": [["Guaranteed", "https://www.youtube.com/watch?v=bbHKqtgN4-E", "Unorthodox"], ["Changed Up", "https://www.youtube.com/watch?v=afRueu3OJIA", "Unorthodox"]],
    "Valhall": [["STORM-CROWNED ⚡👑 | Valhalla Ragnarok | Epic Viking Metal | Official Music Video", "https://www.youtube.com/watch?v=mEz4Je6nk0E", "Valhalla Ragnarok and Ingrid Eiriksen"], ["Valhallar Kall || North on Fire", "https://www.youtube.com/watch?v=v2mHdHTd3Gk", "Valhallar Kall"], ["Valhallar Kall | Hear the Iron Sing", "https://www.youtube.com/watch?v=3hAVA0AObhs", "Valhallar Kall"]],
    "Valkyrie": [["ASTRID VALKYRIE- Mørk Pels (Official Music Video) | Viking Music", "https://www.youtube.com/watch?v=M2YJvv_lB38", "ValkyrieLiveOfficial"], ["My Way", "https://www.youtube.com/watch?v=u9RmmADF9-g", "Valkyrie"], ["PHOENIX VALKYRIES: THE SERPENT'S EMBRACE (Official Music Video)  Subtitles  Multiple Languages", "https://www.youtube.com/watch?v=OgEuDvw65Wg", "Phoenix Valkyries"]],
    "Veni Domine": [["Veni Domine   Fall babylon fall   04   Wisdom calls", "https://www.youtube.com/watch?v=kSq0G2XM9H0", "Veni Domine"], ["Veni Domine The meeting.mpg", "https://www.youtube.com/watch?v=kdvy1qHa0Lw", "Veni Domine"], ["Veni Domine \"The meeting\" Bobfest 2024", "https://www.youtube.com/watch?v=MkOG-67Y4eM", "Veni Domine"]],
    "Virgin Black": [["Our Wings Are Burning", "https://www.youtube.com/watch?v=CSTTJsKYuNc", "VIRGIN BLACK official"], ["Walk Without Limbs", "https://www.youtube.com/watch?v=dAtbpQGOe7k", "VIRGIN BLACK official"]],
    "Weedeater": [["Jason...The Dragon", "https://www.youtube.com/watch?v=Kh-1gDuCPbY", "Season of Mist"], ["Gimme Back My Bullets", "https://www.youtube.com/watch?v=qZp0Zdg2HNg", "Season of Mist"], ["Monkey Junction", "https://www.youtube.com/watch?v=v0UqNP9mqdk", "Season of Mist"]],
    "Will Haven": [["Saga", "https://www.youtube.com/watch?v=u5hBomilBu8", "Will Haven"], ["Fresno", "https://www.youtube.com/watch?v=MSxNlab2T4o", "Will Haven"], ["BATS", "https://www.youtube.com/watch?v=wKxymX9Ax00", "Will Haven"], ["Subtitles", "https://www.youtube.com/watch?v=DFPdd9tnYC0", "Will Haven"], ["I've Seen My Fate", "https://www.youtube.com/watch?v=ftD29o4djn4", "Will Haven"]],
    "Windhand": [["First To Die", "https://www.youtube.com/watch?v=LiuoYhQd6Pc", "RelapseRecords"], ["\"Orchard\"", "https://www.youtube.com/watch?v=ziZ9w5OiyKo", "RelapseRecords"], ["\"Crypt Key\"", "https://www.youtube.com/watch?v=41PSZRxcOSs", "RelapseRecords"], ["Red Cloud", "https://www.youtube.com/watch?v=_yGIHZoiV5Q", "RelapseRecords"], ["\"Two Urns\"", "https://www.youtube.com/watch?v=Egqch9IzFWc", "RelapseRecords"]],
    "Witchcraft": [["Chylde of Fire", "https://www.youtube.com/watch?v=BT59QQwWWMg", "Witchcraft"], ["The Outcast (OFFICIAL TRACK)", "https://www.youtube.com/watch?v=uLNkCmsdKV8", "Nuclear Blast Records"]],
    "Woods of Ypres": [["I Was Buried in Mount Pleasant Cemetery", "https://www.youtube.com/watch?v=T9TvcAMENJE", "Earache Records"]],
    "Year of No Light": [["Réalgar", "https://www.youtube.com/watch?v=mjbZJLA4LaM", "Pelagic Records"], ["Alètheia", "https://www.youtube.com/watch?v=dEtpY_ZL5l4", "Pelagic Records"]],
    "Yob": [["Original Face (Official 4K Music Video)", "https://www.youtube.com/watch?v=2hUM3gEg2Uk", "RelapseRecords"], ["HIMALAYAN", "https://www.youtube.com/watch?v=Qb7EeFJWFkM", "MF YOB"]],
    "Zoroaster": [["bullwhip", "https://www.youtube.com/watch?v=Q3N4fFMKD10", "zoroasterband"]]
  };
  /* Bandas pesquisadas no YouTube sem 3 videoclipes em canais oficiais
     da banda ou da gravadora: a ficha explica isso e nenhum link não
     oficial é incluído. */
  var CLIPS_NONE = {
    "Exciter": 1, "Razor": 1, "Obliveon": 1, "Slaughter": 1,
    "Piledriver": 1, "Beyond Possession": 1, "Violator": 1,
    "Ratos de Porão": 1, "Wrust": 1, "Mortal Sin": 1, "Cromok": 1,
    "Impiety": 1, "Agro": 1,
    /* Death metal pesquisado sem 3 videoclipes oficiais */
    "Atheist": 1, "Death": 1, "Possessed": 1, "Gorguts": 1, "Cenotaph": 1, "Headhunter D.C.": 1, "Mystifier": 1, "Mortem": 1, "Atomic Aggressor": 1, "Grave": 1, "Bolt Thrower": 1, "Necrophagist": 1, "Coffins": 1, "Disembowelment": 1,
    /* Novos gêneros pesquisados sem 3 videoclipes oficiais */
    "Mgła": 1, "Amen Corner": 1, "Pentagram": 1, "Trouble": 1, "Esoteric": 1, "Evoken": 1, "Sleep": 1, "Kyuss": 1, "Stress": 1, "Viper": 1, "Agent Steel": 1, "Ranger": 1, "Terrorizer": 1, "Nasum": 1, "Moonsorrow": 1, "Tristania": 1,
    /* Expansão Death Metal pesquisada sem 3 videoclipes oficiais */
    "Abominable Putridity": 1, "Abominator": 1, "Abramelin": 1, "Aeternus": 1, "Anal Vomit": 1, "Anata": 1, "Angelcorpse": 1, "Antropofagus": 1, "Brodequin": 1, "Brutality": 1, "Bölzer": 1, "Capharnaum": 1, "Carbonized": 1, "Cerebral Bore": 1, "Comecon": 1, "Crescent": 1, "Dead Congregation": 1, "Death Breath": 1, "Deivos": 1, "Dementor": 1, "Demigod": 1, "Demilich": 1, "Depresy": 1, "Desecration": 1, "Desultory": 1, "Diabolic": 1, "Dies Irae": 1, "Disgorge": 1, "Dusk": 1, "Goat Semen": 1, "God Macabre": 1, "Goreaphobia": 1, "Gorgasm": 1, "Hadez": 1, "Immortal Bird": 1, "Imperious Malevolence": 1, "Iniquity": 1, "Insision": 1, "Intestine Baalism": 1, "Inveracity": 1, "Lacerated and Carbonized": 1, "Lost Soul": 1, "Malignancy": 1, "Man Must Die": 1, "Mental Horror": 1, "Morpheus Descends": 1, "Necrophagia": 1, "Necrot": 1, "Nephasth": 1, "Nocturnus": 1, "Obscenity": 1, "Order from Chaos": 1, "Overthrust": 1, "Paganizer": 1, "Panzerchrist": 1, "Pathogen": 1, "Pavor": 1, "Pissgrave": 1, "Putridity": 1, "Pyrrhon": 1, "Queiron": 1, "Repugnant": 1, "Ribspreader": 1, "Sadistik Exekution": 1, "Seance": 1, "Severe Dementia": 1, "Spawn of Possession": 1, "Teitanblood": 1, "Terrordrome": 1, "The Faceless": 1, "Tomb Mold": 1, "Torture Killer": 1, "Trauma": 1, "Vastum": 1, "Visceral Bleeding": 1, "Vital Remains": 1, "Zyklon": 1,
    /* Expansão Doom Metal pesquisada sem 3 videoclipes oficiais */
    "16": 1, "40 Watt Sun": 1, "Acid King": 1, "Acrimony": 1, "Against Nature": 1, "Agrimonia": 1, "Ancestors": 1, "Ashen Mortality": 1, "Ashes You Leave": 1, "Atlantean Kodex": 1, "Bedemon": 1, "Bell Witch": 1, "Belzebong": 1, "Big Business": 1, "Bison B.C.": 1, "Body Void": 1, "Bongripper": 1, "Bongzilla": 1, "Burning Witch": 1, "Buzzov*en": 1, "Capilla Ardiente": 1, "Catacombs": 1, "Cavity": 1, "Celestiial": 1, "Cemetery of Scream": 1, "Church of Misery": 1, "Conan": 1, "Corrupted": 1, "Cough": 1, "Count Raven": 1, "Cryptal Darkness": 1, "Daylight Dies": 1, "Deinonychus": 1, "Depressed Mode": 1, "Dirge": 1, "Dolorian": 1, "Doomsword": 1, "Dystopia": 1, "Earth": 1, "Eternal Elysium": 1, "Faith": 1, "Fall of the Idols": 1, "Floor": 1, "Funeral": 1, "Goatlord": 1, "Goatsnake": 1, "Greenmachine": 1, "Grief": 1, "Harvey Milk": 1, "Hour of 13": 1, "Internal Void": 1, "Iron Man": 1, "Isis": 1, "Jesu": 1, "Jex Thoth": 1, "Jupiterian": 1, "Krux": 1, "KYPCK": 1, "Longing for Dawn": 1, "Lord Vicar": 1, "Los Natas": 1, "Lycus": 1, "Mael Mórdha": 1, "Memento Mori": 1, "Memory Garden": 1, "Mindrot": 1, "Minotauri": 1, "Minsk": 1, "Mistress": 1, "Monumentum": 1, "Morgion": 1, "Morphia": 1, "Moss": 1, "Mournful Congregation": 1, "My Shameful": 1, "Nortt": 1, "Novembers Doom": 1, "Officium Triste": 1, "Old Man Gloom": 1, "Om": 1, "Ophthalamia": 1, "Orodruin": 1, "Pagan Altar": 1, "Paramaecium": 1, "Penance": 1, "Place of Skulls": 1, "Pod People": 1, "Poema Arcanus": 1, "Ramesses": 1, "Rapture": 1, "Reido": 1, "Revelation": 1, "Reverend Bizarre": 1, "Runemagick": 1, "Rwake": 1, "Salem": 1, "Saturndust": 1, "Saturnus": 1, "Sheavy": 1, "Solitude Aeturnus": 1, "Sons of Otis": 1, "Spirit Caravan": 1, "Spiritus Mortis": 1, "Stabat Mater": 1, "Sumac": 1, "The 3rd and the Mortal": 1, "The Body": 1, "The Funeral Orchestra": 1, "The Gates of Slumber": 1, "The Hidden Hand": 1, "The Obsessed": 1, "The Ocean Collective": 1, "Thergothon": 1, "Thou": 1, "Thrones": 1, "Thunderstorm": 1, "Tristitia": 1, "Uaral": 1, "Unholy": 1, "Unorthodox": 1, "Virgin Black": 1, "Warning": 1, "Winter": 1, "Witch": 1, "Witchcraft": 1, "Witchfinder General": 1, "Woods of Ypres": 1, "Wreck of the Hesperus": 1, "Wretched": 1, "Year of No Light": 1, "Yearning": 1, "Yob": 1, "Zoroaster": 1
  };

  /* Fontes de áudio das tracklists: cada faixa com botão de play no
     index.html (data-band/data-album/data-title) encontra aqui o item e o
     arquivo .mp3 correspondentes no Archive.org. O player monta a URL
     https://archive.org/download/<item>/<arquivo>. */
  var FAIXAS = [
        /* Metallica — Master of Puppets (1986) */
        {"banda": "Metallica", "album": "Master of Puppets (1986)", "titulo": "Battery", "item": "master-of-puppets_202509", "arquivo": "01.-Battery.mp3"},
        {"banda": "Metallica", "album": "Master of Puppets (1986)", "titulo": "Master of Puppets", "item": "master-of-puppets_202509", "arquivo": "02.-Master Of Puppets.mp3"},
        {"banda": "Metallica", "album": "Master of Puppets (1986)", "titulo": "The Thing That Should Not Be", "item": "master-of-puppets_202509", "arquivo": "03.-The Thing That Should Not Be.mp3"},
        {"banda": "Metallica", "album": "Master of Puppets (1986)", "titulo": "Welcome Home (Sanitarium)", "item": "master-of-puppets_202509", "arquivo": "04.-Welcome Home (Sanitarium).mp3"},
        {"banda": "Metallica", "album": "Master of Puppets (1986)", "titulo": "Disposable Heroes", "item": "master-of-puppets_202509", "arquivo": "05.-Disposable Heroes.mp3"},
        {"banda": "Metallica", "album": "Master of Puppets (1986)", "titulo": "Leper Messiah", "item": "master-of-puppets_202509", "arquivo": "06.-Leper Messiah.mp3"},
        {"banda": "Metallica", "album": "Master of Puppets (1986)", "titulo": "Orion", "item": "master-of-puppets_202509", "arquivo": "07.-Orion (Instrumental).mp3"},
        {"banda": "Metallica", "album": "Master of Puppets (1986)", "titulo": "Damage, Inc.", "item": "master-of-puppets_202509", "arquivo": "08.-Damage, Inc..mp3"},
        /* Megadeth — Rust in Peace (1990) */
        {"banda": "Megadeth", "album": "Rust in Peace (1990)", "titulo": "Holy Wars... The Punishment Due", "item": "1990-rust-in-peace-megadeth", "arquivo": "01-Holy Wars...The Punishment.mp3"},
        {"banda": "Megadeth", "album": "Rust in Peace (1990)", "titulo": "Hangar 18", "item": "1990-rust-in-peace-megadeth", "arquivo": "02-Hangar 18.mp3"},
        {"banda": "Megadeth", "album": "Rust in Peace (1990)", "titulo": "Take No Prisoners", "item": "1990-rust-in-peace-megadeth", "arquivo": "03-Take No Prisoners.mp3"},
        {"banda": "Megadeth", "album": "Rust in Peace (1990)", "titulo": "Five Magics", "item": "1990-rust-in-peace-megadeth", "arquivo": "04-Five Magics.mp3"},
        {"banda": "Megadeth", "album": "Rust in Peace (1990)", "titulo": "Poison Was the Cure", "item": "1990-rust-in-peace-megadeth", "arquivo": "05-Poison Was The Cure.mp3"},
        {"banda": "Megadeth", "album": "Rust in Peace (1990)", "titulo": "Lucretia", "item": "1990-rust-in-peace-megadeth", "arquivo": "06-Lucretia.mp3"},
        {"banda": "Megadeth", "album": "Rust in Peace (1990)", "titulo": "Tornado of Souls", "item": "1990-rust-in-peace-megadeth", "arquivo": "07-Tornado Of Souls.mp3"},
        {"banda": "Megadeth", "album": "Rust in Peace (1990)", "titulo": "Dawn Patrol", "item": "1990-rust-in-peace-megadeth", "arquivo": "08-Dawn Patrol.mp3"},
        {"banda": "Megadeth", "album": "Rust in Peace (1990)", "titulo": "Rust in Peace... Polaris", "item": "1990-rust-in-peace-megadeth", "arquivo": "09-Rust In Peace...Polaris.mp3"},
        /* Megadeth — Peace Sells... but Who's Buying? (1986) */
        {"banda": "Megadeth", "album": "Peace Sells... but Who's Buying? (1986)", "titulo": "Wake Up Dead", "item": "05-megadeth-good-mourning-black-friday-remastered-explicit", "arquivo": "[E] Peace Sells... But Who's Buying- [77622277] [1986]/01 - Megadeth - Wake Up Dead.mp3"},
        {"banda": "Megadeth", "album": "Peace Sells... but Who's Buying? (1986)", "titulo": "The Conjuring", "item": "05-megadeth-good-mourning-black-friday-remastered-explicit", "arquivo": "[E] Peace Sells... But Who's Buying- [77622277] [1986]/02 - Megadeth - The Conjuring(Explicit).mp3"},
        {"banda": "Megadeth", "album": "Peace Sells... but Who's Buying? (1986)", "titulo": "Peace Sells", "item": "05-megadeth-good-mourning-black-friday-remastered-explicit", "arquivo": "[E] Peace Sells... But Who's Buying- [77622277] [1986]/03 - Megadeth - Peace Sells.mp3"},
        {"banda": "Megadeth", "album": "Peace Sells... but Who's Buying? (1986)", "titulo": "Devil's Island", "item": "05-megadeth-good-mourning-black-friday-remastered-explicit", "arquivo": "[E] Peace Sells... But Who's Buying- [77622277] [1986]/04 - Megadeth - Devils Island(Explicit).mp3"},
        {"banda": "Megadeth", "album": "Peace Sells... but Who's Buying? (1986)", "titulo": "Good Mourning / Black Friday", "item": "05-megadeth-good-mourning-black-friday-remastered-explicit", "arquivo": "[E] Peace Sells... But Who's Buying- [77622277] [1986]/05 - Megadeth - Good Mourning - Black Friday (Remastered)(Explicit).mp3"},
        {"banda": "Megadeth", "album": "Peace Sells... but Who's Buying? (1986)", "titulo": "Bad Omen", "item": "05-megadeth-good-mourning-black-friday-remastered-explicit", "arquivo": "[E] Peace Sells... But Who's Buying- [77622277] [1986]/06 - Megadeth - Bad Omen(Explicit).mp3"},
        {"banda": "Megadeth", "album": "Peace Sells... but Who's Buying? (1986)", "titulo": "I Ain't Superstitious", "item": "05-megadeth-good-mourning-black-friday-remastered-explicit", "arquivo": "[E] Peace Sells... But Who's Buying- [77622277] [1986]/07 - Megadeth - I Ain't Superstitious (Remastered)(Explicit).mp3"},
        {"banda": "Megadeth", "album": "Peace Sells... but Who's Buying? (1986)", "titulo": "My Last Words", "item": "05-megadeth-good-mourning-black-friday-remastered-explicit", "arquivo": "[E] Peace Sells... But Who's Buying- [77622277] [1986]/08 - Megadeth - My Last Words(Explicit).mp3"},
        /* Anthrax — Among the Living (1987) */
        {"banda": "Anthrax", "album": "Among the Living (1987)", "titulo": "Among the Living", "item": "08-anthrax-medley-a.-d.-i.-horror-of-it-all", "arquivo": "01 - ANTHRAX - Among The Living.mp3"},
        {"banda": "Anthrax", "album": "Among the Living (1987)", "titulo": "Caught in a Mosh", "item": "08-anthrax-medley-a.-d.-i.-horror-of-it-all", "arquivo": "02 - ANTHRAX - Caught In A Mosh.mp3"},
        {"banda": "Anthrax", "album": "Among the Living (1987)", "titulo": "I Am the Law", "item": "08-anthrax-medley-a.-d.-i.-horror-of-it-all", "arquivo": "03 - ANTHRAX - I Am The Law.mp3"},
        {"banda": "Anthrax", "album": "Among the Living (1987)", "titulo": "Efilnikufesin (N.F.L.)", "item": "08-anthrax-medley-a.-d.-i.-horror-of-it-all", "arquivo": "04 - ANTHRAX - Efilnikufesin (N.F.L.).mp3"},
        {"banda": "Anthrax", "album": "Among the Living (1987)", "titulo": "A Skeleton in the Closet", "item": "08-anthrax-medley-a.-d.-i.-horror-of-it-all", "arquivo": "05 - ANTHRAX - A Skeleton In The Closet.mp3"},
        {"banda": "Anthrax", "album": "Among the Living (1987)", "titulo": "Indians", "item": "08-anthrax-medley-a.-d.-i.-horror-of-it-all", "arquivo": "06 - ANTHRAX - Indians.mp3"},
        {"banda": "Anthrax", "album": "Among the Living (1987)", "titulo": "One World", "item": "08-anthrax-medley-a.-d.-i.-horror-of-it-all", "arquivo": "07 - ANTHRAX - One World.mp3"},
        {"banda": "Anthrax", "album": "Among the Living (1987)", "titulo": "A.D.I. / Horror of It All", "item": "08-anthrax-medley-a.-d.-i.-horror-of-it-all", "arquivo": "08 - ANTHRAX - Medley_ A.D.I. _ Horror Of It All.mp3"},
        {"banda": "Anthrax", "album": "Among the Living (1987)", "titulo": "Imitation of Life", "item": "08-anthrax-medley-a.-d.-i.-horror-of-it-all", "arquivo": "09 - ANTHRAX - Imitation Of Life.mp3"},
        /* Anthrax — Persistence of Time (1990) */
        {"banda": "Anthrax", "album": "Persistence of Time (1990)", "titulo": "Time", "item": "2.-blood", "arquivo": "1. Time.mp3"},
        {"banda": "Anthrax", "album": "Persistence of Time (1990)", "titulo": "Blood", "item": "2.-blood", "arquivo": "2. Blood.mp3"},
        {"banda": "Anthrax", "album": "Persistence of Time (1990)", "titulo": "Keep It in the Family", "item": "2.-blood", "arquivo": "3. Keep It In The Family.mp3"},
        {"banda": "Anthrax", "album": "Persistence of Time (1990)", "titulo": "In My World", "item": "2.-blood", "arquivo": "4. In My World.mp3"},
        {"banda": "Anthrax", "album": "Persistence of Time (1990)", "titulo": "Gridlock", "item": "2.-blood", "arquivo": "5. Gridlock.mp3"},
        {"banda": "Anthrax", "album": "Persistence of Time (1990)", "titulo": "Intro to Reality", "item": "2.-blood", "arquivo": "6. Intro To Reality.mp3"},
        {"banda": "Anthrax", "album": "Persistence of Time (1990)", "titulo": "Belly of the Beast", "item": "2.-blood", "arquivo": "7. Belly Of The Beast.mp3"},
        {"banda": "Anthrax", "album": "Persistence of Time (1990)", "titulo": "Got the Time", "item": "2.-blood", "arquivo": "8. Got The Time.mp3"},
        {"banda": "Anthrax", "album": "Persistence of Time (1990)", "titulo": "H8 Red", "item": "2.-blood", "arquivo": "9. H8 Red.mp3"},
        {"banda": "Anthrax", "album": "Persistence of Time (1990)", "titulo": "One Man Stands", "item": "2.-blood", "arquivo": "10. One Man Stands.mp3"},
        {"banda": "Anthrax", "album": "Persistence of Time (1990)", "titulo": "Discharge", "item": "2.-blood", "arquivo": "11. Discharge.mp3"},
        /* Exodus — Fabulous Disaster (1989) */
        {"banda": "Exodus", "album": "Fabulous Disaster (1989)", "titulo": "The Last Act of Defiance", "item": "exodus-fabulous-disaster-", "arquivo": "1989 - Fabulous Disaster (2008 Limited Silver Edition)/Exodus - Fabulous Disaster (2008 Limited Silver Edition) - 01 - The Last Act Of Defiance.mp3"},
        {"banda": "Exodus", "album": "Fabulous Disaster (1989)", "titulo": "Fabulous Disaster", "item": "exodus-fabulous-disaster-", "arquivo": "1989 - Fabulous Disaster (2008 Limited Silver Edition)/Exodus - Fabulous Disaster (2008 Limited Silver Edition) - 02 - Fabulous Disaster.mp3"},
        {"banda": "Exodus", "album": "Fabulous Disaster (1989)", "titulo": "The Toxic Waltz", "item": "exodus-fabulous-disaster-", "arquivo": "1989 - Fabulous Disaster (2008 Limited Silver Edition)/Exodus - Fabulous Disaster (2008 Limited Silver Edition) - 03 - The Toxic Waltz.mp3"},
        {"banda": "Exodus", "album": "Fabulous Disaster (1989)", "titulo": "Low Rider", "item": "exodus-fabulous-disaster-", "arquivo": "1989 - Fabulous Disaster (2008 Limited Silver Edition)/Exodus - Fabulous Disaster (2008 Limited Silver Edition) - 04 - Low Rider.mp3"},
        {"banda": "Exodus", "album": "Fabulous Disaster (1989)", "titulo": "Cajun Hell", "item": "exodus-fabulous-disaster-", "arquivo": "1989 - Fabulous Disaster (2008 Limited Silver Edition)/Exodus - Fabulous Disaster (2008 Limited Silver Edition) - 05 - Cajun Hell.mp3"},
        {"banda": "Exodus", "album": "Fabulous Disaster (1989)", "titulo": "Like Father, Like Son", "item": "exodus-fabulous-disaster-", "arquivo": "1989 - Fabulous Disaster (2008 Limited Silver Edition)/Exodus - Fabulous Disaster (2008 Limited Silver Edition) - 06 - Like Father, Like Son.mp3"},
        {"banda": "Exodus", "album": "Fabulous Disaster (1989)", "titulo": "Corruption", "item": "exodus-fabulous-disaster-", "arquivo": "1989 - Fabulous Disaster (2008 Limited Silver Edition)/Exodus - Fabulous Disaster (2008 Limited Silver Edition) - 07 - Corruption.mp3"},
        {"banda": "Exodus", "album": "Fabulous Disaster (1989)", "titulo": "Verbal Razors", "item": "exodus-fabulous-disaster-", "arquivo": "1989 - Fabulous Disaster (2008 Limited Silver Edition)/Exodus - Fabulous Disaster (2008 Limited Silver Edition) - 08 - Verbal Razors.mp3"},
        {"banda": "Exodus", "album": "Fabulous Disaster (1989)", "titulo": "Open Season", "item": "exodus-fabulous-disaster-", "arquivo": "1989 - Fabulous Disaster (2008 Limited Silver Edition)/Exodus - Fabulous Disaster (2008 Limited Silver Edition) - 09 - Open Season.mp3"},
        {"banda": "Exodus", "album": "Fabulous Disaster (1989)", "titulo": "Overdose", "item": "exodus-fabulous-disaster-", "arquivo": "1989 - Fabulous Disaster (2008 Limited Silver Edition)/Exodus - Fabulous Disaster (2008 Limited Silver Edition) - 10 - Overdose.mp3"},
        /* Sepultura — Beneath the Remains (1989) */
        {"banda": "Sepultura", "album": "Beneath the Remains (1989)", "titulo": "Beneath the Remains", "item": "1989-sepultura-beneath-the-remains", "arquivo": "01 - Beneath the Remains.mp3"},
        {"banda": "Sepultura", "album": "Beneath the Remains (1989)", "titulo": "Inner Self", "item": "1989-sepultura-beneath-the-remains", "arquivo": "02 - Inner Self.mp3"},
        {"banda": "Sepultura", "album": "Beneath the Remains (1989)", "titulo": "Stronger Than Hate", "item": "1989-sepultura-beneath-the-remains", "arquivo": "03 - Stronger than Hate.mp3"},
        {"banda": "Sepultura", "album": "Beneath the Remains (1989)", "titulo": "Mass Hypnosis", "item": "1989-sepultura-beneath-the-remains", "arquivo": "04 - Mass Hypnosis.mp3"},
        {"banda": "Sepultura", "album": "Beneath the Remains (1989)", "titulo": "Sarcastic Existence", "item": "1989-sepultura-beneath-the-remains", "arquivo": "05 - Sarcastic Existence.mp3"},
        {"banda": "Sepultura", "album": "Beneath the Remains (1989)", "titulo": "Slaves of Pain", "item": "1989-sepultura-beneath-the-remains", "arquivo": "06 - Slaves of Pain.mp3"},
        {"banda": "Sepultura", "album": "Beneath the Remains (1989)", "titulo": "Lobotomy", "item": "1989-sepultura-beneath-the-remains", "arquivo": "07 - Lobotomy.mp3"},
        {"banda": "Sepultura", "album": "Beneath the Remains (1989)", "titulo": "Hungry", "item": "1989-sepultura-beneath-the-remains", "arquivo": "08 - Hungry.mp3"},
        {"banda": "Sepultura", "album": "Beneath the Remains (1989)", "titulo": "Primitive Future", "item": "1989-sepultura-beneath-the-remains", "arquivo": "09 - Primitive Future.mp3"},
        /* Sepultura — Arise (1991) */
        {"banda": "Sepultura", "album": "Arise (1991)", "titulo": "Arise", "item": "1991-sepultura-arise", "arquivo": "01 Arise.mp3"},
        {"banda": "Sepultura", "album": "Arise (1991)", "titulo": "Dead Embryonic Cells", "item": "1991-sepultura-arise", "arquivo": "02 Dead Embryonic Cells.mp3"},
        {"banda": "Sepultura", "album": "Arise (1991)", "titulo": "Desperate Cry", "item": "1991-sepultura-arise", "arquivo": "03 Desperate Cry.mp3"},
        {"banda": "Sepultura", "album": "Arise (1991)", "titulo": "Murder", "item": "1991-sepultura-arise", "arquivo": "04 Murder.mp3"},
        {"banda": "Sepultura", "album": "Arise (1991)", "titulo": "Subtraction", "item": "1991-sepultura-arise", "arquivo": "05 Subtraction.mp3"},
        {"banda": "Sepultura", "album": "Arise (1991)", "titulo": "Altered State", "item": "1991-sepultura-arise", "arquivo": "06 Altered State.mp3"},
        {"banda": "Sepultura", "album": "Arise (1991)", "titulo": "Under Siege (Regnum Irae)", "item": "1991-sepultura-arise", "arquivo": "07 Under Siege (Regnum Irae).mp3"},
        {"banda": "Sepultura", "album": "Arise (1991)", "titulo": "Meaningless Movements", "item": "1991-sepultura-arise", "arquivo": "08 Meaningless Movements.mp3"},
        {"banda": "Sepultura", "album": "Arise (1991)", "titulo": "Infected Voice", "item": "1991-sepultura-arise", "arquivo": "09 Infected Voice.mp3"},
        {"banda": "Sepultura", "album": "Arise (1991)", "titulo": "Orgasmatron (bônus)", "item": "1991-sepultura-arise", "arquivo": "10 Orgasmatron [Bonus].mp3"}
  ];

  window.PortalMetalDados = {
    CODES: CODES,
    CODE_NAME: CODE_NAME,
    NOTES: NOTES,
    BANDS: BANDS,
    BAND_CODE: BAND_CODE,
    PORTAL: PORTAL,
    PORTAL_AUDIO: PORTAL_AUDIO,
    STATUS: STATUS,
    ALBUMS: ALBUMS,
    FULL_ALBUM_VIDEOS: FULL_ALBUM_VIDEOS,
    COUNTRY_LINKS: COUNTRY_LINKS,
    VIDEO_SITES: VIDEO_SITES,
    CLIPS: CLIPS,
    CLIPS_NONE: CLIPS_NONE,
    FAIXAS: FAIXAS
  };
})();
