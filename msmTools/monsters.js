//#region RARITY------------------------------------------------

// DO NOT MODIFY NAMES
// IT WILL MESS WITH MSM SUDOKU
const RARITY = Object.freeze
({
    COMMON: "Common",
    RARE: "Rare",
    EPIC: "Epic",
    YOUNG: "Young", // celestials only
    ADULT: "Adult", // celestials only
	MAJOR: "Major", // paironormal only
	MINOR: "Minor", // paironormal only
	TONAL: "Tonal", // dipster only
	ELEMENTAL: "Elemental", // dipster only
	ROYAL: "Royal", // dipster only
	ASTRAL: "Astral" // dipster only
});

export function getRarities()
{
	return RARITY;
}

//#endregion

//#region CLASS-------------------------------------------------

const MCLASS = Object.freeze
({
    NATURAL: "Natural",
    FIRE: "Fire",
    MAGICAL: "Magical",
    MYTHICAL: "Mythical",
	SEASONAL: "Seasonal",
	ETHEREAL: "Ethereal",
	SUPERNATURAL: "Supernatural",
	WERDO: "Werdo",
	VERCHUOSO: "Verchuoso",
	SHUGAFAM: "Shugafam",
	BBSQUAD: "bb$quad",
	LEGENDARY: "Unknown Legendary",
	CELESTIAL: "Celestial",
	DIPSTER: "Dipster",
	TITANSOUL: "Titansoul",
	DREAMYTHICAL: "Dreamythical",
	PAIRONORMAL: "Paironormal",
	PRIMORDIAL: "Primordial"
});

export function getClasses()
{
	return MCLASS;
}

export function getLegendaryClasses()
{
	return [
		MCLASS.LEGENDARY,
		MCLASS.WERDO,
		MCLASS.VERCHUOSO,
		MCLASS.SHUGAFAM,
		MCLASS.BBSQUAD
	]
}

//#endregion

//#region ELEMENT-----------------------------------------------

export class ElementSigil // dumb name bc "element" will get confusing with HTML stuff
{
	name;
	sigil;
	color;

	constructor(name, sigil, color = "#000000")
	{
		this.name = name;
		this.sigil = sigil;
		this.color = color;
	}
}

const elementSigils =
[
	new ElementSigil("Air", "https://monstyrslayr.github.io/msmTools/img/sigil/Natural - Air.png", "#fff3d0"),
	new ElementSigil("Plant", "https://monstyrslayr.github.io/msmTools/img/sigil/Natural - Plant.png", "#73b516"),
	new ElementSigil("Earth", "https://monstyrslayr.github.io/msmTools/img/sigil/Natural - Earth.png", "#c5b197"),
	new ElementSigil("Water", "https://monstyrslayr.github.io/msmTools/img/sigil/Natural - Water.png", "#09f9f9"),
	new ElementSigil("Cold", "https://monstyrslayr.github.io/msmTools/img/sigil/Natural - Cold.png", "#dcffff"),
	new ElementSigil("Fire", "https://monstyrslayr.github.io/msmTools/img/sigil/Natural - Fire.png", "#f64300"),

	new ElementSigil("Light", "https://monstyrslayr.github.io/msmTools/img/sigil/Magical - Light.png", "#fffeea"),
	new ElementSigil("Psychic", "https://monstyrslayr.github.io/msmTools/img/sigil/Magical - Psychic.png", "#ff87ed"),
	new ElementSigil("Faerie", "https://monstyrslayr.github.io/msmTools/img/sigil/Magical - Faerie.png", "#9940ff"),
	new ElementSigil("Bone", "https://monstyrslayr.github.io/msmTools/img/sigil/Magical - Bone.png", "#f6e2bc"),

	new ElementSigil("Plasma", "https://monstyrslayr.github.io/msmTools/img/sigil/Ethereal - Plasma.png", "#a6b9ff"),
	new ElementSigil("Shadow", "https://monstyrslayr.github.io/msmTools/img/sigil/Ethereal - Shadow.png", "#828c7e"),
	new ElementSigil("Mech", "https://monstyrslayr.github.io/msmTools/img/sigil/Ethereal - Mech.png", "#bdbab9"),
	new ElementSigil("Crystal", "https://monstyrslayr.github.io/msmTools/img/sigil/Ethereal - Crystal.png", "#1ad9a4"),
	new ElementSigil("Poison", "https://monstyrslayr.github.io/msmTools/img/sigil/Ethereal - Poison.png", "#d2d936"),

	new ElementSigil("Electricity", "https://monstyrslayr.github.io/msmTools/img/sigil/Supernatural - Electricity.png", "#27b1eb"),

	new ElementSigil("Legendary", "https://monstyrslayr.github.io/msmTools/img/sigil/Legendary.png", "#ffec33"),

	new ElementSigil("Mythical", "https://monstyrslayr.github.io/msmTools/img/sigil/Mythical - Mythical.png", "#beffff"),
	new ElementSigil("Dream", "https://monstyrslayr.github.io/msmTools/img/sigil/Mythical - Dream.png", "#553f73"),

	new ElementSigil("Dipster", "https://monstyrslayr.github.io/msmTools/img/sigil/Dipster.png", "#f5b553"),
	new ElementSigil("Celestial", "https://monstyrslayr.github.io/msmTools/img/sigil/Celestial.png", "#ffefdb"),
	new ElementSigil("Titansoul", "https://monstyrslayr.github.io/msmTools/img/sigil/Titansoul.png", "#fbc6ff"),

	new ElementSigil("Primordial Plant", "https://monstyrslayr.github.io/msmTools/img/sigil/Primordial - Plant.png", "#dfb674"),
	new ElementSigil("Primordial Cold", "https://monstyrslayr.github.io/msmTools/img/sigil/Primordial - Cold.png", "#dfb674"),
	new ElementSigil("Primordial Air", "https://monstyrslayr.github.io/msmTools/img/sigil/Primordial - Air.png", "#dfb674"),
	new ElementSigil("Primordial Water", "https://monstyrslayr.github.io/msmTools/img/sigil/Primordial - Water.png", "#dfb674"),
	new ElementSigil("Primordial Earth", "https://monstyrslayr.github.io/msmTools/img/sigil/Primordial - Earth.png", "#dfb674"),

	new ElementSigil("Control", "https://monstyrslayr.github.io/msmTools/img/sigil/Paironormal - Control.png", "#df7634"),
	new ElementSigil("Hoax", "https://monstyrslayr.github.io/msmTools/img/sigil/Paironormal - Hoax.png", "#2df2eb"),
	new ElementSigil("Ruin", "https://monstyrslayr.github.io/msmTools/img/sigil/Paironormal - Ruin.png", "#dde3be"),
	new ElementSigil("Depths", "https://monstyrslayr.github.io/msmTools/img/sigil/Paironormal - Depths.png", "#ff34fe"),
];

export function getElements() // DOES NOT get seasonal elements
{
	return elementSigils;
}

const seasonalElementSigils =
[
	new ElementSigil("Spooktacle", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Core) - Spooktacle.png"),
	new ElementSigil("Festival of Yay", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Core) - Festival of Yay.png"),
	new ElementSigil("Season of Love", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Core) - Season of Love.png"),
	new ElementSigil("Eggs-Travaganza", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Core) - Eggs-Travaganza.png"),
	new ElementSigil("SummerSong", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Core) - SummerSong.png"),
	new ElementSigil("Feast-Ember", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Aux.) - Feast-Ember.png"),
	new ElementSigil("Beat Hereafter", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Aux.) - Beat Hereafter.png"),
	new ElementSigil("Echoes of Eco", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Aux.) - Echoes of Eco.png"),
	new ElementSigil("Anniversary Month", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal - Anniversary Month.png"),
	new ElementSigil("Crescendo Moon", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Aux.) - Crescendo Moon.png"),
	new ElementSigil("SkyPainting", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Aux.) - SkyPainting.png"),
	new ElementSigil("Life-Formula", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Aux.) - Life-Formula.png"),
	new ElementSigil("Cloverspell", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Aux.) - Cloverspell.png"),
	new ElementSigil("MindBoggle", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Aux.) - MindBoggle.png"),
	new ElementSigil("Perplexplore", "https://monstyrslayr.github.io/msmTools/img/sigil/Seasonal (Aux.) - Perplexplore.png"),
];

export function getSeasonalElements()
{
	return seasonalElementSigils;
}

export function stringToElementSigil(daStr)
{
	return [...elementSigils, ...seasonalElementSigils].find((sigil) => sigil.name == daStr);
}

//#endregion

//#region ISLAND------------------------------------------------

export class Island
{
	id;
	name;
	codename;
	symbol;
	hasLikes;
	unreleased;

	constructor(id, name, codename, symbol, hasLikes = true, unreleased = false)
	{
		this.id = id;
		this.name = name;
		this.codename = codename;
		this.symbol = symbol;
		this.hasLikes = hasLikes;
		this.unreleased = unreleased;

		new Image().src = symbol;
	}
}

const islands =
[
	new Island(1, "Plant Island", "Plant", "https://monstyrslayr.github.io/msmTools/img/island/Plant.png"),
	new Island(2, "Cold Island", "Cold", "https://monstyrslayr.github.io/msmTools/img/island/Cold.png"),
	new Island(3, "Air Island", "Air", "https://monstyrslayr.github.io/msmTools/img/island/Air.png"),
	new Island(4, "Water Island", "Water", "https://monstyrslayr.github.io/msmTools/img/island/Water.png"),
	new Island(5, "Earth Island", "Earth", "https://monstyrslayr.github.io/msmTools/img/island/Earth.png"),

	new Island(8, "Shugabush Island", "Shugabush", "https://monstyrslayr.github.io/msmTools/img/island/Shugabush.png"),
	new Island(32, "bbli$zard Island", "bbli$zard", "https://monstyrslayr.github.io/msmTools/img/island/bbli$zard.png"),

	new Island(20, "The Colossingum", "Colossingum", "https://monstyrslayr.github.io/msmTools/img/island/Colossingum.png", false),
	new Island(6, "Gold Island", "Gold", "https://monstyrslayr.github.io/msmTools/img/island/Gold.png", false),

	new Island(7, "Ethereal Island", "Ethereal", "https://monstyrslayr.github.io/msmTools/img/island/Ethereal.png"),
	new Island(24, "Ethereal Workshop", "Workshop", "https://monstyrslayr.github.io/msmTools/img/island/Workshop.png"),

	new Island(13, "Fire Haven", "Haven", "https://monstyrslayr.github.io/msmTools/img/island/Haven.png"),
	new Island(14, "Fire Oasis", "Oasis", "https://monstyrslayr.github.io/msmTools/img/island/Oasis.png"),

	new Island(26, "Plasma Islet", "Plasma", "https://monstyrslayr.github.io/msmTools/img/island/Plasma.png"),
	new Island(27, "Mech Islet", "Mech", "https://monstyrslayr.github.io/msmTools/img/island/Mech.png"),
	new Island(28, "Shadow Islet", "Shadow", "https://monstyrslayr.github.io/msmTools/img/island/Shadow.png"),
	new Island(29, "Crystal Islet", "Crystal", "https://monstyrslayr.github.io/msmTools/img/island/Crystal.png"),
	new Island(30, "Poison Islet", "Poison Islet", "https://monstyrslayr.github.io/msmTools/img/island/Poison.png", true, true),

	new Island(23, "Mythical Island", "Mythical", "https://monstyrslayr.github.io/msmTools/img/island/Mythical.png"),

	new Island(18, "Light Island", "Light", "https://monstyrslayr.github.io/msmTools/img/island/Light.png"),
	new Island(15, "Psychic Island", "Psychic", "https://monstyrslayr.github.io/msmTools/img/island/Psychic.png"),
	new Island(16, "Faerie Island", "Faerie", "https://monstyrslayr.github.io/msmTools/img/island/Faerie.png"),
	new Island(17, "Bone Island", "Bone", "https://monstyrslayr.github.io/msmTools/img/island/Bone.png"),

	new Island(19, "Magical Sanctum", "Sanctum", "https://monstyrslayr.github.io/msmTools/img/island/Sanctum.png"),
	new Island(25, "Magical Nexus", "Nexus", "https://monstyrslayr.github.io/msmTools/img/island/Nexus.png", false),

	new Island(31, "Paironormal Carnival", "Paironormal", "https://monstyrslayr.github.io/msmTools/img/island/Paironormal.png", false),
	new Island(21, "Seasonal Shanty", "Seasonal", "https://monstyrslayr.github.io/msmTools/img/island/Seasonal.png"),
	new Island(22, "Amber Island", "Amber", "https://monstyrslayr.github.io/msmTools/img/island/Amber.png"),

	new Island(10, "Wublin Island", "Wublin", "https://monstyrslayr.github.io/msmTools/img/island/Wublin.png", false),
	new Island(12, "Celestial Island", "Celestial", "https://monstyrslayr.github.io/msmTools/img/island/Celestial.png", false),

	new Island(9, "Tribal Island", "Tribal", "https://monstyrslayr.github.io/msmTools/img/island/Tribal.png", false),
	new Island(11, "Composer Island", "Composer", "https://monstyrslayr.github.io/msmTools/img/island/Composer.png", false),
];

function islandNameToIsland(daStr)
{
	return islands.find((island) => island.name == daStr);
}

export function stringToIsland(daStr)
{
	return islands.find((island) => island.codename == daStr);
}

function islandStringsToSet(daArr)
{
	let daSet = new Set();
	for (const daStr of daArr)
	{
		daStr.replace(" Islet", "");
		daSet.add(stringToIsland(daStr));
	}
	return daSet;
}

export function getIslands()
{
	return islands;
}

//#endregion

//#region ACT---------------------------------------------------

export class Act // tion lawsuit
{
	name;
	poster;

	constructor(name, poster)
	{
		this.name = name;
		this.poster = poster;
		new Image().src = poster;
	}
}

const acts = 
[
	new Act("Pomily Family Band", "https://monstyrslayr.github.io/msmTools/img/act/Pomily_Family_Band_Poster.webp"),
	new Act("BlitherPhish", "https://monstyrslayr.github.io/msmTools/img/act/BlitherPhish_Poster.webp"),
	new Act("Waveform", "https://monstyrslayr.github.io/msmTools/img/act/Waveform_Poster.webp"),
	new Act("LVX LVMENZ", "https://monstyrslayr.github.io/msmTools/img/act/LVX_LVMENZ_Poster.webp"),
	new Act("Rapture in Ruins", "https://monstyrslayr.github.io/msmTools/img/act/Rapture_in_Ruins_Poster.webp"),
	new Act("Albuquirky!", "https://monstyrslayr.github.io/msmTools/img/act/Albuquirky!_Poster.webp"),
];

function actNameToIsland(daStr)
{
	return acts.find((act) => act.name == daStr);
}

function actNamesToSet(daArr)
{
	let daSet = new Set();
	for (const daStr of daArr)
	{
		daSet.add(actNameToIsland(daStr));
	}
	return daSet;
}

export function getActs()
{
	return acts;
}

//#endregion

//#region DECORATION--------------------------------------------

class Decoration
{
	name;
	x_size;
	y_size;
	image;
	description;
}

export async function getDecorations()
{
	const decorations = [];

	// then do decos????
	const decoCsv = await fetch("https://monstyrslayr.github.io/msmTools/decorationData.csv");
	if (!decoCsv.ok)
	{
		throw new Error("Network response was not ok");
	}
	const decoCsvText = await decoCsv.text();
	const decoResults = await Papa.parse(decoCsvText, { header: true });

	for (const decoLine of decoResults.data)
	{
		if (!decoLine.name) continue;
		
		const deco = new Decoration();

		deco.name = decoLine.name;
		deco.image = "https://monstyrslayr.github.io/msmTools/img/decorations/" + decoLine.image;
		deco.description = decoLine.description;
		deco.x_size = parseInt(decoLine.x_size);
		deco.y_size = parseInt(decoLine.y_size);

		new Image().src = deco.image;

		decorations.push(deco);
	}

	return decorations;
}

//#endregion

class Like
{
	name;
	island;
	isDecoration;
	obj;

	constructor(name, island)
	{
		this.name = name;
		this.island = island;
		this.isDecoration = true;
		this.obj = null;
	}
}

//#region MONSTER-----------------------------------------------

export class Monster
{
	name;
	rarity;
	class;
	identifier;
	elements;
	islands;
	acts;
	likes;
	bio;
	egg = null;
	breedingCombos;
}

class BreedingCombo
{
	monsterStrings;
	island;

	constructor(monsterStrings, island)
	{
		this.monsterStrings = monsterStrings;
		this.island = island;
		this.monsters = new Set();
	}
}

class InventoryEgg
{
	name;
	count;

	constructor(name, count)
	{
		this.name = name;
		this.count = count;
	}
}

export async function getMonsters(isLocal = false)
{
	const monsters = [];

	const dataCsv = await fetch(isLocal ? "http://127.0.0.1:5500/msmTools/monsterData.csv" : "https://monstyrslayr.github.io/msmTools/monsterData.csv");
	if (!dataCsv.ok)
	{
		throw new Error("Network response was not ok");
	}
	const dataCsvText = await dataCsv.text();
	const dataResults = await Papa.parse(dataCsvText, { header: true });

	const codenameCsv = await fetch(isLocal ? "http://127.0.0.1:5500/msmTools/codenames.csv" : "https://monstyrslayr.github.io/msmTools/codenames.csv");
	if (!codenameCsv.ok)
	{
		throw new Error("Network response was not ok");
	}
	const codenameCsvText = await codenameCsv.text();
	const codenameResults = await Papa.parse(codenameCsvText, { header: true });

	const response = await fetch(isLocal ? "http://127.0.0.1:5500/msmTools/monsterImgs.txt" : "https://monstyrslayr.github.io/msmTools/monsterImgs.txt");
	if (!response.ok)
	{
		throw new Error("Network response was not ok");
	}
	const text = await response.text();
	const lines = text.split('\n');

	for (const line of lines)
	{
		if (line == "") continue;
		let monster = new Monster;

		monster.file = line.trim();
		monster.square = ("https://monstyrslayr.github.io/msmTools/webp/square/" + line).trim();
		monster.portrait = ("https://monstyrslayr.github.io/msmTools/webp/portrait/" + line).trim();
		monster.portraitBlack = monster.portrait.replace(".webp", "_black.webp");
		monster.id = line.replace("monster_portrait_square_", "").replace(".webp", "").trim();
		monster.egg = "https://monstyrslayr.github.io/msmTools/webp/spore/spore_" + monster.id.toUpperCase() + ".webp";
		if (monster.id == "ad") // special quibble case (because of ad blockers lol)
		{
			monster.square = "https://monstyrslayr.github.io/msmTools/webp/square/monster_portrait_square_ad_copy.webp";
			monster.portrait = "https://monstyrslayr.github.io/msmTools/webp/portrait/monster_portrait_square_ad_copy.webp";
			monster.egg = "https://monstyrslayr.github.io/msmTools/webp/spore/spore_AD_copy.webp";
		}
		// DO NOT MODIFY ELEMENTSTRING
		// IT WILL MESS WITH MSM SUDOKU
		monster.elementString = monster.id.replace("_rare", "").replace("_epic", "").replace("_adult", "").replace("_maj", "").replace("_min", "")
									.replace("_air", "").replace("_plant", "").replace("_earth", "").replace("_cold", "").replace("_water", "").replace("_firehaven", "").replace("_fireoasis", "").replace("_gold", "").replace("_ethereal", ""); // stupid
		monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/" + (monster.elementString.toUpperCase() + "-Memory.ogg").trim();

		// rarities
		if (monster.id.endsWith("_rare")) monster.rarity = RARITY.RARE;
		else if (monster.id.includes("_epic")) monster.rarity = RARITY.EPIC; // includes for epic wubboxes
		else if (monster.id.endsWith("_adult")) monster.rarity = RARITY.ADULT;
		else if (monster.id.endsWith("_maj")) monster.rarity = RARITY.MAJOR;
		else if (monster.id.endsWith("_min")) monster.rarity = RARITY.MINOR;
		else monster.rarity = RARITY.COMMON;

		// classes & elements
		monster.elements = new Set();
		if (monster.elementString.startsWith("z"))
		{
			monster.identifier = parseInt(monster.elementString.replace("z", ""));
			if (monster.identifier <= 8)
			{
				monster.class = MCLASS.SHUGAFAM;
			}
			else if (monster.identifier == 9 || monster.identifier >= 21)
			{
				monster.class = MCLASS.BBSQUAD;
			}
			else
			{
				monster.class = MCLASS.LEGENDARY;
			}
			monster.elements.add(stringToElementSigil("Legendary"));
		}
		else if (monster.elementString.startsWith("x"))
		{
			monster.class = MCLASS.TITANSOUL;
			monster.identifier = parseInt(monster.elementString.replace("x", ""));
			monster.elements.add(stringToElementSigil("Titansoul"));
		}
		else if (monster.elementString.startsWith("VOC"))
		{
			monster.class = MCLASS.WERDO;
			monster.identifier = parseInt(monster.id.replace("VOC_", ""));
			monster.elements.add(stringToElementSigil("Legendary"));
		}
		else if (monster.elementString.startsWith("INS"))
		{
			monster.class = MCLASS.VERCHUOSO;
			monster.identifier = parseInt(monster.id.replace("INS_", ""));
			monster.elements.add(stringToElementSigil("Legendary"));
		}
		else if (monster.elementString.startsWith("i"))
		{
			monster.class = MCLASS.PAIRONORMAL;
			monster.identifier = parseInt(monster.elementString.replace("i", ""));

			if ([1, 5, 6, 7, 11, 12, 13, 15].includes(monster.identifier))
				monster.elements.add(stringToElementSigil("Control"));

			if ([2, 5, 8, 9, 11, 12, 14, 15].includes(monster.identifier))
				monster.elements.add(stringToElementSigil("Hoax"));

			if ([3, 6, 8, 10, 11, 13, 14, 15].includes(monster.identifier))
				monster.elements.add(stringToElementSigil("Ruin"));

			if ([4, 7, 9, 10, 12, 13, 14, 15].includes(monster.identifier))
				monster.elements.add(stringToElementSigil("Depths"));
		}
		else if (monster.elementString.startsWith("prm"))
		{
			monster.class = MCLASS.PRIMORDIAL;
			monster.identifier = parseInt(monster.id.replace("prm_", ""));

			switch (monster.identifier)
			{
				case 1:
					monster.elements.add(stringToElementSigil("Primordial Plant"));
					break;
				case 2:
					monster.elements.add(stringToElementSigil("Primordial Cold"));
					break;
				case 3:
					monster.elements.add(stringToElementSigil("Primordial Air"));
					break;
				case 4:
					monster.elements.add(stringToElementSigil("Primordial Water"));
					break;
				case 5:
					monster.elements.add(stringToElementSigil("Primordial Earth"));
					break;
			}
		}
		else if (monster.elementString.startsWith("u")
					|| monster.elementString.startsWith("f"))
		{
			monster.class = MCLASS.SUPERNATURAL;
			monster.elements.add(stringToElementSigil("Electricity"));

			if (monster.elementString.startsWith("f"))
			{
				monster.identifier = monster.id.replace("f_", "");
			}
			else
			{
				monster.identifier = parseInt(monster.elementString.replace("u", ""));
			}
		}
		else if (monster.elementString.startsWith("t"))
		{
			monster.class = MCLASS.CELESTIAL;
			if (monster.rarity == RARITY.COMMON) monster.rarity = RARITY.YOUNG;
			monster.identifier = parseInt(monster.elementString.replace("t", ""));
			monster.elements.add(stringToElementSigil("Celestial"));
		}
		else if (monster.elementString.startsWith("s"))
		{
			monster.class = MCLASS.SEASONAL;
			monster.identifier = parseInt(monster.elementString.replace("s", "")) - 1;
			monster.elements.add(seasonalElementSigils[monster.identifier]);
		}
		else if (monster.elementString.startsWith("q"))
		{
			monster.class = MCLASS.DIPSTER;
			monster.identifier = parseInt(monster.elementString.replace("q", ""));
			monster.elements.add(stringToElementSigil("Dipster"));

			if (monster.identifier >= 22) monster.rarity = RARITY.ASTRAL;
			else if (monster.rarity == RARITY.COMMON) monster.rarity = RARITY.TONAL;
			else if (monster.rarity == RARITY.RARE) monster.rarity = RARITY.ELEMENTAL;
			else if (monster.rarity == RARITY.EPIC) monster.rarity = RARITY.ROYAL;
		}
		else if (monster.elementString.startsWith("p"))
		{
			monster.class = MCLASS.MYTHICAL;
			monster.identifier = parseInt(monster.elementString.replace("p", ""));
			if (monster.identifier != 8) monster.elements.add(stringToElementSigil("Mythical"));

			if (monster.identifier >= 8)
			{
				monster.class = MCLASS.DREAMYTHICAL;
				monster.elements.add(stringToElementSigil("Dream"));
			}
		}
		else if (monster.elementString.includes("g")
					|| monster.elementString.includes("j")
						|| monster.elementString.includes("k")
							|| monster.elementString.includes("l")
								|| monster.elementString.includes("m"))
		{
			monster.class = MCLASS.ETHEREAL;
		}
		else if (monster.elementString.includes("r")
					|| monster.elementString.includes("v")
						|| monster.elementString.includes("w")
							|| monster.elementString.includes("y"))
		{
			monster.class = MCLASS.MAGICAL;
		}
		else if (monster.elementString.includes("n"))
		{
			monster.class = MCLASS.FIRE;
		}
		else
		{
			monster.class = MCLASS.NATURAL;
		}

		monsters.push(monster);
	}

	const decorations = await getDecorations();

	const removalQueue = [];

	monsters.forEach((monster) =>
	{
		if (monster.class == MCLASS.ETHEREAL
			|| monster.class == MCLASS.MAGICAL
				|| monster.class == MCLASS.FIRE
					|| monster.class == MCLASS.NATURAL)
		{
			if (monster.elementString.includes("r")) monster.elements.add(stringToElementSigil("Psychic"));
			if (monster.elementString.includes("v")) monster.elements.add(stringToElementSigil("Bone"));
			if (monster.elementString.includes("w")) monster.elements.add(stringToElementSigil("Light"));
			if (monster.elementString.includes("y")) monster.elements.add(stringToElementSigil("Faerie"));

			if (monster.elementString.includes("g")) monster.elements.add(stringToElementSigil("Plasma"));
			if (monster.elementString.includes("j")) monster.elements.add(stringToElementSigil("Shadow"));
			if (monster.elementString.includes("k")) monster.elements.add(stringToElementSigil("Mech"));
			if (monster.elementString.includes("l")) monster.elements.add(stringToElementSigil("Crystal"));
			if (monster.elementString.includes("m")) monster.elements.add(stringToElementSigil("Poison"));

			if (monster.elementString.includes("a")) monster.elements.add(stringToElementSigil("Air"));
			if (monster.elementString.includes("b")) monster.elements.add(stringToElementSigil("Plant"));
			if (monster.elementString.includes("c")) monster.elements.add(stringToElementSigil("Earth"));
			if (monster.elementString.includes("d")) monster.elements.add(stringToElementSigil("Water"));
			if (monster.elementString.includes("e")) monster.elements.add(stringToElementSigil("Cold"));
			if (monster.elementString.includes("n")) monster.elements.add(stringToElementSigil("Fire"));
		}

		let codenameLine = codenameResults.data.find((line) =>
			monster.id == line.codename);

		if (!codenameLine)
		{
			codenameLine = codenameResults.data.find((line) =>
				monster.elementString == line.codename);
		}

		if (codenameLine)
		{
			monster.name = ((monster.rarity == RARITY.COMMON
							|| monster.rarity == RARITY.YOUNG
							|| monster.class == MCLASS.DIPSTER) ? "" : monster.rarity + " ") + codenameLine.monster;
		}
		else // complain
		{
			console.error("Monster codename not found: " + monster.id)
		}

		// epic gnarl clause
		if (monster.rarity == RARITY.EPIC && monster.elementString == "bcden")
		{
			monster.name = "Epic Gnarl";
		}
		let monsterLine = dataResults.data.find((line) => monster.name.replace("Major ", "").replace("Minor ", "") == line.name);
		
		if (!monsterLine) // complain and continue
		{
			console.error("Monster line not found: " + monster.id);
			removalQueue.push(monster);
			return;
		}

		monster.islands = islandStringsToSet(monsterLine.islands.split("&").slice(0, -1));

		const likesStringArr = monsterLine["likes/polarity"].split("&").slice(0, -1);
		monster.likes = new Set();
		monster.breedingCombos = new Set();
		monster.positive = null;
		monster.negative = null;

		const wublinIsland = stringToIsland("Wublin");

		if (monster.islands.size == 1 && monster.islands.has(wublinIsland))
		{
			if (likesStringArr[1] != "Unreleased") monster.positive = new Like(likesStringArr[1], wublinIsland);
			if (likesStringArr[0] != "Unreleased") monster.negative = new Like(likesStringArr[0], wublinIsland);
		}
		else
		{
			for (const likeString of likesStringArr)
			{
				const daSplit = likeString.split(":");

				if (daSplit)
				{
					const daLike = daSplit[1];

					if (daLike != "Unreleased")
					{
						const islandName = daSplit[0];

						if (islandName == "All")
						{
							for (const island of monster.islands)
							{
								if (island.hasLikes)
								{
									monster.likes.add(new Like(daLike, island));
								}
							}
						}
						else
						{
							monster.likes.add(new Like(daLike, islandNameToIsland(islandName)));
						}
					}
				}
			}
		}

		monster.acts = actNamesToSet(monsterLine.acts.split("&").slice(0, -1));

		const breedingStringArr = monsterLine["breeding_combos"].split("&").slice(0, -1);
		for (const breedingString of breedingStringArr)
		{
			const daSplit = breedingString.split(":");

			if (daSplit)
			{
				const daMonsters = daSplit[1].split("*");
				const islandName = daSplit[0];

				if (islandName == "All")
				{
					for (const island of monster.islands)
					{
						// who cares
						monster.breedingCombos.add(new BreedingCombo(daMonsters, island));
					}
				}
				else
				{
					monster.breedingCombos.add(new BreedingCombo(daMonsters, islandNameToIsland(islandName)));
				}
			}
		}

		monster.size = parseInt(monsterLine.size);
		monster.beds = parseInt(monsterLine.beds);
		monster.levelAvailable = parseInt(monsterLine.level_available);
		monster.releaseYear = parseInt(monsterLine.release_year);
		monster.firstDiscovered = monsterLine.first_discovered;
		monster.timeLimit = monsterLine.time_limit;

		// werdo clause
		if (monster.elementString.startsWith("VOC"))
		{
			switch (monster.identifier)
			{
				case 1:
					monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/01-VOC_01-Memory.ogg";
					break;
					
				case 2:
					monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/01-VOC_02-Memory.ogg";
					break;
					
				case 3:
					monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/03-VOC_03-Memory.ogg";
					break;
					
				case 4:
					monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/02-VOC_04-Memory.ogg";
					break;
					
				case 5:
					monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/13-VOC_05-Memory.ogg";
					break;
			}
		}
		
		// epic wubbox clause
		if (monster.elementString.startsWith("f") && monster.rarity == RARITY.EPIC)
		{
			for (let island of monster.islands)
			{
				if (island != undefined)
				{
					if (island.codename.toLowerCase() == monster.identifier.replace("epic_", "").replace("fire", "").toLowerCase())
					{
						monster.islands = new Set();
						monster.islands.add(stringToIsland(island.codename));

						monster.likes = new Set([...monster.likes].filter(like => like.island == stringToIsland(island.codename)));

						switch (island.codename)
						{
							case "Plant":
								monster.releaseYear = 2021;
								monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/F_EPIC-Memory.ogg";
								break;
							
							case "Cold":
								monster.releaseYear = 2021;
								monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/F-Memory_EPIC_Cold.ogg"; // why bbb why
								break;

							case "Air": case "Water": case "Earth":
								monster.releaseYear = 2022;
								monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/F_EPIC-Memory_" + island.codename + ".ogg";
								break;
							
							case "Gold":
								monster.releaseYear = 2023;
								monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/F_EPIC-Memory.ogg";
								monster.square = "https://monstyrslayr.github.io/msmTools/webp/square/monster_portrait_square_f_epic_gold_plant.webp";
								break;

							case "Haven": case "Oasis":
								monster.releaseYear = 2024;
								monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/F_EPIC-Memory_Fire" + island.codename + ".ogg";
								break;
							
							case "Ethereal":
								monster.releaseYear = 2025;
								monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/F_EPIC-Memory_" + island.codename + ".ogg";
								break;
						}

						monster.name = monster.name + " (" + island.codename + ")";
						monster.egg = "https://monstyrslayr.github.io/msmTools/webp/spore/spore_F_EPIC_" + monster.identifier.replace("epic_", "").toLowerCase() + ".webp";
						break;
					}
				}
			}
		}

		// rare wubbox clause (thanks event)
		if (monster.id.startsWith("f_rare"))
		{
			monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/O-Memory.ogg"; // WHY BBB WHY
		}

		// kayna clause
		if (monster.id == "n" && monster.rarity == RARITY.COMMON)
		{
			monster.levelAvailable = 9;
		}
		
		// paironormal clause
		if (monster.elementString.startsWith("i"))
		{
			monster.rarity = monster.id.endsWith("min") ? RARITY.MINOR : RARITY.MAJOR;

			if (monster.identifier == 1)
			{
				monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/I01-Memory.ogg";

				if (monster.rarity == RARITY.MINOR)
				{
					monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/I01_MIN-Memory.ogg";
				}
			}
			else
			{
				monster.memory = "https://monstyrslayr.github.io/msmTools/audio/memory/" + (monster.elementString.toUpperCase() + "_" + (monster.rarity == RARITY.MAJOR ? "MAJ" : "MIN") + "-Memory.ogg").trim();
			}

			if (monster.elements.size == 1)
			{
				if (monster.rarity == RARITY.MAJOR)
				{
					monster.levelAvailable = 9;
				}
				else
				{
					monster.levelAvailable = 30;
				}
			}

			if (monsterLine.first_discovered.includes("Major:"))
			{
				const firsties = monsterLine.first_discovered.split("&Minor: ");
				if (monster.rarity == RARITY.MAJOR)
				{
					monster.firstDiscovered = firsties[0].replace("Major: ", "");
				}
				else
				{
					monster.firstDiscovered = firsties[1];
				}
			}

			monster.egg = monster.egg.replace("_MAJ", "").replace("_MIN", "")
		}

		// minor the inflatterer clause
		if (monster.id == "i09_min")
		{
			monster.acts = new Set();
		}

		const inventoryStringArr = monsterLine.inventory.split("&").slice(0, -1);
		monster.inventory = new Set();

		for (const invString of inventoryStringArr)
		{
			const daSplit = invString.split(":");

			if (daSplit)
			{
				const daMonster = daSplit[0];
				const count = daSplit[1];

				if (daMonster != "Flex")
				{
					monster.inventory.add(new InventoryEgg(daMonster, count))
				}
			}
		}
	
		monster.bio = monsterLine.bio;
		monster.link = monsterLine.link.replace("mysingingmonsters.fandom.com/", "breezewiki.com/mysingingmonsters/");

		// preloading
		new Image().src = monster.square;
		new Image().src = monster.portrait;
		new Image().src = monster.portraitBlack;

		// not audio, not enough resources
	});

	const existingMonsters = monsters.filter(mon => !removalQueue.includes(mon));

	// likes and breeding
	// can't go in the first loop because that's where they get their name
	existingMonsters.forEach((monster) =>
	{
		if (monster.likes == undefined) return;

		monster.likes.forEach((like) =>
		{
			like.obj = existingMonsters.find(mon => mon.name == like.name);

			if (like.obj == null || like.obj == undefined) // is deco
			{
				like.obj = decorations.find(deco => deco.name == like.name);

				if (like.obj == null || like.obj == undefined)
				{
					// complain
					console.error("deco like not found: " + like.name + " for monster " + monster.name)
				}
				
				like.isDecoration = true;
			}
			else // is monster
			{
				like.isDecoration = false;
			}
		});

		monster.breedingCombos.forEach((breedingCombo) =>
		{
			breedingCombo.monsterStrings.forEach((daString) =>
			{
				breedingCombo.monsters.add(existingMonsters.find(mon => mon.name == daString));
			});
		});
	});

	return existingMonsters;
}

//#endregion

// const allMonsters = await getMonsters();
// console.log(allMonsters.filter((monster) => monster.rarity == RARITY.EPIC && monster.class == MCLASS.SUPERNATURAL));
