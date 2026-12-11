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
    "Madagascar": "MG", "Botsuana": "BW"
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
    "Austrália": "Isolada geograficamente, a Austrália manteve uma cena thrash fiel desde os anos 80, com Sydney e Melbourne como polos."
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
"Vulvodynia;África do Sul;Durban;af;2013;Death Metal|Brutal Death Metal"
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
    "Suécia": ["Left Hand Path — Entombed (1990)", "Like an Ever Flowing Stream — Dismember (1991)", "Slaughter of the Soul — At the Gates (1995)"]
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
    "Xentrix — Shattered Existence": "J1s9fe9Ckjg"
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
    "Atheist": 1, "Death": 1, "Possessed": 1, "Gorguts": 1, "Cenotaph": 1, "Headhunter D.C.": 1, "Mystifier": 1, "Mortem": 1, "Atomic Aggressor": 1, "Grave": 1, "Bolt Thrower": 1, "Necrophagist": 1, "Coffins": 1, "Disembowelment": 1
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
