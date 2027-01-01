(function() {
	// src/assets/app-guide-en.webp
	var app_guide_en_default = new URL("assets/app-guide-en.webp", document.currentScript && document.currentScript.tagName.toUpperCase() === "SCRIPT" && document.currentScript.src || document.baseURI).href;
	// src/assets/app-home-en.webp
	var app_home_en_default = new URL("assets/app-home-en.webp", document.currentScript && document.currentScript.tagName.toUpperCase() === "SCRIPT" && document.currentScript.src || document.baseURI).href;
	// src/assets/app-trip-en.webp
	var app_trip_en_default = new URL("assets/app-trip-en.webp", document.currentScript && document.currentScript.tagName.toUpperCase() === "SCRIPT" && document.currentScript.src || document.baseURI).href;
	// ../../design/icons/bank.svg?raw
	var bank_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M8 1.2l6.6 3.7v1.6H1.4V4.9zM2.8 7.7h2v4.1h-2zM7 7.7h2v4.1H7zM11.2 7.7h2v4.1h-2zM1.4 12.9h13.2v1.7H1.4z\"/>\n</svg>\n";
	// ../../design/icons/cafe.svg?raw
	var cafe_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M2.2 5.6h9.2v4.9a3.3 3.3 0 0 1-3.3 3.3H5.5a3.3 3.3 0 0 1-3.3-3.3z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M11.4 7h.9a1.75 1.75 0 0 1 0 3.5h-1M5.2 1.8v1.7M8.4 1.8v1.7\"/>\n</svg>\n";
	// ../../design/icons/fuel.svg?raw
	var fuel_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M3.6 1.6h5.2a1.1 1.1 0 0 1 1.1 1.1v10.2h.8v1.5H1.7v-1.5h.8V2.7a1.1 1.1 0 0 1 1.1-1.1zM4.1 3.2v3h4.2v-3z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.9 8h.8a1 1 0 0 1 1 1v1.9a1.15 1.15 0 0 0 2.3 0V5.7L12.2 3.8\"/>\n</svg>\n";
	// ../../design/icons/hospital.svg?raw
	var hospital_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M6.6 1.8h2.8a.7.7 0 0 1 .7.7v3.4h3.4a.7.7 0 0 1 .7.7v2.8a.7.7 0 0 1-.7.7h-3.4v3.4a.7.7 0 0 1-.7.7H6.6a.7.7 0 0 1-.7-.7v-3.4H2.5a.7.7 0 0 1-.7-.7V6.6a.7.7 0 0 1 .7-.7h3.4V2.5a.7.7 0 0 1 .7-.7z\"/>\n</svg>\n";
	// ../../design/icons/hotel.svg?raw
	var hotel_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M1.2 3.3h1.6v5.3h10.3a1.7 1.7 0 0 1 1.7 1.7v3h-1.6v-1.7H2.8v1.7H1.2zM5.3 4.5a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM7.8 4.9h3.6a2.1 2.1 0 0 1 2.1 2.1v.7H7.8z\"/>\n</svg>\n";
	// ../../design/icons/market.svg?raw
	var market_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M2.9 1.8h10.2l1.7 3.9a1.95 1.95 0 0 1-3.4 1.2 2.2 2.2 0 0 1-3.4 0 2.2 2.2 0 0 1-3.4 0A1.95 1.95 0 0 1 1.2 5.7zM2.7 9.3h1.6v1.4h7.4V9.3h1.6v5h-1.6v-2H4.3v2H2.7z\"/>\n</svg>\n";
	// ../../design/icons/park.svg?raw
	var park_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M8 1l4.7 5.8h-1.8l3 4H8.85v3.8h-1.7v-3.8H2.1l3-4H3.3z\"/>\n</svg>\n";
	// ../../design/icons/pharmacy.svg?raw
	var pharmacy_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\">\n  <g transform=\"rotate(45 8 8)\"><path fill-rule=\"evenodd\" d=\"M8 .9a3.4 3.4 0 0 1 3.4 3.4v3.1H4.6V4.3A3.4 3.4 0 0 1 8 .9zM4.6 8.6h6.8v3.1a3.4 3.4 0 0 1-6.8 0zm1.5 1.4v1.7a1.9 1.9 0 0 0 3.8 0V10z\"/></g>\n</svg>\n";
	// ../../design/icons/restaurant.svg?raw
	var restaurant_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M3.4 1.5h1.1v3.7h.75V1.5h1.1v3.7h.75V1.5h1.1v4.3a2.4 2.4 0 0 1-1.6 2.25v6.45H4.95V8.05A2.4 2.4 0 0 1 3.4 5.8zM12.7 1.5v13h-1.6V9.6H9.6V5.9c0-2.2 1.2-4 3.1-4.4z\"/>\n</svg>\n";
	// ../../design/icons/school.svg?raw
	var school_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M7.3 4.1C5.8 2.9 3.7 2.5 1.4 2.9v9.6c2.3-.4 4.4 0 5.9 1.2zM8.7 4.1c1.5-1.2 3.6-1.6 5.9-1.2v9.6c-2.3-.4-4.4 0-5.9 1.2z\"/>\n</svg>\n";
	// ../../design/icons/supermarket.svg?raw
	var supermarket_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\">\n  <path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M1.2 2.4h1.9l1.9 7.6h7.4\"/><path fill-rule=\"evenodd\" d=\"M3.9 3.9h10.8l-1.6 5H5.2zM6 11.4a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8zM11.5 11.4a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z\"/>\n</svg>\n";
	// ../../design/icons/train.svg?raw
	var train_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M4.9 1.2h6.2a2.2 2.2 0 0 1 2.2 2.2v6.2a2 2 0 0 1-2 2H4.7a2 2 0 0 1-2-2V3.4a2.2 2.2 0 0 1 2.2-2.2zM4.2 3.4v3h3.15v-3zM8.65 3.4v3h3.15v-3zM5.2 8.1a.95.95 0 1 0 0 1.9.95.95 0 0 0 0-1.9zM10.8 8.1a.95.95 0 1 0 0 1.9.95.95 0 0 0 0-1.9z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.9 12.7l-1.3 1.9M11.1 12.7l1.3 1.900\"/>\n</svg>\n";
	var design_tokens_default = {
		attribution: [
			{
				"text": "© Wimogo",
				"url": "https://dankyungu.github.io/wimogo/"
			},
			{
				"text": "© OpenStreetMap contributors",
				"url": "https://www.openstreetmap.org/copyright"
			},
			{
				"text": "© OpenMapTiles",
				"url": "https://openmaptiles.org/"
			}
		],
		font: {
			"regular": "WimogoSans-Regular",
			"medium": "WimogoSans-Medium",
			"semibold": "WimogoSans-SemiBold"
		},
		theme: {
			"light": {
				"land": {
					"background": "#ECEFF5",
					"residential": "#E6E9F2",
					"commercial": "#F6E9E4",
					"industrial": "#E1E1EF",
					"quarry": "#EFE0D8",
					"quarryTexture": "#D9BBAA",
					"hospital": "#FDE4EA",
					"school": "#F6EDD4",
					"cemetery": "#DBEAE2",
					"sand": "#F8EBD0",
					"farmland": "#E9F1E6",
					"grass": "#D3F1DC",
					"park": "#B8EACB",
					"wood": "#A8E1BF",
					"wetland": "#CBE8E4",
					"ice": "#EAF4FB"
				},
				"water": {
					"fill": "#9EC9FB",
					"line": "#7FB3F7",
					"shore": "#BBD8FD"
				},
				"building": {
					"fill": "#DFE2ED",
					"outline": "#CACFDF",
					"shadow": "#C2C8D9",
					"volume": "#F6F7FC"
				},
				"boundary": {
					"country": "#7D7BA6",
					"region": "#A9A8C6"
				},
				"road": {
					"motorway": "#FB9F6C",
					"motorwayCasing": "#DE7239",
					"major": "#FFD2AF",
					"majorCasing": "#EDAA7D",
					"minor": "#FFFFFF",
					"minorCasing": "#CBD0DF",
					"unpaved": "#F3E4D3",
					"unpavedCasing": "#C4A98D",
					"path": "#B09F8C",
					"rail": "#A9AFC0",
					"oneway": "#8D95AB"
				},
				"label": {
					"country": "#3A3D5C",
					"city": "#1B2033",
					"town": "#343B52",
					"district": "#5D647D",
					"road": "#3C435A",
					"water": "#1F4F9E",
					"halo": "#FFFFFF"
				},
				"shield": {
					"fill": "#FFFFFF",
					"border": "#DE7239",
					"text": "#94481F"
				},
				"badge": {
					"glyph": "#FFFFFF",
					"ring": "#FFFFFF"
				},
				"poi": {
					"market": "#E8297F",
					"food": "#F0531A",
					"shop": "#7A4DFF",
					"health": "#EE3148",
					"education": "#CC7400",
					"fuel": "#00957F",
					"worship": "#8B62DE",
					"finance": "#0A84DD",
					"lodging": "#C438C6",
					"transport": "#2F66FF",
					"civic": "#5870A6",
					"leisure": "#0F9D4E"
				},
				"overlay": {
					"route": "#2F55F0",
					"routeCasing": "#1B369F",
					"courier": "#1B2033",
					"pin": "#EB4215",
					"userLocation": "#2F55F0",
					"zone": "#2F55F0"
				},
				"ui": {
					"surface": "#FFFFFF",
					"text": "#1B2033",
					"muted": "#5D647B",
					"border": "#E6E9F2",
					"accent": "#2F55F0",
					"onAccent": "#FFFFFF",
					"sunken": "#F0F2F8"
				},
				"material": {
					"surfaceOpacity": .96,
					"edge": "#1B2747",
					"edgeOpacity": .05,
					"highlight": "#FFFFFF",
					"highlightOpacity": 1,
					"shadow": "#17213F"
				},
				"elevation": {
					"control": [[
						1,
						3,
						0,
						.12
					]],
					"card": [[
						1,
						3,
						0,
						.06
					], [
						8,
						28,
						-4,
						.16
					]],
					"lifted": [[
						2,
						6,
						0,
						.06
					], [
						20,
						48,
						-8,
						.24
					]]
				}
			},
			"dark": {
				"land": {
					"background": "#121622",
					"residential": "#171D2C",
					"commercial": "#221F2D",
					"industrial": "#1E1F36",
					"quarry": "#2A2124",
					"quarryTexture": "#4A3833",
					"hospital": "#2F1D2B",
					"school": "#27242A",
					"cemetery": "#152722",
					"sand": "#28251F",
					"farmland": "#152220",
					"grass": "#13302A",
					"park": "#10402F",
					"wood": "#0F4331",
					"wetland": "#122D33",
					"ice": "#1E2A3A"
				},
				"water": {
					"fill": "#163A75",
					"line": "#1C478C",
					"shore": "#235396"
				},
				"building": {
					"fill": "#232B40",
					"outline": "#313B56",
					"shadow": "#0B0E17",
					"volume": "#262F47"
				},
				"boundary": {
					"country": "#8684B8",
					"region": "#4E4F73"
				},
				"road": {
					"motorway": "#A0572B",
					"motorwayCasing": "#1A1218",
					"major": "#6C4E44",
					"majorCasing": "#17131A",
					"minor": "#353E5E",
					"minorCasing": "#0E111B",
					"unpaved": "#584C42",
					"unpavedCasing": "#83705D",
					"path": "#7A6B5E",
					"rail": "#566080",
					"oneway": "#8E99B8"
				},
				"label": {
					"country": "#C6C8E6",
					"city": "#F1F3FA",
					"town": "#CBD0E0",
					"district": "#949CB6",
					"road": "#E9ECF6",
					"water": "#8FBDFB",
					"halo": "#121622"
				},
				"shield": {
					"fill": "#2A1F22",
					"border": "#B0602F",
					"text": "#F5B896"
				},
				"badge": {
					"glyph": "#FFFFFF",
					"ring": "#121622"
				},
				"poi": {
					"market": "#E8297F",
					"food": "#F0531A",
					"shop": "#7A4DFF",
					"health": "#EE3148",
					"education": "#CC7400",
					"fuel": "#00957F",
					"worship": "#8B62DE",
					"finance": "#0A84DD",
					"lodging": "#C438C6",
					"transport": "#2F66FF",
					"civic": "#5870A6",
					"leisure": "#0F9D4E"
				},
				"overlay": {
					"route": "#6A8BFF",
					"routeCasing": "#23377F",
					"courier": "#F1F3FA",
					"pin": "#FF7A4D",
					"userLocation": "#6A8BFF",
					"zone": "#6A8BFF"
				},
				"ui": {
					"surface": "#1B2131",
					"text": "#F1F3FA",
					"muted": "#A2AAC2",
					"border": "#333D56",
					"accent": "#6A8BFF",
					"onAccent": "#0E1220",
					"sunken": "#262E42"
				},
				"material": {
					"surfaceOpacity": .95,
					"edge": "#C9D4FF",
					"edgeOpacity": .08,
					"highlight": "#DCE4FF",
					"highlightOpacity": .05,
					"shadow": "#000000"
				},
				"elevation": {
					"control": [[
						1,
						3,
						0,
						.3
					]],
					"card": [[
						1,
						3,
						0,
						.3
					], [
						8,
						28,
						-4,
						.5
					]],
					"lifted": [[
						2,
						6,
						0,
						.3
					], [
						20,
						48,
						-8,
						.6
					]]
				}
			}
		},
		textSize: {
			"country": [
				[1, 11],
				[4, 14],
				[6, 18]
			],
			"region": [[4, 9.5], [7, 12]],
			"city": [
				[4, 11.5],
				[8, 15],
				[12, 21]
			],
			"town": [[7, 11], [12, 15]],
			"village": [[10, 10.5], [14, 13]],
			"district": [[11, 10], [15, 12.5]],
			"road": [
				[12, 10],
				[15, 12],
				[18, 14.5]
			],
			"water": [[6, 10.5], [14, 13]],
			"poi": [[14, 10.5], [18, 12.5]],
			"housenumber": [[17, 10]],
			"shield": [[8, 9], [14, 10.5]]
		},
		lineWidth: {
			"motorway": [
				[5, .8],
				[8, 1.6],
				[12, 3.4],
				[14, 6],
				[18, 28]
			],
			"major": [
				[7, .5],
				[10, 1.4],
				[12, 2.6],
				[14, 5],
				[18, 25]
			],
			"medium": [
				[9, .4],
				[12, 1.8],
				[14, 4],
				[18, 22]
			],
			"minor": [
				[12, .6],
				[14, 2.2],
				[16, 7],
				[18, 18]
			],
			"service": [
				[14, .8],
				[16, 3],
				[18, 9]
			],
			"path": [[14, .8], [18, 2.5]],
			"rail": [
				[8, .5],
				[14, 1.2],
				[18, 3]
			],
			"casing": [
				[12, .4],
				[14, .8],
				[18, 1.6]
			],
			"waterway": [
				[8, .5],
				[14, 2],
				[18, 8]
			],
			"boundaryCountry": [
				[1, .6],
				[6, 1.4],
				[12, 2.4]
			],
			"boundaryRegion": [
				[4, .5],
				[8, 1],
				[12, 1.6]
			],
			"route": [
				[10, 4],
				[14, 6],
				[18, 10]
			],
			"shore": [
				[8, .6],
				[12, 2],
				[16, 4]
			]
		},
		opacity: {
			"zoneFill": .12,
			"building": .95,
			"tunnel": .45,
			"boundaryBand": .16
		},
		radius: {
			"inner": 8,
			"control": 12,
			"card": 16
		},
		materialBlurPx: 16,
		brand: {
			"cobalt": "#2F55F0",
			"breeze": "#A9C1FF",
			"sky": "#DCE7FF",
			"ink": "#141B34",
			"copper": "#FF6A2B",
			"apricot": "#FFA873",
			"lagoon": "#3FB6FF",
			"leaf": "#16B364",
			"sun": "#FFBE2E",
			"sand": "#FFDDB0"
		}
	};
	// src/palette.ts
	var { brand } = design_tokens_default;
	var palettes = {
		day: {
			street: "#FFFFFF",
			block: "#E6EBF9",
			building: "#D0D9F1",
			shade: "rgb(60 84 160 / 0.13)",
			roofWarm: brand.apricot,
			roofSun: "#FFD15C",
			roofBlue: "#8CCBFF",
			park: "#A9E8C1",
			tree: "#33BE73",
			school: "#FFE9AE",
			hospital: "#FFD5DE",
			commercial: "#FFDCC8",
			square: "#FFF1D2",
			pitch: "#5FD08F",
			water: "#56B9FF",
			shore: "#9FD8FF",
			avenue: "#FF9159",
			avenueEdge: "#F2722F",
			rail: "#8E9BBE",
			ballast: "#D5DCEE",
			train: brand.cobalt,
			car: "#FFFFFF",
			carDark: brand.ink,
			boat: "#FFFFFF",
			lift: "rgb(20 27 52 / 0.16)",
			cloud: "rgb(255 255 255 / 0.94)",
			pin: "#EB4215",
			label: brand.ink,
			halo: "#FFFFFF"
		},
		night: {
			street: "#3A4668",
			block: "#1B2338",
			building: "#2A3553",
			shade: "rgb(6 10 24 / 0.28)",
			roofWarm: "#A2593A",
			roofSun: "#9A7A31",
			roofBlue: "#3568A6",
			park: "#14513A",
			tree: "#259763",
			school: "#4A3F27",
			hospital: "#4B2738",
			commercial: "#46302B",
			square: "#3B3427",
			pitch: "#1E7A4E",
			water: "#1D62C4",
			shore: "#2F7BE0",
			avenue: "#D86A32",
			avenueEdge: "#8F4319",
			rail: "#5D6A91",
			ballast: "#2A3350",
			train: "#8EA6FF",
			car: "#FFFFFF",
			carDark: "#0C1122",
			boat: "#FFFFFF",
			lift: "rgb(0 0 0 / 0.4)",
			cloud: "rgb(120 140 190 / 0.42)",
			pin: "#FF6A3D",
			label: "#FFFFFF",
			halo: "#141B34"
		}
	};
	var COBALT = brand.cobalt;
	var poi = design_tokens_default.theme.light.poi;
	// src/icons.ts
	var files = /* #__PURE__ */ Object.assign({
		"../../../design/icons/bank.svg": bank_default,
		"../../../design/icons/cafe.svg": cafe_default,
		"../../../design/icons/fuel.svg": fuel_default,
		"../../../design/icons/hospital.svg": hospital_default,
		"../../../design/icons/hotel.svg": hotel_default,
		"../../../design/icons/market.svg": market_default,
		"../../../design/icons/park.svg": park_default,
		"../../../design/icons/pharmacy.svg": pharmacy_default,
		"../../../design/icons/restaurant.svg": restaurant_default,
		"../../../design/icons/school.svg": school_default,
		"../../../design/icons/supermarket.svg": supermarket_default,
		"../../../design/icons/train.svg": train_default
	});
	/** The place icons as canvas paths, on a 16 × 16 grid. */
	var glyphs = /* @__PURE__ */ new Map();
	for (const [file, source] of Object.entries(files)) {
		const glyph = {
			fill: new Path2D(),
			lines: []
		};
		const svg = new DOMParser().parseFromString(source, "image/svg+xml");
		for (const path of svg.querySelectorAll("path")) {
			const shape = new Path2D(path.getAttribute("d") ?? "");
			const group = path.closest("g")?.transform.baseVal.consolidate()?.matrix;
			const placed = new Path2D();
			placed.addPath(shape, group);
			const width = Number(path.getAttribute("stroke-width"));
			if (width) glyph.lines.push({
				path: placed,
				width
			});
			else glyph.fill.addPath(placed);
		}
		for (const circle of svg.querySelectorAll("circle")) {
			const [x, y, r] = [
				"cx",
				"cy",
				"r"
			].map((name) => Number(circle.getAttribute(name)));
			glyph.fill.moveTo((x ?? 0) + (r ?? 0), y ?? 0);
			glyph.fill.arc(x ?? 0, y ?? 0, r ?? 0, 0, Math.PI * 2);
		}
		glyphs.set(file.replace(/^.*\/|\.svg$/g, ""), glyph);
	}
	/** Draws an icon with its middle at (x, y). */
	function drawGlyph(ctx, name, x, y, size, colour) {
		const glyph = glyphs.get(name);
		if (!glyph) return;
		ctx.save();
		ctx.translate(x, y);
		ctx.scale(size / 16, size / 16);
		ctx.translate(-8, -8);
		ctx.fillStyle = colour;
		ctx.strokeStyle = colour;
		ctx.lineCap = "round";
		ctx.lineJoin = "round";
		ctx.fill(glyph.fill, "evenodd");
		for (const { path, width } of glyph.lines) {
			ctx.lineWidth = width;
			ctx.stroke(path);
		}
		ctx.restore();
	}
	var categoryColour = (category) => poi[category];
	// src/motion.ts
	var { snappy, gentle, lively } = {
		durationMs: {
			"firstLoadFade": 250,
			"tileCrossFade": 250,
			"labelFade": 300,
			"markerAppear": 180,
			"markerSelect": 150,
			"routeDraw": 400,
			"themeSwitch": 400,
			"buildingRise": 500
		},
		camera: {
			"minDurationMs": 600,
			"maxDurationMs": 1500
		},
		easing: {
			"easeOut": [
				.16,
				1,
				.3,
				1
			],
			"standard": [
				.2,
				0,
				0,
				1
			]
		},
		marker: {
			"appearFromScale": .6,
			"selectedScale": 1.15,
			"selectedLiftPx": 4
		},
		building: { "riseFromZoom": 16 },
		reducedMotion: {
			"fadeDurationMs": 0,
			"cameraDurationScale": .5
		},
		frameRate: {
			"target": 60,
			"minimum": 30
		},
		spring: {
			"snappy": {
				"stiffness": 520,
				"damping": 34
			},
			"gentle": {
				"stiffness": 240,
				"damping": 26
			},
			"lively": {
				"stiffness": 380,
				"damping": 20
			}
		},
		touch: {
			"pressScale": .96,
			"pressMs": 80,
			"holdMs": 260,
			"longPressMs": 480,
			"echoMs": 520
		}
	}.spring;
	var springs = {
		snappy,
		gentle,
		lively
	};
	var clamp = (v, low = 0, high = 1) => Math.max(low, Math.min(high, v));
	/** How much of a stretch is behind: 0 before `start`, 1 after `start + length`. */
	var part$1 = (at, start, length) => clamp((at - start) / length);
	var smooth = (v) => v * v * (3 - 2 * v);
	var mix = (a, b, share) => a + (b - a) * share;
	/** Where a spring is, some seconds after it was let go: 0 is the start, 1 the goal. */
	function sprung(name, seconds) {
		if (seconds <= 0) return 0;
		const { stiffness, damping } = springs[name];
		const decay = damping / 2;
		const swing = Math.sqrt(Math.max(1, stiffness - decay * decay));
		const wave = Math.cos(swing * seconds) + decay / swing * Math.sin(swing * seconds);
		return 1 - Math.exp(-decay * seconds) * wave;
	}
	/** A value that is pulled to its goal by a spring, for goals that change at any moment. */
	var Pull = class {
		value;
		goal;
		#speed = 0;
		#name;
		constructor(value, name) {
			this.value = value;
			this.goal = value;
			this.#name = name;
		}
		step(seconds) {
			const { stiffness, damping } = springs[this.#name];
			const slices = Math.max(1, Math.ceil(seconds / .004));
			const slice = seconds / slices;
			for (let i = 0; i < slices; i++) {
				this.#speed += (stiffness * (this.goal - this.value) - damping * this.#speed) * slice;
				this.value += this.#speed * slice;
			}
			return this.value;
		}
		/** Goes there without a move. */
		jump(value = this.goal) {
			this.goal = value;
			this.value = value;
			this.#speed = 0;
		}
		get resting() {
			return Math.abs(this.goal - this.value) < 5e-4 && Math.abs(this.#speed) < .005;
		}
	};
	// src/town.ts
	var SAIL = new Path2D("M50 0A50 50 0 0 1 50 100H15A15 15 0 0 1 0 85V50A50 50 0 0 1 50 0Z");
	var COLUMNS = [
		-2100,
		-1900,
		-1700,
		-1470,
		-1240,
		-1010,
		-780,
		-560,
		-330,
		-120,
		110,
		340,
		560,
		780,
		1010,
		1240,
		1470,
		1700,
		1900,
		2100
	];
	var ROWS = [
		-1900,
		-1700,
		-1500,
		-1290,
		-1080,
		-850,
		-640,
		-430,
		-200,
		20,
		240,
		450,
		660,
		880,
		1090,
		1300,
		1500,
		1700,
		1900
	];
	var AVENUE = 20;
	var RAILWAY = -430;
	var ROUNDABOUT = {
		x: -330,
		y: AVENUE
	};
	var widthOfRow = (y) => y === AVENUE ? 104 : y === RAILWAY ? 66 : 24;
	/** Blocks that are not plain streets of houses, by their top left corner. */
	var KINDS = {
		"-780 450": "square",
		"-560 -200": "school",
		"110 240": "hospital",
		"-120 -640": "commercial",
		"780 20": "commercial",
		"-1010 20": "commercial",
		"1010 -640": "school",
		"-1240 660": "school",
		"560 880": "hospital",
		"-560 660": "commercial",
		"110 -850": "commercial",
		"-330 240": "park",
		"780 -430": "park",
		"-1010 -200": "park",
		"1010 240": "park",
		"-330 -850": "park",
		"110 660": "park",
		"-780 880": "park",
		"560 -1080": "park",
		"-1470 240": "park",
		"1470 -200": "park",
		"-1240 -1080": "park",
		"340 1300": "park",
		"-1010 -430": "pitch",
		"1010 660": "pitch"
	};
	var seed = 11;
	function chance() {
		seed = seed + 0x6d2b79f5 | 0;
		let v = Math.imul(seed ^ seed >>> 15, seed | 1);
		v ^= v + Math.imul(v ^ v >>> 7, v | 61);
		return ((v ^ v >>> 14) >>> 0) / 4294967296;
	}
	/** A path as points at even distances, so that things can move along it. */
	function track(d, count) {
		const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
		path.setAttribute("d", d);
		const length = path.getTotalLength();
		const points = Array.from({ length: count + 1 }, (_, i) => {
			const { x, y } = path.getPointAtLength(length * i / count);
			return {
				x,
				y
			};
		});
		return {
			shape: new Path2D(d),
			length,
			points
		};
	}
	/** A point of a track, from 0 (start) to 1 (end). */
	function along({ points }, share) {
		const at = Math.max(0, Math.min(1, share)) * (points.length - 1);
		const i = Math.min(points.length - 2, Math.floor(at));
		const a = points[i];
		const b = points[i + 1];
		return {
			x: mix(a.x, b.x, at - i),
			y: mix(a.y, b.y, at - i)
		};
	}
	var river = track("M120 -2100C60 -1700 320 -1600 250 -1300C150 -900 480 -560 335 -200S420 270 800 430S1250 900 1400 1250S1500 1800 1750 2100", 320);
	var boulevards = [track("M-2100 -760C-1500 -780 -1080 -760 -860 -440S-560 20 -330 20", 160), track("M-330 20C-170 20 -200 330 -160 560S-60 1100 200 1500S500 1900 600 2100", 160)];
	/** From the ground up. */
	var ORDER = [
		"block",
		"square",
		"school",
		"hospital",
		"commercial",
		"park",
		"pitch",
		"building",
		"roofWarm",
		"roofSun",
		"roofBlue",
		"shade",
		"lift",
		"white",
		"marketRed",
		"marketBlue",
		"marketSun",
		"marketGreen"
	];
	var MARKET = {
		white: "#FFFFFF",
		marketRed: "#F0386B",
		marketBlue: "#2F80F5",
		marketSun: "#FFB21E",
		marketGreen: "#16B364"
	};
	var TILE = 640;
	var ground = /* @__PURE__ */ new Map();
	var greenery = /* @__PURE__ */ new Map();
	function layer(tiles, x, y, name, detail = "layers") {
		const column = Math.floor(x / TILE);
		const row = Math.floor(y / TILE);
		const key = `${column} ${row}`;
		let tile = tiles.get(key);
		if (!tile) {
			const middle = {
				x: (column + .5) * TILE,
				y: (row + .5) * TILE
			};
			tile = {
				layers: /* @__PURE__ */ new Map(),
				coarse: /* @__PURE__ */ new Map(),
				...middle,
				reach: 584.4
			};
			tiles.set(key, tile);
		}
		let path = tile[detail].get(name);
		if (!path) {
			path = new Path2D();
			tile[detail].set(name, path);
		}
		return path;
	}
	/** A rectangle of a layer, drawn in both details. `x` and `y` of the tile decide where it is kept. */
	function box(tile, name, [x, y, w, h], round) {
		layer(ground, tile.x, tile.y, name).roundRect(x, y, w, h, round);
		layer(ground, tile.x, tile.y, name, "coarse").rect(x, y, w, h);
	}
	function circle(path, x, y, r) {
		path.moveTo(x + r, y);
		path.arc(x, y, r, 0, Math.PI * 2);
	}
	var tree = (x, y, r) => circle(layer(greenery, x, y, "tree"), x, y, r);
	/** Whether a rectangle stays clear of a track by some distance. */
	function clear(x, y, w, h, { points }, distance) {
		return points.every((p) => {
			const dx = Math.max(x - p.x, 0, p.x - x - w);
			const dy = Math.max(y - p.y, 0, p.y - y - h);
			return Math.hypot(dx, dy) > distance;
		});
	}
	function house(x, y, w, h) {
		if (!clear(x, y, w, h, river, 84)) return;
		if (!boulevards.every((road) => clear(x, y, w, h, road, 46))) return;
		if (Math.hypot(x + w / 2 - ROUNDABOUT.x, y + h / 2 - ROUNDABOUT.y) < 130) return;
		const paint = chance();
		box({
			x,
			y
		}, paint < .07 ? "roofWarm" : paint < .12 ? "roofSun" : paint < .17 ? "roofBlue" : "building", [
			x,
			y,
			w,
			h
		], 5);
		if (h > w) box({
			x,
			y
		}, "shade", [
			x + w / 2,
			y,
			w / 2,
			h
		], [
			0,
			5,
			5,
			0
		]);
		else box({
			x,
			y
		}, "shade", [
			x,
			y + h / 2,
			w,
			h / 2
		], [
			0,
			0,
			5,
			5
		]);
	}
	function parasols(x, y, w, h) {
		const colours = [
			"marketRed",
			"marketSun",
			"marketBlue",
			"marketGreen"
		];
		for (let row = 0; row < 4; row++) for (let column = 0; column < 4; column++) {
			if (row === 1 && column === 2) continue;
			const cx = x + (column + .5) * w / 4;
			const cy = y + (row + .5) * h / 4;
			const r = 17;
			circle(layer(ground, x, y, "lift"), cx + 3, cy + 4, r);
			circle(layer(ground, x, y, "white"), cx, cy, r);
			const paint = layer(ground, x, y, colours[(row * 3 + column) % 4] ?? "marketRed");
			for (let i = 0; i < 4; i++) {
				const from = i * Math.PI / 2 + row * .4;
				paint.moveTo(cx, cy);
				paint.arc(cx, cy, r, from, from + Math.PI / 4);
				paint.closePath();
			}
		}
	}
	var pitches = [];
	for (let i = 0; i < COLUMNS.length - 1; i++) for (let j = 0; j < ROWS.length - 1; j++) {
		const left = COLUMNS[i];
		const top = ROWS[j];
		const bottom = ROWS[j + 1];
		const x = left + 12;
		const y = top + widthOfRow(top) / 2;
		const w = COLUMNS[i + 1] - left - 24;
		const h = bottom - widthOfRow(bottom) / 2 - y;
		const kind = KINDS[`${left} ${top}`] ?? "block";
		box({
			x,
			y
		}, kind, [
			x,
			y,
			w,
			h
		], 14);
		if (kind === "park") for (let n = 0; n < 12; n++) {
			const tx = x + (n % 4 + .28 + chance() * .44) * (w / 4);
			const ty = y + (Math.floor(n / 4) + .28 + chance() * .44) * (h / 3);
			const r = 9 + chance() * 10;
			if (boulevards.every((road) => clear(tx, ty, 1, 1, road, 44 + r))) tree(tx, ty, r);
		}
		else if (kind === "square") parasols(x + 8, y + 8, w - 16, h - 16);
		else if (kind === "pitch") pitches.push({
			x: x + 14,
			y: y + 14,
			w: w - 28,
			h: h - 28
		});
		else {
			const across = Math.max(2, Math.round(w / 62));
			const step = (w - 16) / across;
			for (let a = 0; a < across; a++) for (const upper of [true, false]) {
				if (chance() < .13) {
					const ty = upper ? y + 26 + chance() * 20 : y + h - 26 - chance() * 20;
					const tx = x + 8 + (a + .5) * step;
					if (clear(tx, ty, 1, 1, river, 90) && boulevards.every((r) => clear(tx, ty, 1, 1, r, 54))) tree(tx, ty, 8 + chance() * 5);
					continue;
				}
				const deep = Math.min(h / 2 - 12, 36 + chance() * (h / 2 - 50));
				house(x + 12 + a * step, upper ? y + 10 : y + h - 10 - deep, step - 8, deep);
			}
		}
	}
	for (let x = -2080; x < 2100; x += 52) {
		if (COLUMNS.some((column) => Math.abs(column - x) < 24) || Math.abs(x - 372) < 96 || Math.abs(x - ROUNDABOUT.x) < 104) continue;
		tree(x, -18, 8);
		tree(x, 58, 8);
	}
	var CARS = [
		{
			from: 100,
			speed: 92,
			lane: 9,
			paint: "car"
		},
		{
			from: 760,
			speed: 78,
			lane: 9,
			paint: "roofSun"
		},
		{
			from: 1500,
			speed: 86,
			lane: 9,
			paint: "carDark"
		},
		{
			from: 2600,
			speed: 98,
			lane: 9,
			paint: "car"
		},
		{
			from: 3400,
			speed: 80,
			lane: 9,
			paint: "train"
		},
		{
			from: 400,
			speed: -84,
			lane: -9,
			paint: "car"
		},
		{
			from: 1250,
			speed: -98,
			lane: -9,
			paint: "train"
		},
		{
			from: 2050,
			speed: -76,
			lane: -9,
			paint: "roofSun"
		},
		{
			from: 2900,
			speed: -90,
			lane: -9,
			paint: "car"
		},
		{
			from: 3800,
			speed: -82,
			lane: -9,
			paint: "carDark"
		}
	];
	var LOOP = 4200;
	var wrap = (v, length) => (v % length + length) % length;
	function drawSail(ctx, x, y, width, turn, paint) {
		ctx.save();
		ctx.translate(x, y);
		ctx.rotate(turn);
		ctx.scale(width / 100, width / 100);
		ctx.translate(-50, -50);
		ctx.fillStyle = paint;
		ctx.fill(SAIL);
		ctx.restore();
	}
	/** From the town to the canvas, in pixels. */
	function project(camera, p) {
		const cos = Math.cos(camera.lean) * camera.zoom;
		const sin = Math.sin(camera.lean) * camera.zoom;
		const dx = p.x - camera.x;
		const dy = p.y - camera.y;
		return {
			x: camera.at.x + cos * dx - sin * dy,
			y: camera.at.y + sin * dx + cos * dy
		};
	}
	/** From the canvas to the town. */
	function unproject(camera, p) {
		const cos = Math.cos(camera.lean) / camera.zoom;
		const sin = Math.sin(camera.lean) / camera.zoom;
		const dx = p.x - camera.at.x;
		const dy = p.y - camera.at.y;
		return {
			x: camera.x + cos * dx + sin * dy,
			y: camera.y - sin * dx + cos * dy
		};
	}
	/** Makes the canvas draw in units of the town. */
	function enter(ctx, camera, ratio) {
		const { zoom, lean, at } = camera;
		const cos = Math.cos(lean) * zoom;
		const sin = Math.sin(lean) * zoom;
		ctx.setTransform(ratio * cos, ratio * sin, -ratio * sin, ratio * cos, ratio * (at.x - cos * camera.x + sin * camera.y), ratio * (at.y - sin * camera.x - cos * camera.y));
	}
	function drawTown(ctx, camera, view, time, colour) {
		enter(ctx, camera, view.ratio);
		const middle = unproject(camera, {
			x: view.width / 2,
			y: view.height / 2
		});
		const reach = Math.hypot(view.width, view.height) / 2 / camera.zoom;
		const seen = (x, y, extra) => Math.hypot(x - middle.x, y - middle.y) < reach + extra;
		const paint = (name) => MARKET[name] ?? colour[name];
		ctx.fillStyle = colour.street;
		ctx.fillRect(middle.x - reach, middle.y - reach, reach * 2, reach * 2);
		const coarse = camera.zoom * view.ratio < .62;
		const tiles = [...ground.values()].filter((tile) => seen(tile.x, tile.y, tile.reach));
		for (const name of ORDER) {
			ctx.fillStyle = paint(name);
			for (const tile of tiles) {
				const path = coarse && tile.coarse.get(name) || tile.layers.get(name);
				if (path) ctx.fill(path);
			}
		}
		ctx.strokeStyle = "rgb(255 255 255 / 0.85)";
		ctx.lineWidth = 3;
		for (const { x, y, w, h } of pitches) {
			if (!seen(x, y, 260)) continue;
			ctx.beginPath();
			ctx.roundRect(x, y, w, h, 3);
			ctx.moveTo(x + w / 2, y);
			ctx.lineTo(x + w / 2, y + h);
			ctx.moveTo(x + w / 2 + 22, y + h / 2);
			ctx.arc(x + w / 2, y + h / 2, 22, 0, Math.PI * 2);
			ctx.rect(x, y + h / 2 - 26, 22, 52);
			ctx.rect(x + w - 22, y + h / 2 - 26, 22, 52);
			ctx.stroke();
		}
		ctx.lineCap = "butt";
		for (const [width, name] of [
			[152, "park"],
			[112, "shore"],
			[96, "water"]
		]) {
			ctx.lineWidth = width;
			ctx.strokeStyle = colour[name];
			ctx.stroke(river.shape);
		}
		for (let i = 0; i < 11; i++) {
			const { x, y } = along(river, wrap(i / 11 + time * .0036, 1));
			if (!seen(x, y, 60)) continue;
			ctx.save();
			ctx.translate(x + (i % 2 ? 16 : -16), y);
			ctx.rotate(-camera.lean);
			ctx.fillStyle = colour.shore;
			ctx.beginPath();
			ctx.ellipse(0, 16, 21, 4.5, 0, 0, Math.PI * 2);
			ctx.fill();
			drawSail(ctx, 0, 0, 28, Math.sin(time * 1.7 + i * 2.3) * .09, colour.boat);
			ctx.restore();
		}
		ctx.fillStyle = colour.ballast;
		ctx.fillRect(-2200, -443, 4400, 26);
		ctx.strokeStyle = colour.rail;
		ctx.lineWidth = 17;
		ctx.setLineDash([3, 9]);
		ctx.beginPath();
		ctx.moveTo(-2200, RAILWAY);
		ctx.lineTo(2200, RAILWAY);
		ctx.stroke();
		ctx.setLineDash([]);
		ctx.fillStyle = colour.train;
		const engine = wrap(time * 130 + 2300, 5200) - 2600;
		for (let i = 0; i < 5; i++) {
			ctx.beginPath();
			ctx.roundRect(engine - i * 84, -441, 78, 22, i ? 5 : [
				5,
				11,
				11,
				5
			]);
			ctx.fill();
		}
		ctx.fillStyle = "rgb(255 255 255 / 0.55)";
		for (let i = 0; i < 5; i++) {
			ctx.beginPath();
			ctx.roundRect(engine - i * 84 + 10, -433, 52, 6, 3);
			ctx.fill();
		}
		ctx.lineCap = "round";
		for (const [width, name] of [
			[92, "street"],
			[46, "avenueEdge"],
			[38, "avenue"]
		]) {
			ctx.strokeStyle = colour[name];
			ctx.fillStyle = colour[name];
			ctx.lineWidth = width;
			for (const { shape } of boulevards) ctx.stroke(shape);
			if (name === "street") continue;
			ctx.fillRect(-2200, AVENUE - width / 2, 4400, width);
		}
		for (const [r, name] of [
			[92, "street"],
			[73, "avenueEdge"],
			[69, "avenue"],
			[32, "park"]
		]) {
			ctx.fillStyle = colour[name];
			ctx.beginPath();
			ctx.arc(ROUNDABOUT.x, ROUNDABOUT.y, r, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.save();
		ctx.translate(ROUNDABOUT.x, ROUNDABOUT.y);
		ctx.rotate(-camera.lean);
		drawSail(ctx, 0, 0, 30, 0, colour.boat);
		ctx.restore();
		for (const car of CARS) {
			const x = wrap(car.from + car.speed * time, LOOP) - LOOP / 2;
			if (!seen(x, AVENUE, 40)) continue;
			const near = Math.max(0, 1 - ((x - ROUNDABOUT.x) / 74) ** 2);
			const y = AVENUE + car.lane + Math.sign(car.lane) * 41 * Math.sqrt(near);
			ctx.fillStyle = colour[car.paint];
			ctx.beginPath();
			ctx.roundRect(x - 13, y - 6, 26, 12, 5);
			ctx.fill();
			ctx.fillStyle = colour.lift;
			ctx.beginPath();
			ctx.roundRect(x - 5 + Math.sign(car.speed) * 1.5, y - 4.5, 9, 9, 2.5);
			ctx.fill();
		}
		ctx.fillStyle = colour.tree;
		for (const tile of greenery.values()) {
			const path = tile.layers.get("tree");
			if (path && seen(tile.x, tile.y, tile.reach)) ctx.fill(path);
		}
	}
	var STOPS = [
		[-560, 450],
		[110, 450],
		[110, AVENUE],
		[560, AVENUE],
		[560, -310]
	];
	var TURN$1 = 44;
	/** From the market to the house: along the streets, with round corners. */
	var trip = (() => {
		let d = `M${STOPS[0]}`;
		for (let i = 1; i < STOPS.length - 1; i++) {
			const [a, b, c] = STOPS.slice(i - 1, i + 2);
			const toward = (p) => {
				const length = Math.hypot(p[0] - b[0], p[1] - b[1]);
				return [b[0] + (p[0] - b[0]) / length * TURN$1, b[1] + (p[1] - b[1]) / length * TURN$1];
			};
			d += `L${toward(a)}Q${b} ${toward(c)}`;
		}
		return track(`${d}L${STOPS.at(-1)}`, 400);
	})();
	var HOME$1 = {
		x: 560,
		y: -310
	};
	/** The trip as a calm eye follows it: corners become wide curves. */
	function followed(share) {
		let x = 0;
		let y = 0;
		for (let k = -6; k <= 6; k++) {
			const p = along(trip, share + k * .011);
			x += p.x / 13;
			y += p.y / 13;
		}
		return {
			x,
			y
		};
	}
	function heading(share, reach) {
		const a = along(trip, share - reach);
		const b = along(trip, share + reach);
		return Math.atan2(b.y - a.y, b.x - a.x);
	}
	/** The best view of the whole trip in a room, with the map turned between two angles. */
	function fitTrip(room, least, most) {
		let best = {
			x: 0,
			y: 0,
			zoom: 0,
			lean: least
		};
		for (let lean = least; lean <= most + .001; lean += .05) {
			const cos = Math.cos(lean);
			const sin = Math.sin(lean);
			const xs = trip.points.map((p) => cos * p.x - sin * p.y);
			const ys = trip.points.map((p) => sin * p.x + cos * p.y);
			const [left, right] = [Math.min(...xs), Math.max(...xs)];
			const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
			const zoom = Math.min(room.width / (right - left), room.height / (bottom - top));
			if (zoom <= best.zoom) continue;
			const [mx, my] = [(left + right) / 2, (top + bottom) / 2];
			best = {
				x: cos * mx + sin * my,
				y: cos * my - sin * mx,
				zoom,
				lean
			};
		}
		return best;
	}
	// src/marks.ts
	/** The places of the made-up town. The first one starts the trip. */
	var PLACES = [
		{
			name: "Marché central",
			near: "près du Marché central",
			street: "Rue du Marché",
			icon: "market",
			category: "market",
			x: -670,
			y: 552
		},
		{
			name: "Pharmacie du Marché",
			near: "près de la Pharmacie du Marché",
			street: "Rue du Marché",
			icon: "pharmacy",
			category: "health",
			x: -446,
			y: 372
		},
		{
			name: "Supermarché du Marché",
			near: "près du Supermarché",
			street: "Rue des Artisans",
			icon: "supermarket",
			category: "shop",
			x: -890,
			y: 380
		},
		{
			name: "Restaurant Le Baobab",
			near: "près du Restaurant Le Baobab",
			street: "Rue des Artisans",
			icon: "restaurant",
			category: "food",
			x: -440,
			y: 735
		},
		{
			name: "École du Fleuve",
			near: "près de l’École du Fleuve",
			street: "Rue des Écoles",
			icon: "school",
			category: "education",
			x: -446,
			y: -120
		},
		{
			name: "Hôpital du Fleuve",
			near: "près de l’Hôpital du Fleuve",
			street: "Rue du Pont",
			icon: "hospital",
			category: "health",
			x: 226,
			y: 345
		},
		{
			name: "Station du Pont",
			near: "près de la Station du Pont",
			street: "Avenue du Fleuve",
			icon: "fuel",
			category: "fuel",
			x: 212,
			y: -92
		},
		{
			name: "Banque du Port",
			near: "près de la Banque du Port",
			street: "Rue du Pont",
			icon: "bank",
			category: "finance",
			x: 0,
			y: 345
		},
		{
			name: "Hôtel des Voiles",
			near: "près de l’Hôtel des Voiles",
			street: "Avenue du Fleuve",
			icon: "hotel",
			category: "lodging",
			x: 890,
			y: 132
		},
		{
			name: "Café de la Gare",
			near: "près du Café de la Gare",
			street: "Quai de la Gare",
			icon: "cafe",
			category: "food",
			x: 690,
			y: -250
		},
		{
			name: "Gare centrale",
			near: "près de la Gare centrale",
			street: "Quai de la Gare",
			icon: "train",
			category: "transport",
			x: -8,
			y: -520
		},
		{
			name: "Parc des Palmiers",
			near: "près du Parc des Palmiers",
			street: "Rue des Palmiers",
			icon: "park",
			category: "leisure",
			x: 892,
			y: -312
		}
	];
	var ACROSS = [
		[-640, "Rue de la Colline"],
		[-430, "Quai de la Gare"],
		[-200, "Rue des Écoles"],
		[20, "Avenue du Fleuve"],
		[240, "Rue du Jardin"]
	];
	var DOWN = [
		[340, "Quai des Pêcheurs"],
		[560, "Rue des Palmiers"],
		[780, "Rue du Parc"],
		[1010, "Rue des Tisserands"]
	];
	/** The nearest street and the nearest place, like the pin-to-address request of the API. */
	function addressAt(p) {
		const streets = [...ACROSS.map(([y, name]) => ({
			name,
			away: Math.abs(p.y - y)
		})), ...DOWN.map(([x, name]) => ({
			name,
			away: Math.abs(p.x - x)
		}))].sort((a, b) => a.away - b.away);
		const [place] = PLACES.toSorted((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y));
		return {
			street: streets[0]?.name ?? "",
			near: place
		};
	}
	function dot(ctx, x, y, r) {
		ctx.beginPath();
		ctx.arc(x, y, r, 0, Math.PI * 2);
		ctx.fill();
	}
	/** A place of the map: a white icon on a sail in the colour of its category. */
	function drawBadge(ctx, at, size, { icon, category }) {
		if (size <= 1) return;
		drawSail(ctx, at.x, at.y, size * 1.16, 0, "#FFFFFF");
		drawSail(ctx, at.x, at.y, size, 0, categoryColour(category));
		drawGlyph(ctx, icon, at.x, at.y, size * .56, "#FFFFFF");
	}
	function drawLabel(ctx, text, at, size, { label, halo }) {
		ctx.font = `600 ${size}px "Wimogo Sans", system-ui, sans-serif`;
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.lineJoin = "round";
		ctx.lineWidth = size * .34;
		ctx.strokeStyle = halo;
		ctx.strokeText(text, at.x, at.y);
		ctx.fillStyle = label;
		ctx.fillText(text, at.x, at.y);
	}
	/** The sail turned into a pin. Its corner stands at `at`, whatever its size or tilt. */
	function drawPin(ctx, at, size, paint, options) {
		if (size <= 1) return;
		const { icon, lift = 0, tilt = 0 } = options;
		ctx.fillStyle = options.shadow;
		ctx.beginPath();
		const spread = 1 + lift / 60;
		ctx.ellipse(at.x, at.y + 1, size * .24 * spread, size * .085 * spread, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.save();
		ctx.translate(at.x, at.y - lift);
		ctx.rotate(tilt);
		ctx.translate(0, -size * .62);
		drawSail(ctx, 0, 0, size * 1.14, -Math.PI / 4, "#FFFFFF");
		drawSail(ctx, 0, 0, size, -Math.PI / 4, paint);
		if (icon) drawGlyph(ctx, icon, 0, 0, size * .54, "#FFFFFF");
		else {
			ctx.fillStyle = "#FFFFFF";
			dot(ctx, 0, 0, size * .18);
		}
		ctx.restore();
	}
	/**
	* Shows that the pin can be moved, for a pin of this size at this place: calm ground around it,
	* rings that leave it, and four arrows. `beat` goes from 0 to 1 with every ring.
	*/
	function drawInvitation(ctx, at, size, beat, strength, { pin, halo }) {
		if (strength <= .01) return;
		const y = at.y - size * .5;
		ctx.save();
		ctx.fillStyle = halo;
		ctx.globalAlpha = .62 * strength;
		dot(ctx, at.x, y, size * 1.62 * (.6 + .4 * strength));
		ctx.strokeStyle = pin;
		for (const late of [0, .5]) {
			const age = (beat + late) % 1;
			ctx.globalAlpha = .75 * strength * (1 - age) ** 1.4;
			ctx.lineWidth = size * .07 * (1 - age * .6);
			ctx.beginPath();
			ctx.arc(at.x, y, size * (.66 + .96 * (1 - (1 - age) ** 2)), 0, Math.PI * 2);
			ctx.stroke();
		}
		const reach = size * (1.06 + .13 * Math.sin(Math.PI * (beat * 2 % 1)) ** 2) * (.7 + .3 * strength);
		ctx.globalAlpha = strength;
		ctx.lineCap = "round";
		ctx.lineJoin = "round";
		for (let i = 0; i < 4; i++) {
			ctx.save();
			ctx.translate(at.x, y);
			ctx.rotate(i * Math.PI / 2);
			ctx.beginPath();
			ctx.moveTo(reach, -size * .13);
			ctx.lineTo(reach + size * .13, 0);
			ctx.lineTo(reach, size * .13);
			for (const [width, paint] of [[.19, halo], [.085, pin]]) {
				ctx.lineWidth = size * width;
				ctx.strokeStyle = paint;
				ctx.stroke();
			}
			ctx.restore();
		}
		ctx.restore();
	}
	/** A ring on the ground, where something was put down. `age` goes from 0 to 1. */
	function drawLanding(ctx, at, size, age, paint) {
		if (age <= 0 || age >= 1) return;
		ctx.save();
		ctx.globalAlpha = .8 * (1 - age);
		ctx.strokeStyle = paint;
		ctx.lineWidth = size * .09 * (1 - age * .7);
		ctx.beginPath();
		ctx.arc(at.x, at.y, size * (.15 + .95 * (1 - (1 - age) ** 3)), 0, Math.PI * 2);
		ctx.stroke();
		ctx.restore();
	}
	/** The route from one share of the trip to another. On foot it is a row of dots. */
	function drawRoute(ctx, camera, from, to, { width, dotted = false }, line = trip) {
		if (to <= from) return;
		const last = line.points.length - 1;
		ctx.beginPath();
		const start = project(camera, along(line, from));
		ctx.moveTo(start.x, start.y);
		for (let i = Math.ceil(from * last); i < to * last; i++) {
			const p = project(camera, line.points[i]);
			ctx.lineTo(p.x, p.y);
		}
		const end = project(camera, along(line, to));
		ctx.lineTo(end.x, end.y);
		ctx.lineCap = "round";
		ctx.lineJoin = "round";
		if (dotted) ctx.setLineDash([.01, width * 1.7]);
		for (const [w, paint] of [[width * 1.6, "#FFFFFF"], [width, COBALT]]) {
			ctx.lineWidth = w;
			ctx.strokeStyle = paint;
			ctx.stroke();
		}
		ctx.setLineDash([]);
	}
	/** The traveller: a small sail whose corner points forward. `rings` spread on arrival. */
	function drawTraveller(ctx, camera, share, size, colour, rings = 0) {
		if (size <= 1) return;
		const at = project(camera, along(trip, share));
		if (rings > 0 && rings < 1) {
			ctx.save();
			ctx.fillStyle = COBALT;
			ctx.globalAlpha = .3 * (1 - rings);
			dot(ctx, at.x, at.y, size * (.5 + 1.4 * (1 - (1 - rings) ** 2)));
			ctx.restore();
		}
		ctx.fillStyle = colour.lift;
		dot(ctx, at.x, at.y + size * .06, size * .54);
		ctx.fillStyle = "#FFFFFF";
		dot(ctx, at.x, at.y, size * .5);
		const turn = heading(clamp(share, .001, .999), .012) + camera.lean - Math.PI * 3 / 4;
		drawSail(ctx, at.x, at.y, size * .52, turn, COBALT);
	}
	// src/stage.ts
	/** Runs the pictures: only while they are on screen, and never faster than the screen. */
	var calm = matchMedia("(prefers-reduced-motion: reduce)");
	var dark = matchMedia("(prefers-color-scheme: dark)");
	var motion = {
		paused: false,
		/** The real map lies over the page: nothing below it is worth drawing. */
		covered: false,
		get reduced() {
			return calm.matches;
		}
	};
	function isNight() {
		const { theme } = document.documentElement.dataset;
		return theme ? theme === "dark" : dark.matches;
	}
	var wakers = /* @__PURE__ */ new Set();
	/** Lets every picture draw again, after a choice or a scroll. */
	function wake() {
		for (const waker of wakers) waker();
	}
	calm.addEventListener("change", wake);
	function play(canvas, scene) {
		const ctx = canvas.getContext("2d");
		let size = {
			width: 0,
			height: 0,
			ratio: 1
		};
		let visible = false;
		let frame = 0;
		let last = 0;
		let time = 0;
		/** Share of the full sharpness. It goes down when this device cannot keep up. */
		let sharp = 1;
		let slow = 0;
		/** Gives up some sharpness after a run of slow frames. Smooth motion matters more. */
		function watch(milliseconds) {
			slow = Math.max(0, slow + (milliseconds > 24 ? 1 : -.5));
			if (slow < 12 || size.ratio <= 1) return;
			slow = 0;
			sharp *= .75;
			resize();
		}
		function tick(now) {
			if (last) watch(now - last);
			const seconds = last ? Math.min(.05, (now - last) / 1e3) : 1 / 60;
			last = now;
			const still = motion.paused || motion.reduced;
			if (!still) time += seconds;
			const moving = scene.frame(ctx, size, time, seconds);
			if (visible && !motion.covered && (moving || !still)) frame = requestAnimationFrame(tick);
			else {
				frame = 0;
				last = 0;
			}
		}
		function start() {
			if (visible && !motion.covered && !frame && size.width) frame = requestAnimationFrame(tick);
		}
		function resize() {
			const { clientWidth: width, clientHeight: height } = canvas;
			if (!width || !height) return;
			const most = Math.sqrt(52e5 / (width * height));
			size = {
				width,
				height,
				ratio: Math.max(1, sharp * Math.min(2, most, devicePixelRatio || 1))
			};
			canvas.width = Math.round(width * size.ratio);
			canvas.height = Math.round(height * size.ratio);
			scene.layout?.(size);
			if (visible) scene.frame(ctx, size, time, 0);
			start();
		}
		function repaint() {
			if (!size.width) return;
			scene.layout?.(size);
			start();
		}
		new ResizeObserver(resize).observe(canvas);
		const texts = new ResizeObserver(repaint);
		for (const element of scene.beside ?? []) texts.observe(element);
		new MutationObserver(repaint).observe(document.documentElement, { attributeFilter: ["data-theme"] });
		dark.addEventListener("change", repaint);
		new IntersectionObserver(([entry]) => {
			visible = entry?.isIntersecting ?? false;
			start();
		}).observe(canvas);
		wakers.add(start);
	}
	// src/device.ts
	/** The small phone beside the code: it shows what the chosen lines do. */
	function runDevice(canvas) {
		let task = "map";
		let since = -9;
		let clock = 0;
		let colour = palettes.day;
		let from;
		let now;
		let views;
		const found = PLACES.slice(0, 3);
		const pins = found.map(() => new Pull(0, "lively"));
		const ends = new Pull(0, "lively");
		play(canvas, {
			layout({ width, height }) {
				colour = palettes[isNight() ? "night" : "day"];
				const at = {
					x: width / 2,
					y: height / 2
				};
				const way = fitTrip({
					width: width * .62,
					height: height * .5
				}, -1.2, -.7);
				views = {
					map: {
						x: -40,
						y: 60,
						zoom: height / 1250,
						lean: -.2,
						at
					},
					find: {
						x: -668,
						y: 440,
						zoom: width / 640,
						lean: -.1,
						at
					},
					route: {
						...way,
						at: {
							x: at.x,
							y: height * .45
						}
					}
				};
			},
			frame(ctx, size, time, seconds) {
				clock += seconds;
				if (!views) return false;
				const goal = views[task];
				const share = motion.reduced ? 1 : smooth(part$1(clock, since, 1.1));
				const start = from ?? goal;
				now = {
					x: mix(start.x, goal.x, share),
					y: mix(start.y, goal.y, share),
					zoom: Math.exp(mix(Math.log(start.zoom), Math.log(goal.zoom), share)),
					lean: mix(start.lean, goal.lean, share),
					at: goal.at
				};
				const camera = now;
				const arrived = clock - since;
				pins.forEach((pin, i) => {
					pin.goal = task === "find" && (motion.reduced || arrived > .6 + i * .13) ? 1 : 0;
				});
				ends.goal = task === "route" ? 1 : 0;
				for (const pull of [...pins, ends]) motion.reduced ? pull.jump() : pull.step(seconds);
				drawTown(ctx, camera, size, time, colour);
				ctx.setTransform(size.ratio, 0, 0, size.ratio, 0, 0);
				PLACES.forEach((place, i) => {
					if (!(task === "find" ? pins[i]?.value : 0)) drawBadge(ctx, project(camera, place), 24, place);
				});
				found.forEach((place, i) => {
					const scale = pins[i]?.value ?? 0;
					drawPin(ctx, project(camera, place), 44 * scale, categoryColour(place.category), {
						icon: place.icon,
						shadow: colour.lift
					});
				});
				if (ends.value > .02) {
					const drawn = task === "route" ? smooth(part$1(arrived, .5, 1)) : ends.value;
					const round = motion.reduced ? 0 : (arrived - 1.7) % 7 / 5.4;
					const ridden = arrived > 1.7 ? smooth(part$1(round, 0, 1)) : 0;
					drawRoute(ctx, camera, ridden, drawn, { width: 8 });
					drawPin(ctx, project(camera, HOME$1), 40 * ends.value, colour.pin, { shadow: colour.lift });
					drawTraveller(ctx, camera, ridden, 40 * ends.value, colour);
				}
				return share < 1 || [...pins, ends].some((pull) => !pull.resting) || arrived < 2;
			}
		});
		return (next) => {
			from = now;
			task = next;
			since = clock;
			wake();
		};
	}
	// src/gate.ts
	/**
	* The button that opens the real map has a window in the shape of the sail. Behind it a
	* rider crosses the town, and under a pointer the window opens over the whole button.
	*/
	/** The town is painted once, and the picture slides behind the windows. */
	var WIDTH = 1240;
	var HEIGHT = 720;
	var RATIO = 1.5;
	var camera = {
		x: 0,
		y: 0,
		zoom: .27,
		lean: -.1,
		at: {
			x: WIDTH / 2,
			y: HEIGHT / 2
		}
	};
	var pictures = /* @__PURE__ */ new Map();
	function townPicture(night) {
		let picture = pictures.get(night);
		if (!picture) {
			picture = document.createElement("canvas");
			picture.width = WIDTH * RATIO;
			picture.height = HEIGHT * RATIO;
			const size = {
				width: WIDTH,
				height: HEIGHT,
				ratio: RATIO
			};
			drawTown(picture.getContext("2d"), camera, size, 0, palettes[night ? "night" : "day"]);
			pictures.set(night, picture);
		}
		return picture;
	}
	/** One trip, in seconds, and the glide back to its start. */
	var TRIP = 15;
	var BACK = 2.4;
	function runGates(buttons) {
		for (const button of buttons) {
			const canvas = button.querySelector("canvas");
			let night = false;
			play(canvas, {
				layout() {
					night = isNight();
				},
				frame(ctx, { width, height, ratio }, time) {
					const at = motion.reduced ? TRIP * .42 : (time + 3) % 17.4;
					const ridden = part$1(at, 0, TRIP);
					const back = smooth(part$1(at, TRIP, BACK));
					const [end, start] = [followed(ridden), followed(0)];
					const middle = project(camera, {
						x: mix(end.x, start.x, back),
						y: mix(end.y, start.y, back)
					});
					const x = width - height / 2 - middle.x;
					const y = height / 2 - middle.y;
					ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
					ctx.drawImage(townPicture(night), x, y, WIDTH, HEIGHT);
					const here = {
						...camera,
						at: {
							x: camera.at.x + x,
							y: camera.at.y + y
						}
					};
					drawRoute(ctx, here, back > 0 ? 0 : ridden, back > 0 ? back : 1, { width: 5 });
					const size = 19 * (back > 0 ? Math.abs(1 - 2 * back) : 1);
					drawTraveller(ctx, here, back > .5 ? 0 : ridden, size, palettes[night ? "night" : "day"]);
					return false;
				}
			});
		}
	}
	// src/name.ts
	/**
	* The name opens into its meaning. The page holds the whole sentence, "World in motion, go", so
	* it is there without a script. Out of view its letters stand together as the name, with the sail
	* in front of them like in the logo. In view the sail goes ahead, the letters follow it, and the
	* sail lands as a pin.
	*/
	/** Milliseconds: the name stands long enough to be read, then its letters leave one by one. */
	var READ = 420;
	var STEP = 80;
	function openName(line) {
		const parts = [...line.querySelectorAll("b, i, s")];
		const tip = parts.at(-1);
		const letters = parts.filter((part) => part.tagName === "B");
		/** Finds the way of every part back to its place in the name. */
		function measure() {
			const front = tip.offsetWidth * 1.3;
			const width = letters.reduce((sum, letter) => sum + letter.offsetWidth, front);
			const start = getComputedStyle(line).textAlign === "center" ? (line.clientWidth - width) / 2 : 0;
			let x = start + front;
			let turn = letters.length;
			let up = 0;
			for (const part of parts) {
				const own = part.tagName === "B";
				if (part === tip) x = start;
				if (own) turn--;
				part.style.setProperty("--x", `${x - part.offsetLeft}px`);
				if (part !== tip) up = parts[0].offsetTop - part.offsetTop;
				part.style.setProperty("--y", `${up}px`);
				part.style.setProperty("--wait", `${READ + (part === tip ? 0 : (turn + 1) * STEP)}ms`);
				if (own) x += part.offsetWidth;
			}
		}
		function shut() {
			if (motion.reduced) return;
			line.classList.add("shut", "still");
			measure();
		}
		shut();
		document.fonts.ready.then(measure);
		new ResizeObserver(measure).observe(line);
		new IntersectionObserver(([entry]) => {
			if (!entry?.isIntersecting) shut();
			else if (entry.intersectionRatio > .9) {
				line.classList.remove("still");
				line.offsetWidth;
				line.classList.remove("shut");
			}
		}, { threshold: [0, .95] }).observe(line);
	}
	// src/samples.ts
	/**
	* The code beside the phone. Every name here exists in `sdks/ios`, `sdks/android` and
	* `services/gateway`, and the answers are those of `contract/v1`.
	*/
	var samples = {
		map: {
			swift: `import SwiftUI
import WimogoMaps

struct ShopMap: View {
    let kolwezi = Coordinate(
        latitude: -10.7167, longitude: 25.4667
    )

    var body: some View {
        WimogoMap(
            configuration: configuration,
            center: kolwezi,
            zoom: 13
        )
    }
}`,
			kotlin: `import com.wimogo.maps.Coordinate
import com.wimogo.maps.compose.WimogoMap

@Composable
fun ShopMap() {
    val kolwezi = Coordinate(-10.7167, 25.4667)

    WimogoMap(
        configuration = configuration,
        center = kolwezi,
        zoom = 13.0,
        modifier = Modifier.fillMaxSize(),
    )
}`,
			http: `# Two ready styles, for any MapLibre map
curl https://cdn.example.com/v1/styles/wimogo-light.json
curl https://cdn.example.com/v1/styles/wimogo-dark.json

{
  "version": 8,
  "name": "Wimogo Light",
  "sources": { … },
  "layers": [ … ]
}`
		},
		find: {
			swift: `// Once, when the app starts
Wimogo.configure(configuration)

let places = try await Wimogo.suggest(
    "march",
    near: kolwezi
)

places[0].name      // "Marché Central"
places[0].category  // "amenity/marketplace"
places[0].coordinate`,
			kotlin: `// Once, when the app starts
Wimogo.configure(configuration)

val places = Wimogo.suggest(
    "march",
    near = kolwezi,
)

places[0].name      // "Marché Central"
places[0].category  // "amenity/marketplace"
places[0].coordinate`,
			http: `curl -H "X-Wimogo-Key: YOUR_KEY" \\
  "https://api.example.com/v1/suggest?q=march&lat=-10.72&lon=25.47"

{
  "places": [{
    "name": "Marché Central",
    "label": "Marché Central, Avenue Kasa-Vubu, Kolwezi",
    "category": "amenity/marketplace",
    "coordinate": { "latitude": -10.7139, "longitude": 25.4721 }
  }]
}`
		},
		route: {
			swift: `let route = try await Wimogo.route(
    from: shop,
    to: home,
    profile: .motorbike
)

route.distanceMeters   // 3200
route.durationSeconds  // 540
route.coordinates      // the line to draw`,
			kotlin: `val route = Wimogo.route(
    from = shop,
    to = home,
    profile = RouteProfile.MOTORBIKE,
)

route.distanceMeters   // 3200
route.durationSeconds  // 540
route.coordinates      // the line to draw`,
			http: `curl https://api.example.com/v1/route \\
  -H "X-Wimogo-Key: YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "profile": "motorbike",
    "points": [
      { "latitude": -10.72, "longitude": 25.47 },
      { "latitude": -10.70, "longitude": 25.48 }
    ]
  }'

{ "route": { "distanceMeters": 3200, "durationSeconds": 540, … } }`
		}
	};
	var WORDS = /(#.*$|(?<![:"])\/\/.*$)|("(?:[^"\\]|\\.)*")|\b(import|struct|let|var|some|val|fun|try|await|curl)\b|(@\w+)|\b(\d+(?:\.\d+)?)\b/gm;
	/** The code as nodes, with comments, texts, words of the language and numbers marked. */
	function highlight(code) {
		const nodes = [];
		let last = 0;
		for (const match of code.matchAll(WORDS)) {
			nodes.push(document.createTextNode(code.slice(last, match.index)));
			const kind = [
				"note",
				"text",
				"word",
				"word",
				"number"
			][match.slice(1).findIndex(Boolean)] ?? "";
			const span = document.createElement("span");
			span.className = kind;
			span.textContent = match[0];
			nodes.push(span);
			last = match.index + match[0].length;
		}
		nodes.push(document.createTextNode(code.slice(last)));
		return nodes;
	}
	// src/assets/map-day.webp
	var map_day_default = new URL("assets/map-day.webp", document.currentScript && document.currentScript.tagName.toUpperCase() === "SCRIPT" && document.currentScript.src || document.baseURI).href;
	// src/assets/map-night.webp
	var map_night_default = new URL("assets/map-night.webp", document.currentScript && document.currentScript.tagName.toUpperCase() === "SCRIPT" && document.currentScript.src || document.baseURI).href;
	// src/story.ts
	/**
	* One picture for the whole first half of the page. The scroll position is the only clock of
	* the story: 0 is the title, and every whole number after it is a step.
	*/
	/** The opening, in seconds: a sail turns into a pin, and its dot opens into the town. */
	var TURN = .45;
	var DOT = .75;
	var OPEN = 1.55;
	var OPENED = 3;
	/** The story, in steps. */
	var GROW = [.16, .62];
	var PICK = [.5, 1.6];
	var DROP = [1.6, 4.36];
	var LINE = [2.6, .45];
	var RIDE = [3.46, .82];
	var CLOSE = [4.34, .2];
	var REAL = [4.56, .36];
	/**
	* Until somebody moves the pin, it shows that it can be moved. In seconds: one round, the rings
	* in it, and the small trip that the pin makes by itself, once to each side.
	*/
	var ROUND$1 = 4.4;
	var BEAT = 2.2;
	var AWAY = [1.5, .75];
	function tellStory(section, listeners) {
		const canvas = section.querySelector(".stage > canvas");
		const steps = [...section.querySelectorAll(".intro, .beat")];
		const card = section.querySelector(".card");
		const frameOfSheets = section.querySelector(".sheets");
		const sheets = [...section.querySelectorAll(".sheet")];
		const beads = [...section.querySelectorAll(".beads button")];
		const veil = section.querySelector(".veil");
		const title = section.querySelector(".title");
		const grab = section.querySelector(".grab");
		const credit = section.querySelector(".credit");
		let colour = palettes.day;
		let stops = [];
		let shown = -1;
		let clock = 0;
		let wide = true;
		/** Pixels for one unit of the town when the town fills the canvas. */
		let unit = 1;
		let focus = {
			x: 0,
			y: 0
		};
		let hero = {
			x: 0,
			y: 0,
			body: 0
		};
		let whole = {
			x: 0,
			y: 0,
			zoom: 1,
			lean: 0
		};
		function layout({ width, height }) {
			colour = palettes[isNight() ? "night" : "day"];
			const top = section.getBoundingClientRect().top + scrollY;
			wide = width >= 900;
			unit = Math.max(width / 1900, height / 1190);
			const tallest = Math.max(...sheets.map((sheet) => sheet.offsetHeight));
			const around = card.offsetHeight - frameOfSheets.offsetHeight;
			const beside = wide ? card.offsetLeft + card.offsetWidth : 0;
			const above = wide ? height : height - tallest - around;
			card.style.top = wide ? `${Math.max(16, (height - tallest - around) / 2)}px` : "";
			fitCard();
			focus = {
				x: (beside + width) / 2,
				y: wide ? height / 2 : above / 2 + 10
			};
			whole = wide ? fitTrip({
				width: (width - beside) * .76,
				height: height * .68
			}, -.08, -.08) : fitTrip({
				width: width * .74,
				height: above * .62
			}, -1.05, .2);
			if (wide) {
				const body = Math.min(height * .8, width * .47);
				hero = {
					x: width - body / 2 - Math.max(28, width * .045),
					y: height / 2,
					body
				};
			} else {
				const text = title.offsetTop + title.offsetHeight;
				const body = clamp(Math.min(height, innerHeight - top) - text - 36, 260, width * .88);
				hero = {
					x: width / 2,
					y: text + body / 2 + 22,
					body
				};
			}
			stops = steps.map((step, i) => i === 0 ? 0 : top + step.offsetTop + step.offsetHeight / 2 - (innerHeight + top) / 2);
		}
		/** The step on the card. The card itself stays in its place through the whole story. */
		let open = -1;
		function fitCard() {
			const sheet = sheets[Math.max(0, open - 1)];
			if (sheet) frameOfSheets.style.height = `${sheet.offsetHeight}px`;
		}
		function turnCard(at) {
			const next = at < .55 ? 0 : clamp(Math.round(at), 1, sheets.length);
			if (next !== open) {
				open = next;
				card.toggleAttribute("data-on", open > 0);
				sheets.forEach((sheet, i) => {
					sheet.toggleAttribute("data-on", i === Math.max(0, open - 1));
				});
				beads.forEach((bead, i) => {
					if (i === open - 1) bead.setAttribute("aria-current", "step");
					else bead.removeAttribute("aria-current");
				});
				fitCard();
			}
			beads.forEach((bead, i) => {
				const share = part$1(at, i + .5, i === sheets.length - 1 ? .5 : 1);
				bead.style.setProperty("--full", share.toFixed(3));
			});
			const covered = smooth(part$1(at, 4.32, .1)) - smooth(part$1(at, 4.74, .14));
			veil.style.opacity = (smooth(part$1(at, .4, .35)) * (1 - covered)).toFixed(3);
		}
		/** Where the reader is in the story. */
		function wanted() {
			const next = stops.findIndex((stop) => stop > scrollY);
			if (next < 0) return steps.length - 1;
			if (next === 0) return 0;
			const [from, to] = [stops[next - 1], stops[next]];
			const at = next - 1 + (scrollY - from) / (to - from);
			return motion.reduced ? Math.round(at) : at;
		}
		let picked = PLACES[0];
		const eyeX = new Pull(picked.x, "gentle");
		const eyeY = new Pull(picked.y, "gentle");
		const pins = new Map(PLACES.map((place) => [place, new Pull(0, "lively")]));
		const badges = new Map(PLACES.map((place) => [place, new Pull(0, "lively")]));
		const pinX = new Pull(HOME$1.x, "snappy");
		const pinY = new Pull(HOME$1.y, "snappy");
		const pinIn = new Pull(0, "lively");
		const pinLift = new Pull(0, "lively");
		let held;
		let moved = false;
		/** A mouse is over the pin, so the pin waits for it. */
		let near = false;
		/** When the invitation began, on the clock that a pause stops. */
		let since = 0;
		const invitation = new Pull(0, "gentle");
		const away = new Pull(0, "gentle");
		/** When the pin was last put down, on the clock of the picture. */
		let landed = -9;
		const traveller = new Pull(0, "lively");
		let onFoot = false;
		/** When the route was last asked for, on the clock of the picture. */
		let asked = -9;
		const pulls = [
			eyeX,
			eyeY,
			pinX,
			pinY,
			pinIn,
			pinLift,
			invitation,
			away,
			traveller
		];
		const every = () => [
			...pulls,
			...pins.values(),
			...badges.values(),
			lens.x,
			lens.y,
			lens.scale
		];
		const lens = {
			x: new Pull(0, "gentle"),
			y: new Pull(0, "gentle"),
			scale: new Pull(1, "lively"),
			/** When a finger or a mouse last moved over the map. */
			led: -9,
			at: {
				x: 0,
				y: 0
			}
		};
		let mapNight;
		let turning = -9;
		function key(step, ridden, time) {
			if (step <= 0) {
				const drift = motion.reduced ? 0 : 1;
				return {
					x: -70 + Math.sin(time * .13) * 46 * drift,
					y: 40 + Math.cos(time * .11) * 30 * drift,
					zoom: hero.body / 1260,
					lean: -.2 + Math.sin(time * .07) * .03 * drift,
					at: {
						x: hero.x,
						y: hero.y
					}
				};
			}
			if (step === 1) return {
				x: eyeX.value,
				y: eyeY.value,
				zoom: unit * 1.5,
				lean: -.12,
				at: focus
			};
			if (step === 2) return {
				x: HOME$1.x + 30,
				y: HOME$1.y - 26,
				zoom: unit * 2,
				lean: .07,
				at: focus
			};
			if (step === 3) return {
				...whole,
				at: focus
			};
			const lean = -.1 + .26 * heading(ridden, .09);
			const calm = followed(ridden);
			const exact = along(trip, ridden);
			const settle = smooth(part$1(ridden, .8, .2));
			return {
				x: mix(calm.x, exact.x, settle),
				y: mix(calm.y, exact.y, settle),
				zoom: unit * mix(1.5, 1.75, settle),
				lean,
				at: focus
			};
		}
		/** Flies from step to step. Long ways go up first, so the town stays readable. */
		function look(at, ridden, time) {
			const from = clamp(Math.floor(at - .28), 0, 3);
			const share = smooth(part$1(at, from + .28, .5));
			const a = key(from, ridden, time);
			if (share <= 0) return a;
			const b = key(from + 1, ridden, time);
			if (share >= 1) return b;
			const far = Math.hypot(a.x - b.x, a.y - b.y) * Math.min(a.zoom, b.zoom) / 900;
			const rise = from === 0 ? 0 : Math.min(.55, far * .5) * Math.sin(Math.PI * share);
			return {
				x: mix(a.x, b.x, share),
				y: mix(a.y, b.y, share),
				zoom: Math.exp(mix(Math.log(a.zoom), Math.log(b.zoom), share) - rise),
				lean: mix(a.lean, b.lean, share),
				at: {
					x: mix(a.at.x, b.at.x, share),
					y: mix(a.at.y, b.at.y, share)
				}
			};
		}
		const maps = {
			day: new Image(),
			night: new Image()
		};
		let asleep = true;
		function fetchMaps() {
			if (!asleep) return;
			asleep = false;
			for (const [image, source] of [[maps.day, map_day_default], [maps.night, map_night_default]]) {
				image.decoding = "async";
				image.addEventListener("load", wake);
				image.src = source;
			}
		}
		function drawMap(ctx, image, size, near) {
			if (!image.naturalWidth) return;
			const scale = Math.max(size.width / image.naturalWidth, size.height / image.naturalHeight) * near;
			const [w, h] = [image.naturalWidth * scale, image.naturalHeight * scale];
			ctx.drawImage(image, (size.width - w) / 2, (size.height - h) / 2, w, h);
		}
		function drawReal(ctx, size, time, at) {
			const { width, height } = size;
			const far = Math.hypot(width, height) * 1.12;
			const opened = part$1(at, ...REAL);
			if (opened <= 0) return false;
			const night = mapNight ?? isNight();
			const near = mix(1.1, 1, smooth(part$1(at, REAL[0], .5)));
			ctx.save();
			if (opened < 1) sailClip(ctx, focus.x, focus.y, Math.max(1, far * 2 * smooth(opened) ** 1.6), 0);
			drawMap(ctx, night ? maps.night : maps.day, size, near);
			const body = Math.min(width * .5, height * .44);
			const free = wide ? width - focus.x : width / 2;
			const own = {
				x: focus.x + Math.sin(time * .31) * free * .42,
				y: focus.y + Math.sin(time * .47 + 1) * (wide ? height * .2 : height * .06)
			};
			const led = time - lens.led < 4 && !motion.reduced;
			lens.x.goal = led ? lens.at.x : own.x;
			lens.y.goal = led ? lens.at.y : own.y;
			if (opened < .3) {
				lens.x.jump(focus.x);
				lens.y.jump(focus.y);
			}
			const grown = motion.reduced ? 1 : smooth(part$1(clock, turning, .75));
			const wide2 = clock - turning < .75 || turning > 0 && grown < 1;
			const s = body * lens.scale.value * smooth(part$1(at, REAL[0] + .3, .14));
			const w = wide2 ? mix(s, far * 2.4, grown) : s;
			if (w > 1) {
				ctx.save();
				drawSail(ctx, lens.x.value, lens.y.value, w + 12, 0, "#FFFFFF");
				sailClip(ctx, lens.x.value, lens.y.value, w, 0);
				drawMap(ctx, night ? maps.day : maps.night, size, near);
				ctx.restore();
			}
			ctx.restore();
			return wide2;
		}
		function sailClip(ctx, x, y, w, turn) {
			const before = ctx.getTransform();
			ctx.translate(x, y);
			ctx.rotate(turn);
			ctx.scale(w / 100, w / 100);
			ctx.translate(-50, -50);
			ctx.clip(SAIL);
			ctx.setTransform(before);
		}
		const CLOUDS = [
			{
				x: -520,
				y: -330,
				s: 1
			},
			{
				x: 420,
				y: 330,
				s: 1.25
			},
			{
				x: 330,
				y: -470,
				s: .8
			}
		];
		/** Clouds float above the town: they pass faster than the ground. */
		function drawClouds(ctx, camera, time, at) {
			const alpha = 1 - part$1(at, .42, .24);
			if (alpha <= 0) return;
			ctx.save();
			ctx.globalAlpha = alpha;
			ctx.fillStyle = colour.cloud;
			const zoom = camera.zoom * 1.35;
			for (const { x, y, s } of CLOUDS) {
				const drift = ((x + time * 9 + 1100) % 2200 + 2200) % 2200 - 1100;
				ctx.save();
				ctx.translate(camera.at.x + (drift - camera.x * .4) * zoom, camera.at.y + (y - camera.y) * zoom);
				ctx.scale(zoom * s, zoom * s);
				ctx.beginPath();
				ctx.roundRect(-120, -14, 240, 62, 31);
				ctx.arc(-38, -14, 52, 0, Math.PI * 2);
				ctx.arc(42, -4, 40, 0, Math.PI * 2);
				ctx.fill();
				ctx.restore();
			}
			ctx.restore();
		}
		function frame(ctx, size, time, seconds) {
			const { width, height, ratio } = size;
			clock += seconds;
			const goal = wanted();
			if (shown < 0) {
				shown = goal;
				if (goal > .1) clock = OPENED;
			}
			if (motion.reduced) {
				clock = Math.max(clock, OPENED);
				shown = goal;
			} else shown += (goal - shown) * (1 - Math.exp(-seconds * 10));
			if (Math.abs(goal - shown) < 4e-4) shown = goal;
			const at = shown;
			turnCard(at);
			if (at > 1.2 || clock > 6) fetchMaps();
			const awake = clock > OPEN;
			PLACES.forEach((place, i) => {
				const badge = badges.get(place);
				const pin = pins.get(place);
				const chosen = place === picked && at > PICK[0] && at < PICK[1];
				badge.goal = awake && clock > 2.1 + i * .07 && !chosen ? 1 : 0;
				pin.goal = chosen ? 1 : 0;
			});
			eyeX.goal = picked.x;
			eyeY.goal = picked.y;
			pinIn.goal = at > DROP[0] && at < DROP[1] ? 1 : 0;
			const invites = !moved && !held && at > DROP[0] + .08 && at < 2.5;
			if (!invites) since = time;
			const round = (time - since) % ROUND$1;
			const alone = invites && !near && round > AWAY[0] && round < AWAY[0] + AWAY[1];
			invitation.goal = invites ? 1 : 0;
			away.goal = alone ? (time - since) / ROUND$1 % 2 < 1 ? 1 : -1 : 0;
			pinLift.goal = held ? 1 : alone ? .7 : near ? .35 : 0;
			if (at > 2.5 && !held) {
				pinX.goal = HOME$1.x;
				pinY.goal = HOME$1.y;
			}
			traveller.goal = at > 2.5 && at < DROP[1] ? 1 : 0;
			for (const pull of every()) motion.reduced ? pull.jump() : pull.step(seconds);
			const ridden = smooth(part$1(at, ...RIDE)) * .6 + part$1(at, ...RIDE) * .4;
			listeners.ridden(ridden);
			ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
			ctx.clearRect(0, 0, width, height);
			const closed = part$1(at, ...CLOSE) ** 1.5;
			const covered = closed >= 1;
			const real = part$1(at, ...REAL) >= 1 && maps.day.naturalWidth > 0;
			if (!covered) drawStory(ctx, size, time, at, ridden);
			let moving = false;
			if (closed > 0) {
				if (!real) {
					ctx.fillStyle = COBALT;
					ctx.beginPath();
					const far = Math.hypot(width, height) * 1.05;
					ctx.arc(focus.x, focus.y, far * closed, 0, Math.PI * 2);
					ctx.fill();
					const mark = smooth(part$1(at, CLOSE[0] + .08, .14));
					if (mark > 0) drawSail(ctx, focus.x, focus.y, 92 * mark, (1 - mark) * -.8, "#FFFFFF");
				}
				moving = drawReal(ctx, size, time, at);
			}
			credit.style.opacity = String(smooth(part$1(at, REAL[0] + .2, .12)));
			const reachable = at > DROP[0] + .02 && at < 2.5;
			if (grab.hidden === reachable) grab.hidden = !reachable;
			if (reachable) {
				const p = project(look(at, ridden, time), {
					x: pinX.value,
					y: pinY.value
				});
				grab.style.transform = `translate(${p.x}px, ${p.y}px)`;
			}
			return moving || shown !== goal || clock < 4.5 || every().some((pull) => !pull.resting);
		}
		function drawStory(ctx, size, time, at, ridden) {
			const { width, height, ratio } = size;
			const asPin = sprung("lively", (clock - TURN) * .62) - sprung("lively", (clock - OPEN) * .62);
			const grown = smooth(part$1(at, GROW[0], GROW[1] - GROW[0])) ** 1.4;
			const cover = Math.hypot(width, height) * 1.12;
			const body = mix(hero.body, cover, grown);
			const middle = {
				x: mix(hero.x, width / 2, grown),
				y: mix(hero.y, height / 2, grown) - asPin * hero.body * .08
			};
			const turn = -Math.PI / 4 * asPin;
			const opened = smooth(part$1(clock, OPEN, .95));
			const camera = look(at, ridden, time);
			ctx.save();
			if (grown < 1) sailClip(ctx, middle.x, middle.y, body, turn);
			if (opened > 0) {
				drawTown(ctx, camera, size, time, colour);
				ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
				const drawn = smooth(part$1(at, ...LINE)) * smooth(part$1(clock, asked, .9));
				const thick = clamp(camera.zoom * 17, 7, 14);
				if (at < DROP[1]) drawRoute(ctx, camera, ridden, drawn, {
					width: thick,
					dotted: onFoot
				});
				const close = smooth(part$1(camera.zoom / unit, 1.15, .3));
				const sign = mix(wide ? 32 : 28, wide ? 38 : 32, close);
				for (const place of PLACES) {
					const p = project(camera, place);
					const scale = badges.get(place).value;
					drawBadge(ctx, p, sign * scale, place);
					if (close > 0 && scale > .5) {
						ctx.globalAlpha = close * clamp(scale * 2 - 1);
						drawLabel(ctx, place.name, {
							x: p.x,
							y: p.y + sign * .5 + 14
						}, 13, colour);
						ctx.globalAlpha = 1;
					}
				}
				for (const place of PLACES) {
					const scale = pins.get(place).value;
					if (scale < .02) continue;
					const p = project(camera, place);
					drawPin(ctx, p, (wide ? 66 : 56) * scale, categoryColour(place.category), {
						icon: place.icon,
						shadow: colour.lift
					});
					ctx.globalAlpha = clamp(scale);
					drawLabel(ctx, place.name, {
						x: p.x,
						y: p.y + 20
					}, wide ? 17 : 15, colour);
					ctx.globalAlpha = 1;
				}
				if (pinIn.value > .02) {
					const p = project(camera, {
						x: pinX.value,
						y: pinY.value
					});
					const size1 = (wide ? 60 : 54) * mix(.72, 1, close) * mix(.6, 1, clamp(pinIn.value));
					drawInvitation(ctx, p, size1, motion.reduced ? .3 : (time - since) / BEAT % 1, clamp(invitation.value), colour);
					drawLanding(ctx, p, size1, part$1(clock, landed, .6), colour.pin);
					const step = away.value * size1 * .62;
					drawPin(ctx, {
						x: p.x + step,
						y: p.y
					}, size1, colour.pin, {
						lift: pinLift.value * 16 + (1 - pinIn.value) * 90,
						tilt: clamp((pinX.value - pinX.goal) * .004 + (away.value - away.goal) * .22, -.35, .35),
						shadow: colour.lift
					});
				}
				drawTraveller(ctx, camera, ridden, (wide ? 58 : 50) * mix(.8, 1, close) * traveller.value, colour, part$1(at, 4.26, .12));
				drawClouds(ctx, camera, time, at);
			}
			if (opened < 1) {
				const hole = mix(hero.body * .18 * sprung("lively", clock - DOT), hero.body * .78, opened);
				ctx.fillStyle = COBALT;
				ctx.beginPath();
				ctx.rect(-width, -height, width * 3, height * 3);
				if (opened > 0) ctx.arc(middle.x, middle.y, hole, 0, Math.PI * 2, true);
				ctx.fill();
				if (hole > 0) {
					ctx.globalAlpha = 1 - part$1(clock, OPEN, .4);
					ctx.fillStyle = "#FFFFFF";
					ctx.beginPath();
					ctx.arc(middle.x, middle.y, hole, 0, Math.PI * 2);
					ctx.fill();
				}
			}
			ctx.restore();
			if (grown < .6) {
				ctx.save();
				ctx.translate(middle.x, middle.y);
				ctx.rotate(turn);
				ctx.scale(body / 100, body / 100);
				ctx.translate(-50, -50);
				ctx.lineWidth = 2.6;
				ctx.strokeStyle = COBALT;
				ctx.globalAlpha = 1 - grown / .6;
				ctx.stroke(SAIL);
				ctx.restore();
			}
		}
		play(canvas, {
			layout,
			frame,
			beside: [title, ...sheets]
		});
		addEventListener("scroll", wake, { passive: true });
		function place(p) {
			moved = true;
			pinX.goal = clamp(p.x, HOME$1.x - 330, HOME$1.x + 420);
			pinY.goal = clamp(p.y, HOME$1.y - 240, HOME$1.y + 270);
			listeners.address(addressAt({
				x: pinX.goal,
				y: pinY.goal
			}));
			wake();
		}
		const local = (event) => {
			const box = canvas.getBoundingClientRect();
			return {
				x: event.clientX - box.left,
				y: event.clientY - box.top
			};
		};
		const cameraNow = () => look(shown, 0, 0);
		grab.addEventListener("pointerdown", (event) => {
			const p = project(cameraNow(), {
				x: pinX.goal,
				y: pinY.goal
			});
			const from = local(event);
			held = {
				x: p.x - from.x,
				y: p.y - from.y
			};
			grab.setPointerCapture(event.pointerId);
			wake();
		});
		grab.addEventListener("pointermove", (event) => {
			if (!held) return;
			const p = local(event);
			place(unproject(cameraNow(), {
				x: p.x + held.x,
				y: p.y + held.y
			}));
		});
		for (const name of ["pointerup", "pointercancel"]) grab.addEventListener(name, () => {
			held = void 0;
			if (!motion.reduced) landed = clock;
			wake();
		});
		grab.addEventListener("pointerenter", () => {
			near = true;
			wake();
		});
		grab.addEventListener("pointerleave", () => {
			near = false;
			wake();
		});
		grab.addEventListener("keydown", (event) => {
			const move = {
				ArrowLeft: [-24, 0],
				ArrowRight: [24, 0],
				ArrowUp: [0, -24],
				ArrowDown: [0, 24]
			}[event.key];
			if (!move) return;
			event.preventDefault();
			place({
				x: pinX.goal + (move[0] ?? 0),
				y: pinY.goal + (move[1] ?? 0)
			});
		});
		section.addEventListener("pointermove", (event) => {
			if (shown < 4.6) return;
			lens.at = local(event);
			lens.led = Number.POSITIVE_INFINITY;
			wake();
		}, { passive: true });
		section.addEventListener("pointerleave", () => {
			lens.led = -9;
		});
		const go = (step) => scrollTo({ top: Math.ceil(stops[step] ?? 0) });
		beads.forEach((bead, i) => {
			bead.addEventListener("click", () => go(i + 1));
		});
		card.addEventListener("focusin", ({ target }) => {
			const step = sheets.findIndex((sheet) => sheet.contains(target)) + 1;
			if (step > 0 && step !== open) go(step);
		});
		return {
			go,
			pick(place) {
				picked = place;
				wake();
			},
			travel(foot) {
				onFoot = foot;
				asked = motion.reduced ? -9 : clock;
				wake();
			},
			turn(toNight) {
				if ((mapNight ?? isNight()) === toNight) return;
				const settle = () => {
					mapNight = toNight;
					turning = -9;
					lens.scale.jump(0);
					lens.scale.goal = 1;
					listeners.theme(toNight);
					wake();
				};
				if (motion.reduced) return settle();
				turning = clock;
				setTimeout(settle, 760);
				wake();
			}
		};
	}
	// src/words.ts
	/**
	* The page in both languages. French is the main one: it stands in `index.html`, so it is
	* there before any script. An element with `data-t` or `data-label` has its English here.
	*/
	var english = {
		home: "Wimogo Maps, top of the page",
		app: "The app",
		how: "How it works",
		open: "Free and open",
		developers: "Developers",
		progress: "Progress",
		end: "End of the page",
		pause: "Pause motion",
		title: "A free map for every app.",
		lead: "Wimogo Maps turns OpenStreetMap into a clear, colourful map, with place search and routes. It starts in DR\xA0Congo.",
		map: "Open the map",
		explore: "Explore Lubumbashi",
		seeApp: "Discover the app",
		steps: "Steps",
		find: "Find a place",
		findText: "Type a few letters. The answers near the map come first, and the camera flies there.",
		query: "Search for a place",
		drop: "Put the pin on the right door",
		dropText: "Not every house has a number. Drag the pin: the street and the nearest place follow.",
		pin: "Address pin. Drag it, or use the arrow keys.",
		way: "Get the way there",
		wayText: "By motorbike, car or bicycle, or on foot, with the distance and the time.",
		ways: "Way of travelling",
		motorbike: "Motorbike",
		car: "Car",
		bicycle: "Bicycle",
		walk: "On foot",
		distance: "3.2 km",
		follow: "Follow the ride",
		followText: "The camera turns with the road. The rider glides from one position to the next, without a jump.",
		real: "And this is the real map",
		realText: "The town was a drawing. This is Lubumbashi, drawn by Wimogo from OpenStreetMap. Move the sail to see the other half of the day.",
		light: "Style of the map",
		day: "Day",
		night: "Night",
		pocket: "Wimogo Maps, in your pocket.",
		pocketText: "Find a place, compare the ways there, and let the app guide you. It is coming to iPhone and Android soon.",
		soon: "Soon on",
		shot1: "The city, even offline",
		shot1Text: "The maps and places of Kinshasa, Lubumbashi and Kolwezi are already in the app. Only a new route needs a connection.",
		shot2: "Several ways to choose from",
		shot2Text: "By motorbike, car or bicycle, or on foot: compare the times, then go.",
		shot3: "A voice that guides you",
		shot3Text: "Every turn is spoken aloud and drawn on the road, by day and by night.",
		name: "Wimogo, for “World in motion, go”",
		nameText: "The name says what the map does: the world in motion, and you on your way.",
		places: "The places people look for come first.",
		placesText: "Markets, clinics, fuel stations and schools stand out on the map. All 80 icons are drawn for Wimogo.",
		free: "No fee per request.",
		freeText: "Map views, searches and routes are free for app developers. Each app gets its own key, with a fair-use limit.",
		billMap: "Map",
		billSearch: "Search",
		billRoute: "Route",
		tools: "Four open tools, one map.",
		toolsText: "Wimogo puts them behind one design and one set of calls. Nothing ties an app to a single supplier.",
		osm: "The streets and places, mapped by volunteers.",
		maplibre: "Draws the map on the phone.",
		photon: "Finds places and addresses.",
		valhalla: "Finds the way, for each kind of travel.",
		code: "A few lines, and your app has a map.",
		codeText: "The names are the same on iPhone and Android. Search, routes and both styles also work over plain HTTP.",
		tasks: "Task",
		taskMap: "Show the map",
		taskFind: "Find a place",
		taskRoute: "Get a route",
		platforms: "Platform",
		copy: "Copy",
		keys: "Keys stay out of URLs",
		keysText: "The SDKs send the app key in a header.",
		logs: "The logs know nobody",
		logsText: "Search text, positions and keys are not written to the access log.",
		contract: "One contract",
		contractText: "The API and both SDKs are tested against the same answers.",
		today: "Where Wimogo is today",
		todayText: "Wimogo Maps is in development. The app and the SDKs are not released yet.",
		stop1: "The map",
		stop1Text: "Two styles, and the tiles of all DR\xA0Congo.",
		stop2: "Search and routes",
		stop2Text: "Places, addresses and four ways to travel, behind one API.",
		stop3: "iPhone and Android",
		stop3Text: "The Wimogo Maps app already runs on real phones. Tests on the road and the stores are next.",
		stop4Text: "Live tracking, groups of markers and areas to keep offline, in a first delivery app.",
		stop5: "Web and world",
		stop5Text: "A web SDK, then more countries.",
		first: "First DR\xA0Congo,",
		then: "then the world.",
		worldText: "OpenStreetMap covers the whole planet. Wimogo starts with one country, gets it right, then moves on to the next.",
		creditMap: "Map design © Wimogo. Map data © OpenStreetMap contributors. Tile schema © OpenMapTiles. Globe: Natural Earth.",
		creditFont: "Wimogo Sans is made from Onest, under the SIL Open Font License.",
		window: "The Wimogo map",
		again: "Try again",
		shut: "Close"
	};
	/** Words that the page writes while it runs. */
	var running = {
		fr: {
			none: "Aucun lieu trouvé. Essayez « gare » ou « école ».",
			underWay: "En route",
			arrived: "Arrivé",
			delivered: "Le colis est à la porte",
			copy: "Copier",
			copied: "Copié",
			selected: "Sélectionné",
			pause: "Arrêter les animations",
			play: "Relancer les animations",
			loading: "La carte arrive",
			detail: "Toute la RD Congo, avec Kinshasa, Lubumbashi et Kolwezi en détail.",
			failed: "La carte n’a pas pu s’ouvrir.",
			failedDetail: "Vérifiez la connexion, puis réessayez."
		},
		en: {
			none: "No place found. Try “gare” or “école”.",
			underWay: "On the way",
			arrived: "Arrived",
			delivered: "The parcel is at the door",
			copy: "Copy",
			copied: "Copied",
			selected: "Selected",
			pause: "Pause motion",
			play: "Play motion",
			loading: "The map is on its way",
			detail: "All of DR Congo, with Kinshasa, Lubumbashi and Kolwezi in detail.",
			failed: "The map could not open.",
			failedDetail: "Check the connection, then try again."
		}
	};
	var current = "fr";
	var language = () => current;
	var say = (word) => running[current][word];
	var STORE = "wimogo-language";
	/** The language of the last visit, if the browser keeps such things here. */
	function remembered() {
		try {
			return localStorage.getItem(STORE) === "en" ? "en" : "fr";
		} catch {
			return "fr";
		}
	}
	var french = /* @__PURE__ */ new Map();
	/** Puts the whole page in one language. */
	function speak(next) {
		current = next;
		document.documentElement.lang = next;
		for (const element of document.querySelectorAll("[data-t], [data-label]")) {
			const { t, label } = element.dataset;
			let own = french.get(element);
			if (!own) {
				own = {
					text: element.textContent,
					label: element.getAttribute("aria-label")
				};
				french.set(element, own);
			}
			if (t) element.textContent = next === "fr" ? own.text : english[t] ?? own.text;
			if (label) element.setAttribute("aria-label", (next === "fr" ? own.label : english[label]) ?? "");
		}
		try {
			localStorage.setItem(STORE, next);
		} catch {}
	}
	// src/window.ts
	var dialog = document.querySelector("#window");
	var part = (id) => dialog.querySelector(id);
	var full = part(".full");
	var loading = part("#loading");
	var detail = part("#detail");
	var cause = part("#cause");
	var again = part("#again");
	/** Milliseconds of silence: before the first word of the map, and between two of its files. */
	var SILENCE = 4e3;
	var STALL = 12e4;
	var frame;
	var origin = {
		x: 0,
		y: 0
	};
	var city = "";
	var closing = false;
	var watch = 0;
	var light;
	/** The full map needs WebGL2. Without a graphics card, some browsers do not offer it. */
	function noGraphics() {
		const context = document.createElement("canvas").getContext("webgl2");
		context?.getExtension("WEBGL_lose_context")?.loseContext();
		return !context;
	}
	/** A circle around the button that was pressed, from nothing to the whole screen. */
	function circles() {
		const { x, y } = origin;
		const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
		return [`circle(0px at ${x}px ${y}px)`, `circle(${Math.ceil(far)}px at ${x}px ${y}px)`];
	}
	var lasting = (milliseconds) => motion.reduced ? 1 : milliseconds;
	function fill(share) {
		full.style.transform = `translateY(${(100 - share * 100).toFixed(1)}%)`;
		loading.textContent = share > 0 ? `${say("loading")}, ${Math.round(share * 100)} %` : say("loading");
	}
	/** `reason` is for whoever has to find out why: a file and what happened to it. */
	function fail(reason) {
		clearTimeout(watch);
		frame?.remove();
		frame = void 0;
		loading.textContent = say("failed");
		detail.textContent = say("failedDetail");
		cause.textContent = reason;
		again.hidden = false;
	}
	function load() {
		again.hidden = true;
		fill(0);
		detail.textContent = say("detail");
		cause.textContent = "";
		frame?.remove();
		frame = document.createElement("iframe");
		frame.title = dialog.getAttribute("aria-label") ?? "";
		frame.name = new URLSearchParams({
			theme: isNight() ? "dark" : "light",
			language: language(),
			view: city
		}).toString();
		light ??= noGraphics();
		frame.src = light ? "./map/flat.html" : "./map/index.html";
		frame.addEventListener("load", () => {
			if (frame?.dataset.heard === void 0) watch = window.setTimeout(() => fail("map: no answer"), SILENCE);
		});
		dialog.append(frame);
	}
	function openMap(from, where) {
		if (dialog.open) return;
		const box = from.getBoundingClientRect();
		const inset = from.classList.contains("go") ? box.height / 2 : box.width / 2;
		origin = {
			x: box.right - inset,
			y: box.top + box.height / 2
		};
		city = where;
		dialog.showModal();
		dialog.animate({ clipPath: circles() }, {
			duration: lasting(640),
			easing: "cubic-bezier(0.45, 0, 0.15, 1)"
		}).finished.then(() => {
			motion.covered = true;
		});
		load();
	}
	async function show$1(shown) {
		await Promise.all(dialog.getAnimations().map(({ finished }) => finished));
		await new Promise((done) => setTimeout(done, lasting(380)));
		if (shown !== frame || closing) return;
		shown.dataset.on = "";
		await new Promise((done) => setTimeout(done, lasting(760)));
		if (shown !== frame || closing) return;
		shown.contentWindow?.postMessage({ wimogo: "shown" }, "*");
		shown.focus();
	}
	async function close() {
		if (!dialog.open || closing) return;
		closing = true;
		motion.covered = false;
		wake();
		await dialog.animate({ clipPath: circles().reverse() }, {
			duration: lasting(460),
			easing: "cubic-bezier(0.5, 0, 0.2, 1)",
			fill: "forwards"
		}).finished;
		clearTimeout(watch);
		dialog.close();
		for (const animation of dialog.getAnimations()) animation.cancel();
		frame?.remove();
		frame = void 0;
		closing = false;
	}
	addEventListener("message", ({ source, data }) => {
		if (!frame || source !== frame.contentWindow || !data?.wimogo) return;
		frame.dataset.heard = "";
		clearTimeout(watch);
		if (data.wimogo === "progress") {
			fill(data.share * .92);
			if (data.share < 1) watch = window.setTimeout(() => fail("map: files too slow"), STALL);
		} else if (data.wimogo === "ready") {
			fill(1);
			show$1(frame);
		} else if (data.wimogo === "failed") {
			if (data.graphics && !light) {
				light = true;
				load();
			} else fail(data.reason);
		} else if (data.wimogo === "close") close();
	});
	dialog.addEventListener("cancel", (event) => {
		event.preventDefault();
		close();
	});
	dialog.addEventListener("wheel", (event) => event.preventDefault(), { passive: false });
	part("#shut").addEventListener("click", close);
	again.addEventListener("click", load);
	// src/assets/world.json?url
	var world_default = new URL("assets/world.json", document.currentScript && document.currentScript.tagName.toUpperCase() === "SCRIPT" && document.currentScript.src || document.baseURI).href;
	// src/globe.ts
	var RAD = Math.PI / 180;
	function onSphere(lon, lat) {
		const flat = Math.cos(lat * RAD);
		return [
			flat * Math.cos(lon * RAD),
			flat * Math.sin(lon * RAD),
			Math.sin(lat * RAD)
		];
	}
	/** Long edges get more points, so that they bend with the globe. */
	function ringOf(points) {
		const out = [];
		points.forEach(([lon, lat], i) => {
			const [toLon, toLat] = points[(i + 1) % points.length];
			const parts = Math.max(1, Math.ceil(Math.max(Math.abs(toLon - lon), Math.abs(toLat - lat)) / 3));
			for (let k = 0; k < parts; k++) out.push(...onSphere(lon + (toLon - lon) * k / parts, lat + (toLat - lat) * k / parts));
		});
		return Float64Array.from(out);
	}
	/** Cuts the corners of a rough shape, until it is round. */
	function rounded(points) {
		let ring = points;
		for (let round = 0; round < 3; round++) ring = ring.flatMap(([lon, lat], i) => {
			const [toLon, toLat] = ring[(i + 1) % ring.length];
			return [.25, .75].map((t) => [lon + (toLon - lon) * t, lat + (toLat - lat) * t]);
		});
		return ring;
	}
	/** A ring from `world.json`: steps in hundredths of a degree. */
	function unfold(steps) {
		const points = [];
		let lon = 0;
		let lat = 0;
		for (let i = 0; i < steps.length; i += 2) {
			lon += (steps[i] ?? 0) / 100;
			lat += (steps[i + 1] ?? 0) / 100;
			points.push([lon, lat]);
		}
		return ringOf(points);
	}
	/** Leaves out the points that lie closer together than `gap`, in radii, and small islands. */
	function thinned(rings, gap) {
		const out = [];
		for (const ring of rings) {
			const kept = [];
			let [px, py, pz] = [
				9,
				9,
				9
			];
			for (let i = 0; i < ring.length; i += 3) {
				const [x, y, z] = [
					ring[i],
					ring[i + 1],
					ring[i + 2]
				];
				if (Math.hypot(x - px, y - py, z - pz) < gap) continue;
				kept.push(x, y, z);
				px = x;
				py = y;
				pz = z;
			}
			if (kept.length >= 12) out.push(Float64Array.from(kept));
		}
		return out;
	}
	/** The axes of a view: to the right, up, and toward the reader. */
	function axes({ lon, lat }) {
		const [sl, cl] = [Math.sin(lon * RAD), Math.cos(lon * RAD)];
		const [sp, cp] = [Math.sin(lat * RAD), Math.cos(lat * RAD)];
		return [
			-sl,
			cl,
			-sp * cl,
			-sp * sl,
			cp,
			cp * cl,
			cp * sl,
			sp
		];
	}
	/** Where a point stands on the canvas. `height` lifts it above the ground, in radii. */
	function look(view, [lon, lat], height = 0) {
		const [ex, ey, nx, ny, nz, ox, oy, oz] = axes(view);
		const [x, y, z] = onSphere(lon, lat);
		const r = view.radius * (1 + height);
		return {
			x: view.x + r * (ex * x + ey * y),
			y: view.y - r * (nx * x + ny * y + nz * z),
			depth: ox * x + oy * y + oz * z
		};
	}
	/**
	* Adds rings to a path. The part of a ring behind the globe follows its edge, so a filled
	* shape ends exactly where the globe ends.
	*/
	function trace(path, view, rings) {
		const [ex, ey, nx, ny, nz, ox, oy, oz] = axes(view);
		const { x: cx, y: cy, radius } = view;
		const wrap = (a) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));
		for (const ring of rings) {
			const count = ring.length / 3;
			const at = (i) => {
				const k = i % count * 3;
				const [x, y, z] = [
					ring[k],
					ring[k + 1],
					ring[k + 2]
				];
				return [
					ex * x + ey * y,
					-(nx * x + ny * y + nz * z),
					ox * x + oy * y + oz * z
				];
			};
			let first = 0;
			while (first < count && at(first)[2] < 0) first++;
			if (first === count) continue;
			let [px, py, pd] = at(first);
			path.moveTo(cx + px * radius, cy + py * radius);
			/** The angle on the edge while the ring is behind the globe. */
			let edge = 0;
			for (let i = first + 1; i <= first + count; i++) {
				const [x, y, d] = at(i);
				if (d < 0 !== pd < 0) {
					const share = pd / (pd - d);
					const angle = Math.atan2(py + (y - py) * share, px + (x - px) * share);
					if (d < 0) {
						path.lineTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
						edge = angle;
					} else edge = follow(path, view, edge, edge + wrap(angle - edge));
				}
				if (d >= 0) path.lineTo(cx + x * radius, cy + y * radius);
				else edge = follow(path, view, edge, edge + wrap(Math.atan2(y, x) - edge));
				px = x;
				py = y;
				pd = d;
			}
			path.closePath();
		}
	}
	function follow(path, { x, y, radius }, from, to) {
		const parts = Math.ceil(Math.abs(to - from) / .06);
		for (let i = 1; i <= parts; i++) {
			const angle = from + (to - from) * i / parts;
			path.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
		}
		return to;
	}
	/** A point of the shortest way between two places. */
	function between(from, to, share) {
		const a = onSphere(...from);
		const b = onSphere(...to);
		const angle = far(from, to);
		const [wa, wb] = [Math.sin((1 - share) * angle), Math.sin(share * angle)];
		const [x, y, z] = [
			0,
			1,
			2
		].map((i) => wa * a[i] + wb * b[i]);
		return [Math.atan2(y, x) / RAD, Math.atan2(z, Math.hypot(x, y)) / RAD];
	}
	/** The angle between two places, in radians. */
	function far(from, to) {
		const a = onSphere(...from);
		const b = onSphere(...to);
		return Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
	}
	// src/world.ts
	/**
	* The end of the page. DR Congo stands alone in the sky, the globe grows out of it while the
	* page scrolls, and then sails leave for the other continents.
	*/
	var COLOUR = {
		ocean: "#56B9FF",
		grid: "rgb(255 255 255 / 0.22)",
		land: "#8AE0AC",
		forest: "#4FCB88",
		sand: "#FFE2A6",
		ice: "#FFFFFF",
		home: "#FF6A2B",
		text: "#141B34",
		shade: "rgb(20 27 52 / 0.09)"
	};
	var HOME = [23.6, -3.4];
	/** Cities of DR Congo, and the side on which their name stands. */
	var CITIES = [
		{
			name: "Kinshasa",
			at: [15.4, -4.35],
			side: 1
		},
		{
			name: "Kisangani",
			at: [25.2, .52],
			side: -1
		},
		{
			name: "Goma",
			at: [29.05, -1.62],
			side: -1
		},
		{
			name: "Mbuji-Mayi",
			at: [23.6, -6.13],
			side: 1
		},
		{
			name: "Kolwezi",
			at: [25.47, -10.72],
			side: -1,
			down: -9
		},
		{
			name: "Lubumbashi",
			at: [27.48, -11.66],
			side: -1,
			down: 9
		}
	];
	/** Where the sails go: every continent that this side of the globe shows. */
	var JOURNEYS = [
		{
			to: [-17.3, 14.7],
			start: 0
		},
		{
			to: [77, 20],
			start: 1.3
		},
		{
			to: [6, 48],
			start: 2.7
		},
		{
			to: [-46, -22],
			start: 4
		},
		{
			to: [46, -19],
			start: 5.2
		},
		{
			to: [104, 14],
			start: 6.4
		},
		{
			to: [-70, 42],
			start: 7.6
		},
		{
			to: [20, -33],
			start: 8.8
		}
	];
	var ROUND = 10;
	var blobs = (list) => list.map((points) => ringOf(rounded(points)));
	var FOREST = blobs([
		[
			[8, 5],
			[18, 6],
			[30, 4],
			[31, -4],
			[20, -7],
			[9, -4]
		],
		[
			[-78, 2],
			[-66, 6],
			[-54, 4],
			[-47, -2],
			[-50, -10],
			[-60, -13],
			[-73, -12]
		],
		[
			[93, 22],
			[108, 23],
			[122, 10],
			[142, -2],
			[150, -9],
			[120, -8],
			[100, -3]
		],
		[
			[25, 60],
			[45, 64],
			[70, 65],
			[100, 66],
			[135, 62],
			[130, 52],
			[95, 53],
			[60, 54],
			[35, 54]
		],
		[
			[-128, 60],
			[-105, 61],
			[-80, 55],
			[-62, 53],
			[-66, 46],
			[-90, 48],
			[-118, 50]
		]
	]);
	var SAND = blobs([
		[
			[-18, 27],
			[-6, 32],
			[10, 32],
			[25, 32],
			[34, 31],
			[45, 34],
			[57, 27],
			[60, 20],
			[50, 14],
			[42, 13],
			[34, 17],
			[20, 14],
			[5, 15],
			[-10, 15],
			[-18, 18]
		],
		[
			[50, 45],
			[65, 47],
			[80, 46],
			[95, 47],
			[112, 45],
			[115, 41],
			[100, 38],
			[85, 36],
			[70, 37],
			[54, 37]
		],
		[
			[115, -22],
			[125, -18],
			[135, -18],
			[143, -22],
			[141, -30],
			[132, -32],
			[119, -30]
		],
		[
			[12, -17],
			[20, -19],
			[26, -22],
			[23, -28],
			[16, -30],
			[12, -24]
		],
		[
			[-119, 38],
			[-110, 41],
			[-103, 36],
			[-102, 28],
			[-109, 26],
			[-116, 31]
		]
	]);
	/** Greenland, the islands of the north, and all land around the south pole. */
	var ICE = blobs([[
		[-75, 78],
		[-55, 84],
		[-20, 84],
		[-10, 76],
		[-22, 69],
		[-42, 59],
		[-54, 66]
	], [
		[40, 81],
		[70, 82],
		[105, 82],
		[105, 75],
		[70, 73],
		[50, 72]
	]]);
	ICE.push(ringOf(Array.from({ length: 60 }, (_, i) => [i * 6, -62])));
	var CLOUDS = [
		{
			at: [-22, 2],
			s: 1
		},
		{
			at: [62, -14],
			s: 1.15
		},
		{
			at: [-2, 38],
			s: .8
		},
		{
			at: [88, 34],
			s: .9
		},
		{
			at: [-50, 24],
			s: .95
		},
		{
			at: [14, -42],
			s: .85
		},
		{
			at: [-70, -8],
			s: .8
		}
	];
	/** Small stars of the sky, as shares of its width and height. */
	var SKY = Array.from({ length: 34 }, (_, i) => ({
		x: (i * .618034 + .13) % 1,
		y: (i * .754878 + .31) % 1,
		size: [
			1.1,
			1.5,
			2
		][i % 3]
	}));
	function runWorld(section) {
		const scene = section.querySelector(".scene");
		const canvas = scene.querySelector("canvas");
		const words = section.querySelector(".page");
		let world;
		let details = [];
		/** The land of one frame. Its colours are laid on it here, before it goes on the sea. */
		const layer = document.createElement("canvas");
		const ground = layer.getContext("2d");
		let wide = true;
		let place = {
			x: 0,
			y: 0,
			above: 0,
			near: 1,
			far: 1
		};
		let sky = [];
		let shown = -1;
		let clock = 0;
		const near = new IntersectionObserver(async ([entry]) => {
			if (!entry?.isIntersecting) return;
			near.disconnect();
			const { land, water, home } = await (await fetch(world_default)).json();
			world = {
				land: land.map(unfold),
				water: water.map(unfold),
				home: home.map(unfold)
			};
			const { land: fine, water: lakes } = world;
			details = [
				{
					upTo: 230,
					land: thinned(fine, .0075),
					water: thinned(lakes, .0075)
				},
				{
					upTo: 460,
					land: thinned(fine, .0042),
					water: thinned(lakes, .0042)
				},
				{
					upTo: Number.POSITIVE_INFINITY,
					land: fine,
					water: lakes
				}
			];
			wake();
		}, { rootMargin: "150% 0px" });
		near.observe(section);
		/** How far a finger has turned the globe, in degrees. */
		const turned = new Pull(0, "gentle");
		let grip;
		let released = -99;
		function layout({ width, height }) {
			wide = width >= 900;
			const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = words;
			sky = SKY.map(({ x, y, size }) => ({
				x: x * width,
				y: y * height,
				size
			})).filter(({ x, y }) => x < offsetLeft || x > offsetLeft + offsetWidth || y < offsetTop || y > offsetTop + offsetHeight);
			if (wide) {
				const radius = Math.min(height * .41, width * .25);
				place = {
					x: width * .715,
					y: height * .49,
					above: 0,
					near: height * 1.9,
					far: radius
				};
			} else {
				const top = words.offsetTop + words.offsetHeight;
				const free = height - top;
				const radius = Math.min(width * .46, Math.max(free * .5, width * .4));
				const y = top + radius + 24;
				const near = Math.min(width, free) * 2.5;
				place = {
					x: width / 2,
					y,
					above: Math.max(0, y - top - free / 2),
					near,
					far: radius
				};
			}
		}
		function wanted() {
			if (motion.reduced) return 1;
			const { top, height } = section.getBoundingClientRect();
			return clamp((scene.getBoundingClientRect().top - top) / Math.max(1, height - scene.offsetHeight));
		}
		function frame(ctx, size, time, seconds) {
			const goal = wanted();
			clock += seconds;
			if (shown < 0 || motion.reduced) shown = goal;
			else shown += (goal - shown) * (1 - Math.exp(-seconds * 9));
			if (Math.abs(goal - shown) < 4e-4) shown = goal;
			const at = shown;
			if (!grip && clock - released > 4) turned.goal = 0;
			motion.reduced ? turned.jump() : turned.step(seconds);
			const back = smooth(part$1(at, .08, .62));
			const free = smooth(part$1(at, .6, .4));
			const sway = motion.reduced ? 0 : Math.sin(time * .17) * 30 * free;
			const view = {
				lon: HOME[0] + sway + turned.value,
				lat: mix(HOME[1], 9, back),
				x: place.x,
				y: place.y - place.above * (1 - back),
				radius: Math.exp(mix(Math.log(place.near), Math.log(place.far), back))
			};
			const open = Math.min(view.radius, place.far * smooth(part$1(at, .1, .36)) * 1.001);
			const { width, height, ratio } = size;
			ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
			ctx.clearRect(0, 0, width, height);
			drawSky(ctx, time);
			if (open > 1) drawGlobe(ctx, view, open, time);
			if (open > 1) drawEdge(ctx, view, open);
			drawHome(ctx, view, 1 - part$1(at, .1, .16));
			if (free > 0) drawSails(ctx, view, time, free);
			section.style.setProperty("--world", smooth(part$1(at, .22, .4)).toFixed(3));
			return shown !== goal || !turned.resting || grip !== void 0;
		}
		function drawSky(ctx, time) {
			ctx.fillStyle = "#FFFFFF";
			sky.forEach(({ x, y, size }, i) => {
				ctx.globalAlpha = .34 + .24 * Math.sin(time * .9 + i * 2.4);
				ctx.beginPath();
				ctx.arc(x, y, size, 0, Math.PI * 2);
				ctx.fill();
			});
			ctx.globalAlpha = 1;
		}
		function drawGlobe(ctx, view, open, time) {
			const { x, y, radius } = view;
			const disc = (r) => {
				ctx.beginPath();
				ctx.arc(x, y, r, 0, Math.PI * 2);
			};
			ctx.save();
			disc(open);
			ctx.clip();
			ctx.fillStyle = COLOUR.ocean;
			ctx.fillRect(x - open, y - open, open * 2, open * 2);
			drawGrid(ctx, view);
			drawLand(ctx, view, open);
			ctx.fillStyle = COLOUR.shade;
			ctx.beginPath();
			ctx.arc(x, y, radius * 1.01, 0, Math.PI * 2);
			ctx.arc(x - radius * .13, y - radius * .13, radius * 1.02, 0, Math.PI * 2, true);
			ctx.fill("evenodd");
			drawClouds(ctx, view, time);
			ctx.restore();
		}
		function drawLand(ctx, view, open) {
			const detail = details.find(({ upTo }) => view.radius < upTo);
			if (!detail) return;
			const { a: ratio } = ctx.getTransform();
			const side = Math.ceil(open * 2 * ratio);
			if (layer.width < side) {
				layer.width = side;
				layer.height = side;
			}
			const [left, top] = [view.x - open, view.y - open];
			ground.setTransform(ratio, 0, 0, ratio, -left * ratio, -top * ratio);
			ground.globalCompositeOperation = "copy";
			const paint = (rings, colour) => {
				const path = new Path2D();
				trace(path, view, rings);
				ground.fillStyle = colour;
				ground.fill(path);
				ground.globalCompositeOperation = "source-atop";
			};
			paint(detail.land, COLOUR.land);
			paint(FOREST, COLOUR.forest);
			paint(SAND, COLOUR.sand);
			paint(ICE, COLOUR.ice);
			paint(detail.water, COLOUR.ocean);
			ctx.drawImage(layer, 0, 0, side, side, left, top, side / ratio, side / ratio);
		}
		function drawGrid(ctx, view) {
			ctx.strokeStyle = COLOUR.grid;
			ctx.lineWidth = 1;
			ctx.beginPath();
			const line = (point, count) => {
				let down = false;
				for (let k = 0; k <= count; k++) {
					const p = look(view, point(k));
					if (p.depth < 0) down = false;
					else if (down) ctx.lineTo(p.x, p.y);
					else {
						ctx.moveTo(p.x, p.y);
						down = true;
					}
				}
			};
			for (let lon = 0; lon < 360; lon += 30) line((k) => [lon, -90 + k * 6], 30);
			for (let lat = -60; lat <= 60; lat += 30) line((k) => [k * 6, lat], 60);
			ctx.stroke();
		}
		function drawClouds(ctx, view, time) {
			ctx.fillStyle = "#FFFFFF";
			for (const { at, s } of CLOUDS) {
				const p = look(view, [at[0] + time * .9, at[1]], .02);
				if (p.depth < .12) continue;
				const w = view.radius * .0017 * s * Math.sqrt(p.depth);
				ctx.save();
				ctx.globalAlpha = .94 * part$1(p.depth, .12, .25);
				ctx.translate(p.x, p.y);
				ctx.scale(w, w);
				ctx.beginPath();
				ctx.roundRect(-62, -4, 124, 32, 16);
				ctx.arc(-20, -4, 27, 0, Math.PI * 2);
				ctx.arc(22, 1, 21, 0, Math.PI * 2);
				ctx.fill();
				ctx.restore();
			}
		}
		function drawHome(ctx, view, close) {
			if (!world) return;
			const path = new Path2D();
			trace(path, view, world.home);
			ctx.lineJoin = "round";
			ctx.lineWidth = mix(2.4, 5, close);
			ctx.strokeStyle = "#FFFFFF";
			ctx.stroke(path);
			ctx.fillStyle = COLOUR.home;
			ctx.fill(path);
			const text = wide ? 17 : 13;
			ctx.font = `600 ${text}px "Wimogo Sans", system-ui, sans-serif`;
			ctx.textBaseline = "middle";
			for (const { name, at, side, down = 0 } of CITIES) {
				const p = look(view, at);
				if (p.depth < 0) continue;
				ctx.fillStyle = "#FFFFFF";
				ctx.beginPath();
				ctx.arc(p.x, p.y, mix(1.6, wide ? 5.5 : 4, close), 0, Math.PI * 2);
				ctx.fill();
				if (close <= 0) continue;
				ctx.globalAlpha = close;
				ctx.textAlign = side > 0 ? "left" : "right";
				const start = p.x + side * text * .8;
				ctx.lineWidth = text * .32;
				ctx.strokeStyle = "#FFFFFF";
				ctx.strokeText(name, start, p.y + down + 1);
				ctx.fillStyle = COLOUR.text;
				ctx.fillText(name, start, p.y + down + 1);
				ctx.globalAlpha = 1;
			}
		}
		function drawEdge(ctx, { x, y }, open) {
			ctx.lineWidth = wide ? 7 : 5;
			ctx.strokeStyle = "#FFFFFF";
			ctx.beginPath();
			ctx.arc(x, y, open, 0, Math.PI * 2);
			ctx.stroke();
		}
		function drawSails(ctx, view, time, free) {
			const size = (wide ? 23 : 18) * free;
			ctx.lineCap = "round";
			for (const { to, start } of JOURNEYS) {
				const age = motion.reduced ? 3 : (time + ROUND - start) % ROUND;
				const share = smooth(part$1(age, 0, 4.6));
				const gone = part$1(age, 7, 1.2);
				const rise = .09 * far(HOME, to);
				const spot = (t) => {
					const p = look(view, between(HOME, to, t), rise * Math.sin(Math.PI * t));
					const away = Math.hypot(p.x - view.x, p.y - view.y);
					return {
						...p,
						seen: p.depth > 0 || away > view.radius + 4
					};
				};
				ctx.globalAlpha = free * (1 - gone) * part$1(look(view, to).depth, .04, .16);
				if (ctx.globalAlpha <= 0) continue;
				ctx.strokeStyle = "#FFFFFF";
				ctx.lineWidth = wide ? 2.4 : 2;
				ctx.beginPath();
				let down = false;
				for (let k = 0; k <= 36; k++) {
					const p = spot(share * k / 36);
					if (!p.seen) down = false;
					else if (down) ctx.lineTo(p.x, p.y);
					else {
						ctx.moveTo(p.x, p.y);
						down = true;
					}
				}
				ctx.stroke();
				const here = spot(share);
				if (here.seen) {
					const [a, b] = [spot(clamp(share - .02)), spot(clamp(share + .02))];
					const turn = Math.atan2(b.y - a.y, b.x - a.x) - Math.PI * 3 / 4;
					drawSail(ctx, here.x, here.y, size + 5, turn, "#2F55F0");
					drawSail(ctx, here.x, here.y, size, turn, "#FFFFFF");
				}
			}
			ctx.globalAlpha = 1;
		}
		play(canvas, {
			layout,
			frame,
			beside: [words]
		});
		canvas.addEventListener("pointerdown", (event) => {
			if (shown < .5) return;
			const box = canvas.getBoundingClientRect();
			if (Math.hypot(event.clientX - box.left - place.x, event.clientY - box.top - place.y) > place.far + 20) return;
			grip = {
				x: event.clientX,
				from: turned.value
			};
			canvas.setPointerCapture(event.pointerId);
			wake();
		});
		canvas.addEventListener("pointermove", (event) => {
			if (!grip) return;
			const angle = (event.clientX - grip.x) / place.far * 57;
			turned.goal = clamp(grip.from - angle, -62, 62);
			wake();
		});
		for (const name of ["pointerup", "pointercancel"]) canvas.addEventListener(name, () => {
			grip = void 0;
			released = clock;
		});
	}
	// src/main.ts
	var get = (selector) => document.querySelector(selector);
	var all = (selector) => [...document.querySelectorAll(selector)];
	/** One of a group of buttons is on. */
	function choose(group, chosen) {
		for (const button of group.querySelectorAll("button")) button.setAttribute("aria-pressed", String(button === chosen));
	}
	var minutes = 9;
	var left = -1;
	var address = addressAt(HOME$1);
	function showAddress() {
		get("#street").textContent = address.street;
		get("#near").textContent = language() === "fr" ? address.near.near : `near ${address.near.name}`;
	}
	function showRide(share) {
		get("#left").textContent = share < 1 ? `${Math.ceil(minutes * (1 - share))} min` : say("arrived");
		get("#state").textContent = say(share < 1 ? "underWay" : "delivered");
		get("#done").style.transform = `scaleX(${share})`;
		get("#rider").style.left = `${share * 100}%`;
	}
	var lights = all("#light button");
	function showLight(night) {
		for (const button of lights) button.setAttribute("aria-pressed", String(Boolean(button.dataset.night) === night));
	}
	var story = tellStory(get(".story"), {
		address(next) {
			address = next;
			showAddress();
		},
		ridden(share) {
			if (share === left) return;
			left = share;
			showRide(share);
		},
		theme: showLight
	});
	showLight(isNight());
	for (const button of lights) button.addEventListener("click", () => {
		story.turn(Boolean(button.dataset.night));
		showLight(Boolean(button.dataset.night));
	});
	var plain = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
	var query = get("#query");
	var answers = get("#answers");
	var picked;
	function search() {
		const wanted = plain(query.value.trim());
		const found = PLACES.filter((place) => plain(place.name).split(/[\s'’]/).some((_, i, words) => words.slice(i).join(" ").startsWith(wanted))).slice(0, 3);
		answers.replaceChildren(...found.map((place) => {
			const button = document.createElement("button");
			button.type = "button";
			const badge = document.createElement("span");
			badge.className = "badge";
			badge.style.setProperty("--fill", categoryColour(place.category));
			badge.innerHTML = `<svg aria-hidden="true"><use href="#i-${place.icon}"/></svg>`;
			const text = document.createElement("span");
			const name = document.createElement("b");
			text.lang = "fr";
			name.textContent = place.name;
			const where = document.createElement("small");
			where.textContent = place.street;
			text.append(name, where);
			button.append(badge, text);
			button.addEventListener("click", () => pick(place, button));
			return button;
		}));
		const [first] = found;
		if (first) pick(first, answers.firstElementChild);
		else {
			const none = document.createElement("p");
			none.textContent = say("none");
			answers.append(none);
		}
	}
	function pick(place, button) {
		choose(answers, button);
		if (place === picked) return;
		picked = place;
		story.pick(place);
	}
	query.addEventListener("input", search);
	search();
	var ways = get("#ways");
	for (const button of ways.querySelectorAll("button")) button.addEventListener("click", () => {
		choose(ways, button);
		minutes = Number(button.dataset.minutes);
		left = -1;
		get("#minutes").textContent = `${minutes} min`;
		story.travel(minutes === 40);
	});
	openName(get(".opening"));
	var wall = get(".wall");
	function run() {
		const { top, height } = wall.getBoundingClientRect();
		const share = clamp((top + height / 2) / innerHeight, -.4, 1.4) - .5;
		wall.style.setProperty("--run", motion.reduced ? "0" : share.toFixed(4));
	}
	addEventListener("scroll", run, { passive: true });
	run();
	var seen = new IntersectionObserver((entries) => {
		for (const { target, isIntersecting } of entries) {
			if (!isIntersecting) continue;
			target.classList.add("in");
			seen.unobserve(target);
		}
	}, { threshold: .35 });
	for (const picture of all(".shots li, .printer, .pieces, .progress ol")) seen.observe(picture);
	for (const row of all(".parts > div")) {
		const piece = get(`.pieces [data-piece="${row.dataset.piece}"]`);
		row.addEventListener("pointerenter", () => piece.classList.add("out"));
		row.addEventListener("pointerleave", () => piece.classList.remove("out"));
	}
	var phone = get("#phone");
	var code = get("#code");
	var copy = get("#copy");
	var show = runDevice(phone.querySelector("canvas"));
	var task = "map";
	var platform = "swift";
	var write = () => code.replaceChildren(...highlight(samples[task][platform]));
	write();
	for (const button of all("#tasks button")) button.addEventListener("click", () => {
		choose(get("#tasks"), button);
		task = button.dataset.task;
		phone.dataset.task = task;
		show(task);
		write();
	});
	for (const button of all("#platforms button")) button.addEventListener("click", () => {
		choose(get("#platforms"), button);
		platform = button.dataset.platform;
		write();
	});
	copy.addEventListener("click", async () => {
		try {
			await navigator.clipboard.writeText(samples[task][platform]);
			copy.textContent = say("copied");
		} catch {
			getSelection()?.selectAllChildren(code);
			copy.textContent = say("selected");
		}
		setTimeout(() => {
			copy.textContent = say("copy");
		}, 1600);
	});
	var pause = get("#pause");
	function namePause() {
		pause.setAttribute("aria-label", say(motion.paused ? "play" : "pause"));
	}
	pause.addEventListener("click", () => {
		motion.paused = !motion.paused;
		document.documentElement.toggleAttribute("data-still", motion.paused);
		pause.setAttribute("aria-pressed", String(motion.paused));
		namePause();
		pause.querySelector("use")?.setAttribute("href", motion.paused ? "#u-play" : "#u-pause");
		wake();
	});
	var gates = all(".go");
	runGates(gates);
	var [first] = gates;
	if (first && !motion.reduced) {
		setTimeout(() => first.toggleAttribute("data-wide", !motion.paused), 4600);
		setTimeout(() => first.removeAttribute("data-wide"), 7200);
	}
	var quick = get("#quick");
	for (const button of [...gates, quick]) button.addEventListener("click", () => openMap(button, button.dataset.city ?? ""));
	var large = /* @__PURE__ */ new Set();
	var gatesInView = new IntersectionObserver((entries) => {
		for (const { target, isIntersecting } of entries) if (isIntersecting) large.add(target);
		else large.delete(target);
		const needed = large.size === 0;
		quick.toggleAttribute("data-on", needed);
		quick.tabIndex = needed ? 0 : -1;
		quick.setAttribute("aria-hidden", String(!needed));
	});
	for (const button of gates) if (!button.closest(".card")) gatesInView.observe(button);
	runWorld(get(".world"));
	var switches = all("[data-language]");
	/** The pictures of the app, in the language of the page. The French ones stand in the page. */
	var shots = all("[data-shot]").map((image) => ({
		image,
		french: image.src
	}));
	var inEnglish = {
		home: app_home_en_default,
		trip: app_trip_en_default,
		guide: app_guide_en_default
	};
	function showShots() {
		for (const { image, french } of shots) {
			const source = language() === "fr" ? french : inEnglish[image.dataset.shot ?? ""] ?? french;
			if (image.src !== source) image.src = source;
		}
	}
	function turnTo(next) {
		speak(next);
		for (const button of switches) button.setAttribute("aria-pressed", String(button.dataset.language === next));
		showShots();
		showAddress();
		if (left >= 0) showRide(left);
		namePause();
		if (!answers.querySelector("button")) search();
	}
	for (const button of switches) button.addEventListener("click", () => turnTo(button.dataset.language));
	turnTo(remembered());
})();
