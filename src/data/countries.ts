// Single source of truth for country data. ISO 3166-1 alpha-3 is the canonical key.
// `numeric` matches the ID used by the world-atlas TopoJSON (UN M49 codes).
// `regions` lists all regions a country belongs to — transcontinental countries have multiple.
//
// Sources:
//   - GDP (PPP) 2026 (millions USD): IMF World Economic Outlook, via Wikipedia.
//   - Population: most recent figures from Wikipedia (List of countries by population).
//   - Regions: customary geographic groupings, with explicit transcontinental membership.

export type RegionId = "AF" | "EU" | "AS" | "NA" | "SA" | "OC";

export type Country = {
  iso3: string;
  numeric: string;
  name: string;
  capital?: string;
  population?: number;
  gdpPpp2026?: number; // millions USD, IMF 2026 estimate
  regions: RegionId[];
};

export const COUNTRIES: Country[] = [
  // Asia
  { iso3: "CHN", numeric: "156", name: "China", capital: "Beijing", population: 1404890000, gdpPpp2026: 44295453, regions: ["AS"] },
  { iso3: "IND", numeric: "356", name: "India", capital: "New Delhi", population: 1417492000, gdpPpp2026: 18902230, regions: ["AS"] },
  { iso3: "JPN", numeric: "392", name: "Japan", capital: "Tokyo", population: 122860000, gdpPpp2026: 7262163, regions: ["AS"] },
  { iso3: "IDN", numeric: "360", name: "Indonesia", capital: "Jakarta", population: 288315089, gdpPpp2026: 5449145, regions: ["AS"] },
  { iso3: "KOR", numeric: "410", name: "South Korea", capital: "Seoul", population: 51111158, gdpPpp2026: 3540952, regions: ["AS"] },
  { iso3: "SAU", numeric: "682", name: "Saudi Arabia", capital: "Riyadh", population: 35300280, gdpPpp2026: 2894592, regions: ["AS"] },
  { iso3: "TWN", numeric: "158", name: "Taiwan", capital: "Taipei", population: 23270568, gdpPpp2026: 2274626, regions: ["AS"] },
  { iso3: "VNM", numeric: "704", name: "Vietnam", capital: "Hanoi", population: 102300000, gdpPpp2026: 2025331, regions: ["AS"] },
  { iso3: "THA", numeric: "764", name: "Thailand", capital: "Bangkok", population: 65826149, gdpPpp2026: 1963655, regions: ["AS"] },
  { iso3: "BGD", numeric: "050", name: "Bangladesh", capital: "Dhaka", population: 169828911, gdpPpp2026: 1921752, regions: ["AS"] },
  { iso3: "IRN", numeric: "364", name: "Iran", capital: "Tehran", population: 86563000, gdpPpp2026: 1784305, regions: ["AS"] },
  { iso3: "PAK", numeric: "586", name: "Pakistan", capital: "Islamabad", population: 241499431, gdpPpp2026: 1686854, regions: ["AS"] },
  { iso3: "MYS", numeric: "458", name: "Malaysia", capital: "Kuala Lumpur", population: 34334400, gdpPpp2026: 1608504, regions: ["AS"] },
  { iso3: "PHL", numeric: "608", name: "Philippines", capital: "Manila", population: 114123600, gdpPpp2026: 1572561, regions: ["AS"] },
  { iso3: "ARE", numeric: "784", name: "United Arab Emirates", capital: "Abu Dhabi", population: 11294243, gdpPpp2026: 1006293, regions: ["AS"] },
  { iso3: "SGP", numeric: "702", name: "Singapore", capital: "Singapore", population: 6110200, gdpPpp2026: 1063242, regions: ["AS"] },
  { iso3: "HKG", numeric: "344", name: "Hong Kong", capital: "Hong Kong", population: 7510800, gdpPpp2026: 635594, regions: ["AS"] },
  { iso3: "ISR", numeric: "376", name: "Israel", capital: "Jerusalem", population: 10244000, gdpPpp2026: 609411, regions: ["AS"] },
  { iso3: "UZB", numeric: "860", name: "Uzbekistan", capital: "Tashkent", population: 38236704, gdpPpp2026: 552163, regions: ["AS"] },
  { iso3: "IRQ", numeric: "368", name: "Iraq", capital: "Baghdad", population: 46118793, gdpPpp2026: 670507, regions: ["AS"] },
  { iso3: "QAT", numeric: "634", name: "Qatar", capital: "Doha", population: 3214609, gdpPpp2026: 358364, regions: ["AS"] },
  { iso3: "LKA", numeric: "144", name: "Sri Lanka", capital: "Sri Jayawardenepura Kotte", population: 21781800, gdpPpp2026: 343101, regions: ["AS"] },
  { iso3: "MMR", numeric: "104", name: "Myanmar", capital: "Naypyidaw", population: 51375327, gdpPpp2026: 293308, regions: ["AS"] },
  { iso3: "KWT", numeric: "414", name: "Kuwait", capital: "Kuwait City", population: 4881254, gdpPpp2026: 283133, regions: ["AS"] },
  { iso3: "OMN", numeric: "512", name: "Oman", capital: "Muscat", population: 5368120, gdpPpp2026: 247390, regions: ["AS"] },
  { iso3: "NPL", numeric: "524", name: "Nepal", capital: "Kathmandu", population: 29911840, gdpPpp2026: 194062, regions: ["AS"] },
  { iso3: "TKM", numeric: "795", name: "Turkmenistan", capital: "Ashgabat", population: 7057841, gdpPpp2026: 164428, regions: ["AS"] },
  { iso3: "KHM", numeric: "116", name: "Cambodia", capital: "Phnom Penh", population: 17577760, gdpPpp2026: 160483, regions: ["AS"] },
  { iso3: "JOR", numeric: "400", name: "Jordan", capital: "Amman", population: 11937000, gdpPpp2026: 153646, regions: ["AS"] },
  { iso3: "BHR", numeric: "048", name: "Bahrain", capital: "Manama", population: 1594654, gdpPpp2026: 115915, regions: ["AS"] },
  { iso3: "SYR", numeric: "760", name: "Syria", capital: "Damascus", population: 25620427, gdpPpp2026: 109717, regions: ["AS"] },
  { iso3: "AFG", numeric: "004", name: "Afghanistan", capital: "Kabul", population: 43844000, gdpPpp2026: 101020, regions: ["AS"] },
  { iso3: "MAC", numeric: "446", name: "Macau", capital: "Macau", population: 688900, gdpPpp2026: 99611, regions: ["AS"] },
  { iso3: "LAO", numeric: "418", name: "Laos", capital: "Vientiane", population: 7647000, gdpPpp2026: 86490, regions: ["AS"] },
  { iso3: "ARM", numeric: "051", name: "Armenia", capital: "Yerevan", population: 3076200, gdpPpp2026: 82743, regions: ["AS"] },
  { iso3: "MNG", numeric: "496", name: "Mongolia", capital: "Ulaanbaatar", population: 3544835, gdpPpp2026: 80398, regions: ["AS"] },
  { iso3: "KGZ", numeric: "417", name: "Kyrgyzstan", capital: "Bishkek", population: 7404300, gdpPpp2026: 73895, regions: ["AS"] },
  { iso3: "LBN", numeric: "422", name: "Lebanon", capital: "Beirut", population: 5490000, gdpPpp2026: 70189, regions: ["AS"] },
  { iso3: "TJK", numeric: "762", name: "Tajikistan", capital: "Dushanbe", population: 10499000, gdpPpp2026: 69671, regions: ["AS"] },
  { iso3: "BRN", numeric: "096", name: "Brunei", capital: "Bandar Seri Begawan", population: 458600, gdpPpp2026: 45475, regions: ["AS"] },
  { iso3: "YEM", numeric: "887", name: "Yemen", capital: "Sanaa", population: 32684503, gdpPpp2026: 30926, regions: ["AS"] },
  { iso3: "PSE", numeric: "275", name: "Palestine", capital: "Ramallah", population: 5483450, gdpPpp2026: 23153, regions: ["AS"] },
  { iso3: "BTN", numeric: "064", name: "Bhutan", capital: "Thimphu", population: 784043, gdpPpp2026: 15953, regions: ["AS"] },
  { iso3: "MDV", numeric: "462", name: "Maldives", capital: "Malé", population: 515132, gdpPpp2026: 15800, regions: ["AS"] },
  { iso3: "PRK", numeric: "408", name: "North Korea", capital: "Pyongyang", population: 25950000, gdpPpp2026: 15416, regions: ["AS"] },
  { iso3: "TLS", numeric: "626", name: "Timor-Leste", capital: "Dili", population: 1391221, gdpPpp2026: 7523, regions: ["AS"] },

  // Europe
  { iso3: "DEU", numeric: "276", name: "Germany", capital: "Berlin", population: 83497147, gdpPpp2026: 6408420, regions: ["EU"] },
  { iso3: "FRA", numeric: "250", name: "France", capital: "Paris", population: 69081996, gdpPpp2026: 4734241, regions: ["EU"] },
  { iso3: "GBR", numeric: "826", name: "United Kingdom", capital: "London", population: 69487000, gdpPpp2026: 4720863, regions: ["EU"] },
  { iso3: "ITA", numeric: "380", name: "Italy", capital: "Rome", population: 58931425, gdpPpp2026: 3871906, regions: ["EU"] },
  { iso3: "ESP", numeric: "724", name: "Spain", capital: "Madrid", population: 49570725, gdpPpp2026: 2977960, regions: ["EU"] },
  { iso3: "POL", numeric: "616", name: "Poland", capital: "Warsaw", population: 37296000, gdpPpp2026: 2164271, regions: ["EU"] },
  { iso3: "NLD", numeric: "528", name: "Netherlands", capital: "Amsterdam", population: 18137265, gdpPpp2026: 1592206, regions: ["EU"] },
  { iso3: "CHE", numeric: "756", name: "Switzerland", capital: "Bern", population: 9124288, gdpPpp2026: 960599, regions: ["EU"] },
  { iso3: "ROU", numeric: "642", name: "Romania", capital: "Bucharest", population: 19036031, gdpPpp2026: 950384, regions: ["EU"] },
  { iso3: "BEL", numeric: "056", name: "Belgium", capital: "Brussels", population: 11930567, gdpPpp2026: 937719, regions: ["EU"] },
  { iso3: "IRL", numeric: "372", name: "Ireland", capital: "Dublin", population: 5458600, gdpPpp2026: 884699, regions: ["EU"] },
  { iso3: "SWE", numeric: "752", name: "Sweden", capital: "Stockholm", population: 10604061, gdpPpp2026: 829539, regions: ["EU"] },
  { iso3: "UKR", numeric: "804", name: "Ukraine", capital: "Kyiv", population: 28700000, gdpPpp2026: 724527, regions: ["EU"] },
  { iso3: "AUT", numeric: "040", name: "Austria", capital: "Vienna", population: 9219113, gdpPpp2026: 721033, regions: ["EU"] },
  { iso3: "CZE", numeric: "203", name: "Czechia", capital: "Prague", population: 10915839, gdpPpp2026: 690823, regions: ["EU"] },
  { iso3: "NOR", numeric: "578", name: "Norway", capital: "Oslo", population: 5627400, gdpPpp2026: 654160, regions: ["EU"] },
  { iso3: "PRT", numeric: "620", name: "Portugal", capital: "Lisbon", population: 10749635, gdpPpp2026: 567632, regions: ["EU"] },
  { iso3: "DNK", numeric: "208", name: "Denmark", capital: "Copenhagen", population: 6029607, gdpPpp2026: 541335, regions: ["EU"] },
  { iso3: "GRC", numeric: "300", name: "Greece", capital: "Athens", population: 10372335, gdpPpp2026: 488577, regions: ["EU"] },
  { iso3: "HUN", numeric: "348", name: "Hungary", capital: "Budapest", population: 9489000, gdpPpp2026: 482256, regions: ["EU"] },
  { iso3: "FIN", numeric: "246", name: "Finland", capital: "Helsinki", population: 5650933, gdpPpp2026: 387703, regions: ["EU"] },
  { iso3: "BLR", numeric: "112", name: "Belarus", capital: "Minsk", population: 9056080, gdpPpp2026: 322020, regions: ["EU"] },
  { iso3: "BGR", numeric: "100", name: "Bulgaria", capital: "Sofia", population: 6437360, gdpPpp2026: 283481, regions: ["EU"] },
  { iso3: "SVK", numeric: "703", name: "Slovakia", capital: "Bratislava", population: 5409407, gdpPpp2026: 267420, regions: ["EU"] },
  { iso3: "SRB", numeric: "688", name: "Serbia", capital: "Belgrade", population: 6567783, gdpPpp2026: 226376, regions: ["EU"] },
  { iso3: "HRV", numeric: "191", name: "Croatia", capital: "Zagreb", population: 3866233, gdpPpp2026: 211016, regions: ["EU"] },
  { iso3: "LTU", numeric: "440", name: "Lithuania", capital: "Vilnius", population: 2884359, gdpPpp2026: 176929, regions: ["EU"] },
  { iso3: "SVN", numeric: "705", name: "Slovenia", capital: "Ljubljana", population: 2135107, gdpPpp2026: 129498, regions: ["EU"] },
  { iso3: "LUX", numeric: "442", name: "Luxembourg", capital: "Luxembourg", population: 681973, gdpPpp2026: 109016, regions: ["EU"] },
  { iso3: "LVA", numeric: "428", name: "Latvia", capital: "Riga", population: 1818300, gdpPpp2026: 85118, regions: ["EU"] },
  { iso3: "BIH", numeric: "070", name: "Bosnia and Herzegovina", capital: "Sarajevo", population: 3412000, gdpPpp2026: 82892, regions: ["EU"] },
  { iso3: "EST", numeric: "233", name: "Estonia", capital: "Tallinn", population: 1360745, gdpPpp2026: 70711, regions: ["EU"] },
  { iso3: "ALB", numeric: "008", name: "Albania", capital: "Tirana", population: 2363314, gdpPpp2026: 67366, regions: ["EU"] },
  { iso3: "MKD", numeric: "807", name: "North Macedonia", capital: "Skopje", population: 1822612, gdpPpp2026: 57315, regions: ["EU"] },
  { iso3: "MDA", numeric: "498", name: "Moldova", capital: "Chișinău", population: 2381300, gdpPpp2026: 49537, regions: ["EU"] },
  { iso3: "MLT", numeric: "470", name: "Malta", capital: "Valletta", population: 574250, gdpPpp2026: 47260, regions: ["EU"] },
  { iso3: "ISL", numeric: "352", name: "Iceland", capital: "Reykjavík", population: 394530, gdpPpp2026: 32928, regions: ["EU"] },
  { iso3: "XKX", numeric: "983", name: "Kosovo", capital: "Pristina", population: 1585566, gdpPpp2026: 34041, regions: ["EU"] },
  { iso3: "MNE", numeric: "499", name: "Montenegro", capital: "Podgorica", population: 623327, gdpPpp2026: 22689, regions: ["EU"] },
  { iso3: "MCO", numeric: "492", name: "Monaco", capital: "Monaco", population: 36000, gdpPpp2026: 8924, regions: ["EU"] },
  { iso3: "LIE", numeric: "438", name: "Liechtenstein", capital: "Vaduz", population: 40000, gdpPpp2026: 8133, regions: ["EU"] },
  { iso3: "AND", numeric: "020", name: "Andorra", capital: "Andorra la Vella", population: 89368, gdpPpp2026: 6932, regions: ["EU"] },
  { iso3: "SMR", numeric: "674", name: "San Marino", capital: "San Marino", population: 33000, gdpPpp2026: 3001, regions: ["EU"] },
  { iso3: "FRO", numeric: "234", name: "Faroe Islands", capital: "Tórshavn", population: 54000, gdpPpp2026: 4255, regions: ["EU"] },
  { iso3: "VAT", numeric: "336", name: "Vatican City", capital: "Vatican City", population: 800, regions: ["EU"] },

  // Transcontinental — Europe + Asia
  { iso3: "RUS", numeric: "643", name: "Russia", capital: "Moscow", population: 146028325, gdpPpp2026: 7525159, regions: ["EU", "AS"] },
  { iso3: "TUR", numeric: "792", name: "Turkey", capital: "Ankara", population: 86092168, gdpPpp2026: 4025249, regions: ["EU", "AS"] },
  { iso3: "KAZ", numeric: "398", name: "Kazakhstan", capital: "Astana", population: 20532240, gdpPpp2026: 993672, regions: ["AS"] },
  { iso3: "AZE", numeric: "031", name: "Azerbaijan", capital: "Baku", population: 10259701, gdpPpp2026: 281296, regions: ["AS"] },
  { iso3: "GEO", numeric: "268", name: "Georgia", capital: "Tbilisi", population: 3704500, gdpPpp2026: 125448, regions: ["AS"] },
  { iso3: "CYP", numeric: "196", name: "Cyprus", capital: "Nicosia", population: 983000, gdpPpp2026: 67441, regions: ["EU", "AS"] },
  // Northern Cyprus (TRNC) — unrecognized state. Numeric "999" is a placeholder
  // (no UN M49 code). It will NOT render as a separate shape on the current
  // world-atlas TopoJSON, which represents Cyprus as one polygon; the entry is
  // here so the data is queryable and ready for a boundary file that includes
  // the de facto division. GDP (PPP) is an internal estimate based on the
  // standard ~1:5 ratio with the Republic of Cyprus; population from the TRNC
  // State Planning Organization via Wikipedia (31 Dec 2023).
  { iso3: "CYN", numeric: "999", name: "Northern Cyprus", capital: "North Nicosia", population: 476214, gdpPpp2026: 13500, regions: ["EU", "AS"] },

  // Africa
  { iso3: "EGY", numeric: "818", name: "Egypt", capital: "Cairo", population: 107868296, gdpPpp2026: 2566688, regions: ["AF"] },
  { iso3: "NGA", numeric: "566", name: "Nigeria", capital: "Abuja", population: 223800000, gdpPpp2026: 2424223, regions: ["AF"] },
  { iso3: "ZAF", numeric: "710", name: "South Africa", capital: "Pretoria", population: 63100945, gdpPpp2026: 1070835, regions: ["AF"] },
  { iso3: "DZA", numeric: "012", name: "Algeria", capital: "Algiers", population: 47400000, gdpPpp2026: 941544, regions: ["AF"] },
  { iso3: "ETH", numeric: "231", name: "Ethiopia", capital: "Addis Ababa", population: 111652998, gdpPpp2026: 558897, regions: ["AF"] },
  { iso3: "MAR", numeric: "504", name: "Morocco", capital: "Rabat", population: 36828330, gdpPpp2026: 469394, regions: ["AF"] },
  { iso3: "KEN", numeric: "404", name: "Kenya", capital: "Nairobi", population: 53330978, gdpPpp2026: 435226, regions: ["AF"] },
  { iso3: "AGO", numeric: "024", name: "Angola", capital: "Luanda", population: 38778554, gdpPpp2026: 423947, regions: ["AF"] },
  { iso3: "GHA", numeric: "288", name: "Ghana", capital: "Accra", population: 33742380, gdpPpp2026: 325428, regions: ["AF"] },
  { iso3: "TZA", numeric: "834", name: "Tanzania", capital: "Dodoma", population: 68153004, gdpPpp2026: 320879, regions: ["AF"] },
  { iso3: "CIV", numeric: "384", name: "Ivory Coast", capital: "Yamoussoukro", population: 31719275, gdpPpp2026: 293446, regions: ["AF"] },
  { iso3: "UGA", numeric: "800", name: "Uganda", capital: "Kampala", population: 45905417, gdpPpp2026: 208381, regions: ["AF"] },
  { iso3: "TUN", numeric: "788", name: "Tunisia", capital: "Tunis", population: 11972169, gdpPpp2026: 196564, regions: ["AF"] },
  { iso3: "CMR", numeric: "120", name: "Cameroon", capital: "Yaoundé", population: 29442327, gdpPpp2026: 183677, regions: ["AF"] },
  { iso3: "ZWE", numeric: "716", name: "Zimbabwe", capital: "Harare", population: 17073087, gdpPpp2026: 149683, regions: ["AF"] },
  { iso3: "LBY", numeric: "434", name: "Libya", capital: "Tripoli", population: 7459000, gdpPpp2026: 141260, regions: ["AF"] },
  { iso3: "SDN", numeric: "729", name: "Sudan", capital: "Khartoum", population: 51662000, gdpPpp2026: 126791, regions: ["AF"] },
  { iso3: "SEN", numeric: "686", name: "Senegal", capital: "Dakar", population: 19075959, gdpPpp2026: 109634, regions: ["AF"] },
  { iso3: "ZMB", numeric: "894", name: "Zambia", capital: "Lusaka", population: 19693423, gdpPpp2026: 102983, regions: ["AF"] },
  { iso3: "COD", numeric: "180", name: "DR Congo", capital: "Kinshasa", population: 112832000, gdpPpp2026: 235938, regions: ["AF"] },
  { iso3: "MLI", numeric: "466", name: "Mali", capital: "Bamako", population: 22395489, gdpPpp2026: 95358, regions: ["AF"] },
  { iso3: "GIN", numeric: "324", name: "Guinea", capital: "Conakry", population: 17521167, gdpPpp2026: 83856, regions: ["AF"] },
  { iso3: "BFA", numeric: "854", name: "Burkina Faso", capital: "Ouagadougou", population: 24070553, gdpPpp2026: 79537, regions: ["AF"] },
  { iso3: "BEN", numeric: "204", name: "Benin", capital: "Porto-Novo", population: 13224860, gdpPpp2026: 78131, regions: ["AF"] },
  { iso3: "MDG", numeric: "450", name: "Madagascar", capital: "Antananarivo", population: 31727042, gdpPpp2026: 68061, regions: ["AF"] },
  { iso3: "NER", numeric: "562", name: "Niger", capital: "Niamey", population: 27522750, gdpPpp2026: 67419, regions: ["AF"] },
  { iso3: "TCD", numeric: "148", name: "Chad", capital: "N'Djamena", population: 19340757, gdpPpp2026: 67405, regions: ["AF"] },
  { iso3: "RWA", numeric: "646", name: "Rwanda", capital: "Kigali", population: 14104969, gdpPpp2026: 65461, regions: ["AF"] },
  { iso3: "MOZ", numeric: "508", name: "Mozambique", capital: "Maputo", population: 34090466, gdpPpp2026: 62578, regions: ["AF"] },
  { iso3: "GAB", numeric: "266", name: "Gabon", capital: "Libreville", population: 2469296, gdpPpp2026: 60889, regions: ["AF"] },
  { iso3: "BWA", numeric: "072", name: "Botswana", capital: "Gaborone", population: 2359609, gdpPpp2026: 56949, regions: ["AF"] },
  { iso3: "COG", numeric: "178", name: "Republic of the Congo", capital: "Brazzaville", population: 6142180, gdpPpp2026: 44754, regions: ["AF"] },
  { iso3: "MWI", numeric: "454", name: "Malawi", capital: "Lilongwe", population: 20734262, gdpPpp2026: 44473, regions: ["AF"] },
  { iso3: "MUS", numeric: "480", name: "Mauritius", capital: "Port Louis", population: 1241856, gdpPpp2026: 44265, regions: ["AF"] },
  { iso3: "MRT", numeric: "478", name: "Mauritania", capital: "Nouakchott", population: 4927532, gdpPpp2026: 43912, regions: ["AF"] },
  { iso3: "NAM", numeric: "516", name: "Namibia", capital: "Windhoek", population: 3022401, gdpPpp2026: 39350, regions: ["AF"] },
  { iso3: "TGO", numeric: "768", name: "Togo", capital: "Lomé", population: 8095498, gdpPpp2026: 37644, regions: ["AF"] },
  { iso3: "SLE", numeric: "694", name: "Sierra Leone", capital: "Freetown", population: 9077691, gdpPpp2026: 35190, regions: ["AF"] },
  { iso3: "SOM", numeric: "706", name: "Somalia", capital: "Mogadishu", population: 19655000, gdpPpp2026: 34108, regions: ["AF"] },
  { iso3: "GNQ", numeric: "226", name: "Equatorial Guinea", capital: "Malabo", population: 1668768, gdpPpp2026: 32086, regions: ["AF"] },
  { iso3: "BDI", numeric: "108", name: "Burundi", capital: "Gitega", population: 12332788, gdpPpp2026: 15363, regions: ["AF"] },
  { iso3: "SSD", numeric: "728", name: "South Sudan", capital: "Juba", population: 15786898, gdpPpp2026: 19157, regions: ["AF"] },
  { iso3: "SWZ", numeric: "748", name: "Eswatini", capital: "Mbabane", population: 1235549, gdpPpp2026: 16746, regions: ["AF"] },
  { iso3: "LBR", numeric: "430", name: "Liberia", capital: "Monrovia", population: 5248621, gdpPpp2026: 12266, regions: ["AF"] },
  { iso3: "GMB", numeric: "270", name: "Gambia", capital: "Banjul", population: 2422712, gdpPpp2026: 11323, regions: ["AF"] },
  { iso3: "DJI", numeric: "262", name: "Djibouti", capital: "Djibouti", population: 1066809, gdpPpp2026: 10865, regions: ["AF"] },
  { iso3: "CAF", numeric: "140", name: "Central African Republic", capital: "Bangui", population: 6470307, gdpPpp2026: 8367, regions: ["AF"] },
  { iso3: "LSO", numeric: "426", name: "Lesotho", capital: "Maseru", population: 2116427, gdpPpp2026: 7903, regions: ["AF"] },
  { iso3: "GNB", numeric: "624", name: "Guinea-Bissau", capital: "Bissau", population: 1852784, gdpPpp2026: 7201, regions: ["AF"] },
  { iso3: "CPV", numeric: "132", name: "Cape Verde", capital: "Praia", population: 491233, gdpPpp2026: 6882, regions: ["AF"] },
  { iso3: "ERI", numeric: "232", name: "Eritrea", capital: "Asmara", population: 3607000, gdpPpp2026: 6405, regions: ["AF"] },
  { iso3: "SYC", numeric: "690", name: "Seychelles", capital: "Victoria", population: 123097, gdpPpp2026: 4566, regions: ["AF"] },
  { iso3: "COM", numeric: "174", name: "Comoros", capital: "Moroni", population: 944388, gdpPpp2026: 3925, regions: ["AF"] },
  { iso3: "STP", numeric: "678", name: "São Tomé and Príncipe", capital: "São Tomé", population: 209607, gdpPpp2026: 1644, regions: ["AF"] },
  { iso3: "ESH", numeric: "732", name: "Western Sahara", capital: "El Aaiún", population: 600904, regions: ["AF"] },

  // North America (incl. Central America & Caribbean)
  { iso3: "USA", numeric: "840", name: "United States", capital: "Washington, D.C.", population: 341784857, gdpPpp2026: 32383920, regions: ["NA"] },
  { iso3: "MEX", numeric: "484", name: "Mexico", capital: "Mexico City", population: 131001723, gdpPpp2026: 3581975, regions: ["NA"] },
  { iso3: "CAN", numeric: "124", name: "Canada", capital: "Ottawa", population: 41472081, gdpPpp2026: 2910718, regions: ["NA"] },
  { iso3: "GTM", numeric: "320", name: "Guatemala", capital: "Guatemala City", population: 18312373, gdpPpp2026: 303027, regions: ["NA"] },
  { iso3: "DOM", numeric: "214", name: "Dominican Republic", capital: "Santo Domingo", population: 10771504, gdpPpp2026: 353142, regions: ["NA"] },
  { iso3: "CRI", numeric: "188", name: "Costa Rica", capital: "San José", population: 5191824, gdpPpp2026: 184977, regions: ["NA"] },
  { iso3: "PAN", numeric: "591", name: "Panama", capital: "Panama City", population: 4064780, gdpPpp2026: 214435, regions: ["NA"] },
  { iso3: "SLV", numeric: "222", name: "El Salvador", capital: "San Salvador", population: 6029976, gdpPpp2026: 95404, regions: ["NA"] },
  { iso3: "HND", numeric: "340", name: "Honduras", capital: "Tegucigalpa", population: 10186738, gdpPpp2026: 91967, regions: ["NA"] },
  { iso3: "NIC", numeric: "558", name: "Nicaragua", capital: "Managua", population: 6874748, gdpPpp2026: 69515, regions: ["NA"] },
  { iso3: "CUB", numeric: "192", name: "Cuba", capital: "Havana", population: 9748007, gdpPpp2026: 81165, regions: ["NA"] },
  { iso3: "HTI", numeric: "332", name: "Haiti", capital: "Port-au-Prince", population: 11867032, gdpPpp2026: 38084, regions: ["NA"] },
  { iso3: "JAM", numeric: "388", name: "Jamaica", capital: "Kingston", population: 2774538, gdpPpp2026: 38301, regions: ["NA"] },
  { iso3: "TTO", numeric: "780", name: "Trinidad and Tobago", capital: "Port of Spain", population: 1367764, gdpPpp2026: 53479, regions: ["NA"] },
  { iso3: "PRI", numeric: "630", name: "Puerto Rico", capital: "San Juan", population: 3184195, gdpPpp2026: 168670, regions: ["NA"] },
  { iso3: "BHS", numeric: "044", name: "Bahamas", capital: "Nassau", population: 398165, gdpPpp2026: 18382, regions: ["NA"] },
  { iso3: "BLZ", numeric: "084", name: "Belize", capital: "Belmopan", population: 417634, gdpPpp2026: 6656, regions: ["NA"] },
  { iso3: "BRB", numeric: "052", name: "Barbados", capital: "Bridgetown", population: 267800, gdpPpp2026: 7719, regions: ["NA"] },
  { iso3: "LCA", numeric: "662", name: "Saint Lucia", capital: "Castries", population: 184100, gdpPpp2026: 5554, regions: ["NA"] },
  { iso3: "GRD", numeric: "308", name: "Grenada", capital: "St. George's", population: 109021, gdpPpp2026: 2657, regions: ["NA"] },
  { iso3: "VCT", numeric: "670", name: "Saint Vincent and the Grenadines", capital: "Kingstown", population: 110872, gdpPpp2026: 2449, regions: ["NA"] },
  { iso3: "ATG", numeric: "028", name: "Antigua and Barbuda", capital: "Saint John's", population: 103603, gdpPpp2026: 3497, regions: ["NA"] },
  { iso3: "DMA", numeric: "212", name: "Dominica", capital: "Roseau", population: 73000, gdpPpp2026: 1558, regions: ["NA"] },
  { iso3: "KNA", numeric: "659", name: "Saint Kitts and Nevis", capital: "Basseterre", population: 48000, gdpPpp2026: 1812, regions: ["NA"] },
  { iso3: "GRL", numeric: "304", name: "Greenland", capital: "Nuuk", population: 56000, gdpPpp2026: 4483, regions: ["NA"] },
  { iso3: "BMU", numeric: "060", name: "Bermuda", capital: "Hamilton", population: 64000, gdpPpp2026: 7738, regions: ["NA"] },
  { iso3: "CYM", numeric: "136", name: "Cayman Islands", capital: "George Town", population: 88833, gdpPpp2026: 6631, regions: ["NA"] },
  { iso3: "ABW", numeric: "533", name: "Aruba", capital: "Oranjestad", population: 109435, gdpPpp2026: 6373, regions: ["NA"] },
  { iso3: "CUW", numeric: "531", name: "Curaçao", capital: "Willemstad", population: 156115, gdpPpp2026: 4785, regions: ["NA"] },
  { iso3: "SXM", numeric: "534", name: "Sint Maarten", capital: "Philipsburg", population: 40000, gdpPpp2026: 2258, regions: ["NA"] },
  { iso3: "VIR", numeric: "850", name: "U.S. Virgin Islands", capital: "Charlotte Amalie", population: 87146, gdpPpp2026: 5249, regions: ["NA"] },
  { iso3: "TCA", numeric: "796", name: "Turks and Caicos Islands", capital: "Cockburn Town", population: 46000, gdpPpp2026: 1766, regions: ["NA"] },

  // South America
  { iso3: "BRA", numeric: "076", name: "Brazil", capital: "Brasília", population: 213421037, gdpPpp2026: 5229586, regions: ["SA"] },
  { iso3: "ARG", numeric: "032", name: "Argentina", capital: "Buenos Aires", population: 46387098, gdpPpp2026: 1591288, regions: ["SA"] },
  { iso3: "COL", numeric: "170", name: "Colombia", capital: "Bogotá", population: 53057212, gdpPpp2026: 1258920, regions: ["SA"] },
  { iso3: "CHL", numeric: "152", name: "Chile", capital: "Santiago", population: 20206953, gdpPpp2026: 752358, regions: ["SA"] },
  { iso3: "PER", numeric: "604", name: "Peru", capital: "Lima", population: 34350244, gdpPpp2026: 699083, regions: ["SA"] },
  { iso3: "ECU", numeric: "218", name: "Ecuador", capital: "Quito", population: 18103660, gdpPpp2026: 323282, regions: ["SA"] },
  { iso3: "VEN", numeric: "862", name: "Venezuela", capital: "Caracas", population: 28517000, gdpPpp2026: 254372, regions: ["SA"] },
  { iso3: "BOL", numeric: "068", name: "Bolivia", capital: "Sucre", population: 11365333, gdpPpp2026: 161816, regions: ["SA"] },
  { iso3: "PRY", numeric: "600", name: "Paraguay", capital: "Asunción", population: 6109644, gdpPpp2026: 150841, regions: ["SA"] },
  { iso3: "URY", numeric: "858", name: "Uruguay", capital: "Montevideo", population: 3485931, gdpPpp2026: 135847, regions: ["SA"] },
  { iso3: "GUY", numeric: "328", name: "Guyana", capital: "Georgetown", population: 956044, gdpPpp2026: 97761, regions: ["SA"] },
  { iso3: "SUR", numeric: "740", name: "Suriname", capital: "Paramaribo", population: 616500, gdpPpp2026: 15333, regions: ["SA"] },
  { iso3: "GUF", numeric: "254", name: "French Guiana", capital: "Cayenne", population: 295000, regions: ["SA"] },
  { iso3: "FLK", numeric: "238", name: "Falkland Islands", capital: "Stanley", population: 3700, regions: ["SA"] },

  // Oceania
  { iso3: "AUS", numeric: "036", name: "Australia", capital: "Canberra", population: 27724744, gdpPpp2026: 2098888, regions: ["OC"] },
  { iso3: "NZL", numeric: "554", name: "New Zealand", capital: "Wellington", population: 5342000, gdpPpp2026: 312297, regions: ["OC"] },
  { iso3: "PNG", numeric: "598", name: "Papua New Guinea", capital: "Port Moresby", population: 10185363, gdpPpp2026: 52105, regions: ["OC"] },
  { iso3: "FJI", numeric: "242", name: "Fiji", capital: "Suva", population: 902623, gdpPpp2026: 16070, regions: ["OC"] },
  { iso3: "SLB", numeric: "090", name: "Solomon Islands", capital: "Honiara", population: 750325, gdpPpp2026: 2190, regions: ["OC"] },
  { iso3: "VUT", numeric: "548", name: "Vanuatu", capital: "Port Vila", population: 321409, gdpPpp2026: 1402, regions: ["OC"] },
  { iso3: "WSM", numeric: "882", name: "Samoa", capital: "Apia", population: 205557, gdpPpp2026: 1897, regions: ["OC"] },
  { iso3: "TON", numeric: "776", name: "Tonga", capital: "Nukuʻalofa", population: 100179, gdpPpp2026: 840, regions: ["OC"] },
  { iso3: "KIR", numeric: "296", name: "Kiribati", capital: "South Tarawa", population: 120740, gdpPpp2026: 515, regions: ["OC"] },
  { iso3: "FSM", numeric: "583", name: "Federated States of Micronesia", capital: "Palikir", population: 75817, gdpPpp2026: 478, regions: ["OC"] },
  { iso3: "PLW", numeric: "585", name: "Palau", capital: "Ngerulmud", population: 18000, gdpPpp2026: 361, regions: ["OC"] },
  { iso3: "MHL", numeric: "584", name: "Marshall Islands", capital: "Majuro", population: 42000, gdpPpp2026: 301, regions: ["OC"] },
  { iso3: "NRU", numeric: "520", name: "Nauru", capital: "Yaren", population: 12000, gdpPpp2026: 150, regions: ["OC"] },
  { iso3: "TUV", numeric: "798", name: "Tuvalu", capital: "Funafuti", population: 11000, gdpPpp2026: 64, regions: ["OC"] },
  { iso3: "NCL", numeric: "540", name: "New Caledonia", capital: "Nouméa", population: 264596, regions: ["OC"] },
  { iso3: "PYF", numeric: "258", name: "French Polynesia", capital: "Papeete", population: 279500, regions: ["OC"] },
  { iso3: "GUM", numeric: "316", name: "Guam", capital: "Hagåtña", population: 153836, regions: ["OC"] },
];

const byIso3 = new Map(COUNTRIES.map((c) => [c.iso3, c]));
const byNumeric = new Map(COUNTRIES.map((c) => [parseInt(c.numeric, 10), c]));

// Bridges between Natural Earth's ADM0_A3 codes and our canonical ISO 3166-1
// codes for entries where the two diverge. Add to this when a country shows up
// as un-coloured on the map.
const NE_TO_ISO3: Record<string, string> = {
  KOS: "XKX", // Kosovo (NE uses KOS; ISO/IMF/EU use XKX)
};

export function findByIso3(iso3: string): Country | undefined {
  return byIso3.get(iso3);
}

export function findByNumeric(numeric: string | number): Country | undefined {
  const n = typeof numeric === "number" ? numeric : parseInt(numeric, 10);
  return byNumeric.get(n);
}

// Match a TopoJSON / GeoJSON feature against our country dataset. Handles both
// world-atlas style (numeric ISO 3166-1 in `id`) and Natural Earth style
// (properties.ISO_A3 / ADM0_A3). Falls back to NAME / ADMIN as last resort.
type GeoFeatureLike = {
  id?: string | number;
  properties?: Record<string, unknown>;
};

export function findByGeo(geo: GeoFeatureLike): Country | undefined {
  const props = (geo.properties ?? {}) as Record<string, string | number | null | undefined>;

  const tryIso = (raw: unknown): Country | undefined => {
    if (typeof raw !== "string") return undefined;
    if (raw === "-99" || raw === "-1" || raw.length !== 3) return undefined;
    const aliased = NE_TO_ISO3[raw] ?? raw;
    return byIso3.get(aliased);
  };

  // ADM0_A3 first — Natural Earth's de facto code, which fills in "CYN" for
  // Northern Cyprus and similar unrecognized states (where ISO_A3 is "-99").
  const fromAdm = tryIso(props.ADM0_A3);
  if (fromAdm) return fromAdm;

  const fromIso = tryIso(props.ISO_A3) ?? tryIso(props.iso_a3);
  if (fromIso) return fromIso;

  if (geo.id != null) {
    const num = parseInt(String(geo.id), 10);
    if (!Number.isNaN(num)) {
      const c = byNumeric.get(num);
      if (c) return c;
    }
  }

  return undefined;
}
