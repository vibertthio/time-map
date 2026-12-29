import { addJapan } from './japan.js'

// Dates are signed historical years. The drawing places 1 CE on the BCE/CE boundary.
export const FIRST = -3300
export const LAST = 2000
export const WIDTH = 1500
export const GUTTER = 118
export const STEP = 61
export const y = year => 26 + ((year === 1 ? 0 : year) - FIRST) * STEP / 100
export const HEIGHT = y(LAST) + 32
export const yearText = year => Math.abs(year || 1) + (year < 0 ? ' BCE' : ' CE')
export const spanText = ({ start, end = start, circa, type }) => {
  if (end === LAST && type === 'band') return 'From ' + yearText(start)
  const from = start < 0 && end > 0 ? yearText(start) : Math.abs(start)
  return (circa ? 'c. ' : '') + (start === end ? yearText(start) : from + '–' + yearText(end))
}

export const colors = {
  green: '#90bf97', gold: '#efbf40', orange: '#ef9930', red: '#eb705e',
  violet: '#ba94c5', sand: '#b9ab90', blue: '#74b9d8',
}
export const regions = [
  ['andes', 164, 'Andean\nPeoples', 'green'],
  ['meso', 277, 'Mesoamerica\n& Caribbean', 'gold'],
  ['north', 397, 'North\nAmerica', 'orange'],
  ['africa', 509, 'Sub-Saharan\nAfrica', 'red'],
  ['europe', 630, 'Europe', 'violet'],
  ['med', 755, 'Mediterranean', 'sand'],
  ['egypt', 876, 'Egypt &\nthe Nile', 'green'],
  ['west', 981, 'West Asia', 'sand'],
  ['steppe', 1094, 'Central\nEurasia', 'blue'],
  ['india', 1200, 'South & SE\nAsia', 'orange'],
  ['china', 1315, 'East Asia', 'red'],
  ['pacific', 1434, 'Japan &\nthe Pacific', 'sand'],
].map(([id, x, label, color]) => ({ id, x, label, color, name: label.replace('\n', ' ') }))

export const eras = [
  [-3300, -2100, 'Early Bronze Age', 'Cities grew in several river valleys. Some households sent grain to temples, others shipped cotton to fishing villages. Look across the chart to see how different ways of organizing labor supported large settlements.'],
  [-2100, -1200, 'Late Bronze Age', 'Tin, copper, cloth and gifts passed between distant courts. Read across from Egypt to the Aegean and Mesopotamia to follow the relationships behind bronze making. This section also covers the Middle Bronze Age.'],
  [-1200, -600, 'Iron Age', 'As some palace economies broke apart, merchants and new kingdoms made different connections. Compare Phoenician ports with the Zhou court and the centers of Olmec art.'],
  [-600, 500, 'Classical Antiquity', 'Rulers faced the problem of governing people far beyond a capital. Compare the roads, coins and written orders of the Persian, Mauryan, Roman and Han empires.'],
  [500, 1500, 'Middle Ages', 'Caravan towns, pilgrim routes and ocean ports brought communities into contact. Follow the flow of gold across the Sahara, ideas across Asia and people across the Pacific.'],
  [1500, 2000, 'Modern Period', 'Ocean crossings connected populations on an unprecedented scale. Conquest, slavery and resistance reshaped those connections, as did industrial production, independence movements and global wars.'],
].map(([start, end, name, body]) => ({ id: 'era-' + start, start, end, name, body }))

const chapters = {
  2: 'Early humans', 3: 'Early civilizations and urban societies', 4: 'The Near East',
  5: 'Asia in ancient times', 6: 'Mediterranean peoples', 7: 'Experiencing the Roman Empire',
  8: 'The Americas in ancient times', 9: 'Africa in ancient times', 10: 'Empires of faith',
  11: 'The rise of Islam and the caliphates', 12: 'The Indian Ocean and East Asia',
  13: 'The post-Roman West and the Crusades', 14: 'The steppe empire of the Mongols',
  15: 'States and societies in sub-Saharan Africa', 16: 'Climate and plague', 17: 'The Ottomans, Mamluks and Ming',
  102: 'East Asia and the Indian Ocean', 103: 'Early modern Africa', 104: 'The Islamic world',
  105: 'Foundations of the Atlantic world', 106: 'Colonization and economic expansion',
  107: 'Revolutions in Europe and North America', 108: 'Revolutions in Latin America',
  109: 'Expansion in the industrial age', 110: 'Life in the industrial age', 111: 'The First World War',
  112: 'The interwar period', 113: 'The Second World War', 114: 'Cold War conflicts', 115: 'The contemporary world',
}
export function reading(ref) {
  if (Array.isArray(ref)) return ref
  if (typeof ref === 'string') return ['UNESCO World Heritage Centre', 'https://whc.unesco.org/en/list/' + ref + '/']
  return ['OpenStax · ' + chapters[ref], 'https://openstax.org/books/world-history-volume-' + (ref >= 100 ? 2 : 1) + '/pages/' + ref % 100 + '-introduction']
}
const nile = ['The Met · Early Egypt', 'https://artistproject.metmuseum.org/toah/ht/02/afe.html']
const sumer = ['The Met · Early Mesopotamia', 'https://artistproject.metmuseum.org/toah/ht/02/wam.html']
const voyaging = ['Australian National University · Austronesian expansion', 'https://press-files.anu.edu.au/downloads/press/p63701/html/ch02s05.html']

// Horizontal coordinates follow the printed chart. Events may offset the caption
// from the date to leave room for a neighboring picture or a short reign.
export const entries = []
function add(type, id, region, start, end, x, width, name, body, ref, extra) {
  const lane = regions.find(r => r.id === region)
  entries.push({ type, id, region, start, end, x, width, name, body, ref,
    label: name, color: lane.color, circa: start < -500, ...extra })
}
function band(id, region, start, end, x, width, name, body, ref, extra) {
  add('band', id, region, start, end, x, width, name, body, ref, extra)
}
function point(id, region, year, x, width, name, body, ref, extra) {
  add('point', id, region, year, year, x, width, name, body, ref, extra)
}
function theme(id, region, year, x, width, name, label, sub, body, ref, extra) {
  add('theme', id, region, year, year, x, width, name, body, ref, { label, sub, ...extra })
}

// The first cities and long-distance exchange
band('norte-chico', 'andes', -3000, -1800, 164, 24, 'Norte Chico Civilization',
  'Fishing communities on the Pacific coast exchanged dried fish for cotton from irrigated valleys. The cotton made fishing nets possible. Inland, builders raised huge stone platforms and circular plazas centuries before pottery became common here.', '1269', { art: 'caral' })
point('caral', 'andes', -2880, 219, 79, 'The city of Caral',
  'On a terrace above the Supe River in Peru, people gathered around sunken circular courts. Builders packed stones into woven fiber bags and stacked them inside platforms. The fibers give archaeologists a way to date the construction.', '1269',
  { label: 'Pyramids rise at Caral, Peru', art: 'caral', size: 89, above: true })
point('cotton', 'andes', -2460, 225, 80, 'Cotton and fishing nets',
  'A net could catch many small anchovies at once. On the Peruvian coast, fishing and farming supported each other because irrigated fields supplied fibers to people who lived by the sea.', 8)
point('maize', 'meso', -2640, 337, 99, 'Maize farming spreads',
  'Generations of farmers selected plants with more kernels and ears that stayed intact at harvest. Maize descended from a grass called teosinte. Its changing form records thousands of years of human choices in Mexico.', 8)
point('pine', 'north', -2830, 394, 186, 'The Methuselah tree',
  'A bristlecone pine in California’s White Mountains began growing over 4,800 years ago. Its annual growth rings carry evidence of wet and dry years. Overlapping ring patterns from living and dead wood help scientists date much older samples.', ['US Forest Service · Inyo National Forest', 'https://www.fs.usda.gov/Internet/FSE_DOCUMENTS/stelprdb5341412.pdf#page=40'],
  { label: 'Methuselah, a bristlecone pine, takes root in California', art: 'pine', size: 72, side: true })
point('sahara', 'africa', -3000, 573, 106, 'The Sahara grows drier',
  'Lake sediments and rock paintings preserve evidence of wetter landscapes in northern Africa. As rainfall patterns shifted over many centuries, herders adjusted their routes and some communities moved toward permanent water, including the Nile.', 9)
band('kerma', 'africa', -2500, -1500, 544, 20, 'Kingdom of Kerma',
  'At a bend in the Nile in what is now Sudan, Kerma controlled routes between central Africa and Egypt. Its great mud-brick buildings and finely polished pottery reveal a powerful court that competed and traded with its northern neighbor.', 9, { art: 'kerma', label: 'Kerma' })
point('kerma-pottery', 'africa', -1790, 596, 75, 'Nubian ceramics',
  'Kerma potters made strikingly thin beakers with a glossy dark rim and a red body. Controlling how much oxygen reached different parts of a vessel during firing produced the two colors. Fine vessels often accompanied burials.', 9,
  { label: 'Black-topped pottery at Kerma', art: 'kerma', size: 59, above: true })
band('malta', 'med', -3300, -2500, 740, 17, 'Megalithic Malta',
  'On Malta and Gozo, communities fitted enormous limestone blocks around a series of curved rooms. Different temples were built, enlarged and reused over many generations. The oldest parts of the tradition predate the top of this chart.', '132', { art: 'malta' })
point('temples', 'med', -3180, 632, 168, 'The temples of Malta',
  'At Ġgantija on Gozo, two temple buildings share an outer wall. Their name recalls a later story about giants. Builders used local limestone and arranged rooms around a central passage long before Egypt’s great pyramids.', '132',
  { label: 'Stone temples on Malta and Gozo', art: 'malta', size: 131, above: true })
point('beaker', 'europe', -2720, 671, 112, 'Bell Beaker culture',
  'Distinctive bell-shaped pots turn up in graves from Iberia to central Europe. In some places the pots traveled with migrants. Elsewhere local communities adopted their shape. An object style can spread in several ways.', ['Natural History Museum · Beaker people', 'https://www.nhm.ac.uk/discover/news/2018/february/the-beaker-people-a-new-population-for-ancient-britain.html'])
point('stonehenge', 'europe', -2500, 635, 159, 'Stonehenge',
  'People had already dug a circular ditch here about five centuries before the largest stones went up. Builders shaped joints to lock horizontal lintels onto the uprights. The central axis frames the midsummer sunrise and midwinter sunset.', ['English Heritage · Stonehenge', 'https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/'],
  { label: 'The great stones of Stonehenge are raised', art: 'stonehenge', size: 157, above: true, dx: 9 })
point('bronze', 'europe', -2250, 606, 99, 'Bronze working spreads',
  'Mixing copper with tin produced a hard metal that could be cast into tools and weapons. Because the two ores rarely occur together, metalworkers relied on exchange networks reaching far beyond their settlements.', 3)
theme('drought', 'west', -2200, 759, 190, 'The 4.2 kiloyear event', '4.2 kiloyear event', 'Drought in several regions',
  'Some lake beds, caves and marine sediments record unusually dry conditions around 4,200 years ago. The timing and intensity varied by region. Scholars still debate how much these changes contributed to political crises in Egypt and Mesopotamia.', ['The Holocene · Review of the evidence', 'https://journals.sagepub.com/doi/full/10.1177/09596836241254486'], { dx: 0 })
band('dynastic', 'egypt', -3100, -2650, 876, 19, 'Early Dynastic Egypt',
  'Kings based in the Nile Valley brought the delta and the southern valley under a single crown. Royal tombs, seals and labels show officials collecting and moving goods. The river connected a very long, narrow kingdom.', nile)
point('hieroglyphs', 'egypt', -3220, 820, 87, 'Early hieroglyphs',
  'Small bone and ivory labels from elite tombs at Abydos carry some of Egypt’s earliest signs. They may have marked places or goods. Egyptian writing eventually combined signs for sounds with signs that clarified meaning.', nile,
  { label: 'Earliest Egyptian hieroglyphs' })
point('narmer', 'egypt', -3080, 817, 84, 'Narmer and the two lands',
  'On a carved stone palette, Narmer wears the white crown associated with Upper Egypt on one face and the red crown of Lower Egypt on the other. This image of royal authority compresses a longer process of political unification.', 3,
  { label: 'Narmer and the unification of Egypt' })
band('old-kingdom', 'egypt', -2650, -2150, 876, 34, 'Egyptian Old Kingdom',
  'Each year the Nile flooded farmland. Officials counted produce, gathered taxes in kind and organized work crews. At Giza, a settlement with bakeries and workshops shows how many kinds of labor sustained royal building projects.', nile, { art: 'giza' })
point('giza', 'egypt', -2560, 804, 102, 'The pyramids of Giza',
  'The Great Pyramid was built for Khufu. A surviving work diary records a crew led by Merer ferrying fine limestone from Tura toward the pyramid complex. Later builders added the neighboring pyramids of Khafre and Menkaure.', '86',
  { label: 'The Great Pyramid of Giza', art: 'giza', size: 102, above: true, dy: 9 })
point('pyramid-texts', 'egypt', -2350, 811, 83, 'The Pyramid Texts',
  'In the pyramid of Unas, rows of carved spells cover the burial chamber walls. They describe journeys through the sky and the king’s transformation after death. Later generations adapted some of these spells for coffins.', nile,
  { label: 'Spells carved in the tomb of Unas' })
band('sumer', 'west', -3300, -2350, 981, 23, 'Sumerian Civilization',
  'In southern Mesopotamia, farmers diverted river water through canals. Cities such as Uruk, Ur and Lagash each had their own patrons and rulers. Their scribes left clay records of grain, wages, land disputes and trade.', sumer, { art: 'tablet' })
point('writing', 'west', -3200, 921, 80, 'Writing at Uruk',
  'Some of the earliest tablets from Uruk track grain, livestock and labor. Marks pressed into wet clay could outlast the storehouses they described. Over time scribes adapted signs to represent sounds as well as objects.', sumer,
  { label: 'Early writing at Uruk', art: 'tablet', size: 53, above: true, dy: 3 })
point('city-states', 'west', -2890, 929, 74, 'Sumerian city-states',
  'A city, its smaller villages and their fields formed a political unit. Water made neighboring cities interdependent. The rulers of Lagash and Umma left rival accounts of a long dispute over the land between them.', sumer,
  { label: 'City-states compete for farmland' })
point('ur-cart', 'west', -2550, 1041, 84, 'Wheeled carts at Ur',
  'The object known as the Standard of Ur shows soldiers and heavy vehicles on one side and a banquet on the other. Its solid wheels and teams of equids give us a picture of transport before lightweight, spoke-wheeled chariots.', sumer,
  { label: 'War carts on the Standard of Ur', art: 'cart', size: 79, above: true })
band('akkad', 'west', -2350, -2150, 981, 39, 'Akkadian Empire',
  'Sargon of Akkad conquered Sumerian cities and put trusted officials in charge. His successors projected royal power across much of Mesopotamia. Sumerian and Akkadian speakers shared a writing system even though their languages were unrelated.', sumer, { label: 'Akkadian\nEmpire', color:'gold', font:17 })
point('sargon', 'west', -2320, 1046, 81, 'Sargon of Akkad',
  'Sargon appointed his daughter Enheduanna high priestess at Ur, linking his family to an important Sumerian sanctuary. Hymns attributed to her survive in copies made by scribes centuries later.', sumer, { label: 'Sargon unites cities under Akkad' })
theme('exchange', 'steppe', -3170, 1091, 169, 'Early trade routes', 'Early trade routes', 'Metals, stone and shells',
  'Blue lapis lazuli from what is now Afghanistan appears in tombs at Ur. An object could pass through many hands on its journey. Archaeologists use the sources of raw materials to trace contacts even where few texts survive.', 3)
point('steppe-herders', 'steppe', -2860, 1093, 115, 'Herders on the steppe',
  'Wheeled wagons helped families move supplies between grasslands north of the Black and Caspian seas. Many buried their dead beneath earthen mounds called kurgans, prominent landmarks on the open steppe.', 2,
  { label: 'Wagons carry herders across the steppe' })
band('indus', 'india', -2600, -1900, 1200, 26, 'Indus Valley Civilization',
  'Cities from Harappa to Mohenjo-daro shared brick proportions and systems of weights across a huge area. Streets, wells and covered drains suggest a great deal of coordination. Archaeologists still debate who made the decisions behind that shared infrastructure.', '138', { art: 'seal' })
point('harappa', 'india', -3100, 1257, 89, 'Early Harappan settlements',
  'Before the largest Indus cities appeared, communities in the region walled settlements, made painted ceramics and exchanged stone and shell. Some tools and craft techniques continued into the much larger cities that followed.', 3, { label: 'Early settlements grow at Harappa' })
point('mohenjo', 'india', -2550, 1141, 79, 'Mohenjo-daro',
  'Brick stairs descend into a large waterproof tank known as the Great Bath. Its purpose is uncertain. Smaller washing areas inside houses emptied into street drains, showing how public works connected to domestic life.', '138', { label: 'Planned streets at Mohenjo-daro' })
point('seals', 'india', -2370, 1257, 77, 'Indus stamp seals',
  'A carved seal could leave an impression on clay attached to goods. Many examples show an animal below a short line of signs. Without a long text or a bilingual inscription, the Indus script has resisted convincing decipherment.', 3,
  { label: 'Indus seals and an unread script', art: 'seal', size: 61, above: true })
point('liangzhu', 'china', -3080, 1373, 94, 'Liangzhu and its jade',
  'Farmers near the lower Yangtze grew rice beside a city protected by waterworks. Some graves held large quantities of carved jade. Unequal access to these objects gives clues about differences of rank.', '1592', { label: 'Jade carving at Liangzhu' })
point('longshan', 'china', -2540, 1376, 102, 'Longshan black pottery',
  'In parts of northern China, potters spun clay into exceptionally thin cups and polished them to a deep black. Some cups were too fragile for ordinary cooking. Their presence in select burials suggests a role in ceremony and status.', ['The Met · Ancient China', 'https://www.metmuseum.org/it/toah/ht/02/eac.html'],
  { label: 'Longshan potters make polished black vessels', art: 'pot', size: 60, above: true })
point('taiwan', 'pacific', -2850, 1433, 106, 'Early Austronesian communities',
  'Taiwan preserves extraordinary diversity among Austronesian languages. Linguists compare related words for crops, boats and tools to reconstruct parts of the history of the people who spoke their ancestral languages.', voyaging,
  { label: 'Austronesian languages diversify in Taiwan' })
point('voyagers', 'pacific', -2050, 1432, 101, 'Voyagers leave Taiwan',
  'Seafarers moving toward the Philippines carried crops, pottery traditions and languages. As their descendants moved farther, they met established island communities and learned new ways of navigating, fishing and farming.', voyaging,
  { label: 'Voyagers cross to the Philippines', art: 'canoe', size: 75, above: true })

// Bronze Age courts, the emergence of ironworking and early American centers
point('chavin-temple', 'andes', -1100, 222, 76, 'Chavín de Huántar',
  'High in the Peruvian Andes, builders made a labyrinth of passages, ducts and galleries inside a temple complex. Carved animals from distant environments appear side by side. Travelers carried this imagery far beyond the mountain valleys.', '330',
  { label: 'Pilgrims visit the temple at Chavín' })
band('chavin', 'andes', -1200, -400, 164, 23, 'Chavín culture',
  'Similar images of fangs, serpents and powerful cats appear on stone, cloth and pottery across the Andes. Shared religious practices could link communities without a single ruler. The highland complex of Chavín de Huántar was one important meeting place.', '330')
point('weaving', 'andes', -590, 222, 77, 'Paracas textiles',
  'Bundles buried on Peru’s dry south coast preserved layers of embroidered cloth. The makers used cotton and camelid fibers from very different environments. Long-distance trade made such combinations possible.', 8,{dy:15})
band('olmec', 'meso', -1500, -400, 277, 34, 'Olmec Civilization',
  'At San Lorenzo and later La Venta on Mexico’s Gulf Coast, people shaped earth into ceremonial centers. They brought heavy basalt from distant mountains and carved colossal heads, many with distinctive headgear. The portraits may depict rulers.', 8, { art: 'olmec' })
point('olmec-heads', 'meso', -1150, 334, 68, 'Colossal Olmec heads',
  'One portrait could weigh many tons. Moving basalt from the Tuxtla mountains through tropical lowlands required coordinated labor. The faces differ in their features, suggesting that sculptors represented particular individuals.', 8,
  { label: 'Colossal heads carved in basalt', art: 'olmec', size: 67, above: true })
point('zapotec', 'meso', -500, 340, 72, 'Monte Albán',
  'Zapotec builders leveled part of a mountaintop above the valleys of Oaxaca to create a capital. Plazas and carved stones tell of public ceremonies and warfare. The position gave an extraordinary view over the surrounding farmland.', '415',
  { label: 'Monte Albán rises in Oaxaca' })
band('poverty', 'north', -1700, -1100, 397, 24, 'Poverty Point',
  'In the lower Mississippi Valley, people who lived by hunting, gathering and fishing built great earthworks. Six curving ridges face a broad plaza. Stone brought from distant regions shows how far the community’s trade connections reached.', '1435')
point('mounds', 'north', -1550, 331, 89, 'Earthworks in Louisiana',
  'Without draft animals, builders at Poverty Point carried enormous quantities of earth in loads small enough to lift. Differences between the soils in successive loads help archaeologists reconstruct the work.', '1435', { label: 'Great earthen ridges built in Louisiana' })
band('adena', 'north', -800, 100, 397, 18, 'Adena tradition',
  'In the Ohio Valley, communities raised earthen mounds that sometimes enclosed earlier timber buildings and burials. Archaeologists use the name Adena for a range of practices shared across many settlements.', 8)
point('bantu', 'africa', -1550, 459, 91, 'Bantu languages spread',
  'Over many centuries, speakers of related languages moved from west-central Africa into different habitats. They exchanged knowledge about crops, animals and forest resources with people already living there. The timing varied widely from place to place.', 9,
  { label: 'Bantu-speaking communities spread south and east' })
band('nok', 'africa', -800, 200, 478, 22, 'Nok culture',
  'Farmers in central Nigeria made hollow terracotta figures with elaborate hairstyles and pierced eyes. Some communities also worked iron. Much of the original setting of the sculptures has been lost to mining and looting.', ['The Met · Nok terracottas', 'https://www.metmuseum.org/essays/nok-terracottas-500-b-c-200-a-d'], { art: 'nok' })
band('kush', 'africa', -1070, 350, 544, 25, 'Kingdom of Kush',
  'Nubian rulers based near Napata extended their power north along the Nile. Later Meroë became a royal center. Kushites built steep-sided pyramids and developed a script whose signs can be read more easily than its language can be understood.', 9)
point('piye', 'africa', -730, 609, 86, 'Piye enters Egypt',
  'A monument from Gebel Barkal recounts how the Kushite king Piye sailed north and received the submission of local rulers. For several generations the Twenty-fifth Dynasty governed lands stretching from Nubia to the Mediterranean.', 9, { label: 'Kushite kings rule Egypt' })
band('urnfield', 'europe', -1300, -800, 639, 18, 'Urnfield cultures',
  'Across much of central Europe people cremated the dead and buried their remains in ceramic containers. Bronze ornaments, weapons and tools connect these cemeteries to far-reaching networks of metal exchange.', 2)
point('amber', 'europe', -1620, 605, 88, 'Amber travels south',
  'Amber from the Baltic coast reached graves around the Mediterranean. Its chemical composition can reveal where the fossil resin came from, leaving a trail of contact between communities that kept no written record of the exchange.', 6, { label: 'Baltic amber reaches the Aegean' })
band('hallstatt', 'europe', -800, -450, 674, 20, 'Hallstatt culture',
  'Salt from the Alps was valuable for preserving food. At Hallstatt, salt also preserved tools, clothing and other traces of ancient miners. Rich graves nearby show how some families benefited from trade.', '806')
band('minoan', 'med', -2000, -1450, 755, 28, 'Minoan Crete',
  'At Knossos and other centers, suites of rooms surrounded open courts. Storerooms held large jars of goods and scribes kept records in Linear A. Ships carried pottery and other products between Crete, Egypt and the eastern Mediterranean.', 6, { art: 'crete' })
point('knossos', 'med', -1870, 695, 76, 'The palace of Knossos',
  'Painted walls, corridors and storerooms survive at a complex occupied and rebuilt across centuries. The colorful site seen today also contains modern reconstructions. Some details reflect the excavators’ ideas about Minoan life.', 6,
  { label: 'Palace culture at Knossos', art: 'crete', size: 67, above: true })
point('thera', 'med', -1600, 699, 77, 'Thera erupts',
  'Volcanic ash buried the Aegean settlement of Akrotiri, preserving painted houses and furnishings. The exact date of the eruption is debated. Its ash provides a common marker for comparing archaeological layers in different places.', 6, { label: 'A volcano buries Akrotiri' })
band('mycenae', 'med', -1600, -1200, 794, 21, 'Mycenaean Greece',
  'Fortified palaces on the Greek mainland managed workshops, livestock and crops. Their clay tablets use Linear B, the earliest known written form of Greek. Fires that destroyed palaces accidentally baked and preserved many of these records.', 6)
point('troy', 'med', -1230, 735, 81, 'The layers of Troy',
  'Excavation at Hisarlık in modern Türkiye revealed cities built one above another. Several suffered destruction. The archaeology illuminates the world remembered in the Iliad, but does not establish a single war fought as Homer described it.', '849', { label: 'A city at Troy is destroyed', dy:-16 })
theme('collapse', 'med', -1200, 752, 200, 'Late Bronze Age collapse', 'Bronze Age collapse', '',
  'Over several generations, palace centers in the Aegean and Anatolia were destroyed or abandoned. Trade contracted in some areas, while other towns endured. War, political conflict, drought and interruptions to supply all feature in proposed explanations.', 4, { dy: 14, font:13 })
theme('early-iron-greece', 'med', -1010, 741, 136, 'Early Iron Age Greece', 'Early Iron Age Greece', 'After the palaces',
  'After the Mycenaean palace system fell, Linear B disappeared. Much of what we know comes from graves, houses and pottery. Finds at Lefkandi show that some Greek communities maintained contacts across the sea.', 6)
point('homer', 'med', -750, 733, 83, 'The Homeric epics',
  'Generations of performers told stories of the Trojan War and the wanderings of Odysseus. The Iliad and Odyssey took recognizable form centuries after the world they describe, carrying traces of different eras.', 6, { label: 'The Iliad and Odyssey' })
band('phoenicia', 'med', -1150, -539, 823, 17, 'Phoenician cities',
  'Tyre, Sidon and other ports on the Levantine coast traded timber, dyes and manufactured goods. Overseas settlements carried varieties of a consonant-based alphabet. Greek writers adapted some of its signs to represent vowels.', 6)
point('alphabet', 'med', -845, 780, 69, 'An alphabet crosses the sea',
  'Phoenician traders used a compact group of signs for consonants. The order of the first signs, aleph and beth, survives in the Greek names alpha and beta and in the word alphabet.', 6,{label: 'Alphabet spreads by sea'})
band('middle-kingdom', 'egypt', -2030, -1640, 876, 29, 'Egyptian Middle Kingdom',
  'Mentuhotep II reunited much of Egypt after a period of regional rule. Later kings fortified the southern frontier and invested in the Faiyum region. Stories copied by generations of students offer a glimpse of ideal behavior at court.', nile, { label: 'Middle Kingdom' })
point('hyksos', 'egypt', -1590, 884, 100, 'Hyksos rulers in the delta',
  'Rulers with western Asian connections established a court at Avaris in the Nile delta. A dynasty based at Thebes eventually defeated them. Archaeology reveals a long history of settlement and exchange before the conflict.', 4, { label: 'Hyksos in Egypt' })
band('new-kingdom', 'egypt', -1550, -1070, 876, 36, 'Egyptian New Kingdom',
  'Pharaohs stationed armies in Nubia and the Levant. Diplomats exchanged gifts and clay letters with other courts. At Thebes, temple walls and rock-cut tombs recorded both royal ambitions and the work of skilled artisans.', 4, { label: 'Egyptian\nNew Kingdom', art:'mask',font:17 })
point('hatshepsut', 'egypt', -1470, 931, 67, 'Hatshepsut’s expedition',
  'Reliefs at Deir el-Bahri show ships bringing incense trees and other goods back from Punt. Hatshepsut used the expedition to present her reign as prosperous and favored by the gods.', 4, { label: 'Hatshepsut sends ships to Punt' })
point('tut', 'egypt', -1323, 931, 65, 'Tutankhamun',
  'The young pharaoh’s court restored worship of Amun after Akhenaten’s religious changes. The discovery of his richly furnished tomb in 1922 transformed a little-known reign into one of the best-known windows onto Egyptian court life.', 4, { label: 'King Tut', art:'mask', size:52, above:true, dy:10 })
point('ramesses', 'egypt', -1259, 837, 41, 'Egypt and the Hittites make peace',
  'After fighting over Syria, Ramesses II and Hattusili III agreed to a treaty promising peace and mutual aid. Versions survive in Egyptian inscriptions and in cuneiform tablets from the Hittite capital.', 4, { label:'Peace\ntreaty',font:12 })
point('ur', 'west', -2100, 926, 64, 'The ziggurat of Ur',
  'Under Ur-Nammu, workers raised a stepped platform of mud brick faced with fired brick for the moon god Nanna. The temple complex also received goods and supported workers. Surviving tablets document these transactions.', sumer, { label:'Ziggurat of Ur',art:'ur',size:66,above:true })
band('babylon', 'west', -1894, -1595, 981, 32, 'Old Babylonian Empire',
  'Babylon grew from a local kingdom into the center of a larger realm under Hammurabi. Letters reveal the king intervening in irrigation, debts and appointments. After his death the kingdom gradually lost territory.', 4, { label:'Old Babylon',color:'gold' })
point('hammurabi', 'west', -1750, 927, 74, 'The laws of Hammurabi',
  'A carved stone monument presents the king as a guardian of justice. Its cases cover subjects from wages to injury and inheritance. Penalties differ according to social status, giving historians a view of inequality in Babylonian society.', 4, { label:'Hammurabi’s laws',font:12.2 })
point('gilgamesh', 'west', -1780, 1050, 84, 'The Epic of Gilgamesh',
  'Scribes drew together earlier stories about a king of Uruk and his companion Enkidu. Grief sends Gilgamesh in search of immortality. Versions copied across the Near East show how a story could change as it traveled.', 4, { label:'Stories of Gilgamesh' })
band('hittites', 'west', -1650, -1180, 1035, 21, 'Hittite Empire',
  'Anatolia’s Hittite kings ruled from fortified Hattusha. Archives preserve treaties, rituals and letters in several languages. Agreements with smaller kingdoms helped them compete with Egypt for control of Syria.', '377', { color:'blue' })
band('assur', 'west', -1365, -1050, 981, 19, 'Middle Assyria',
  'The city of Ashur had once supported merchants who sent textiles and tin to Anatolia. Later its kings built a territorial state, installing officials to collect resources and supply campaigns across northern Mesopotamia.', 4, { label:'Middle Assyria' })
band('assyria', 'west', -911, -609, 981, 39, 'Neo-Assyrian Empire',
  'Assyrian kings maintained armies and a provincial administration across much of the Near East. They forcibly relocated conquered populations. Reliefs in royal palaces showed sieges and deportations as demonstrations of royal power.', 4, { color:'gold', label:'Neo-Assyrian\nEmpire',font:17 })
point('nineveh', 'west', -650, 1047, 76, 'The library at Nineveh',
  'Ashurbanipal ordered scribes to gather and copy texts from across Mesopotamia. Fragments of thousands of tablets survived the sack of Nineveh. They include medical recipes, omens, dictionaries and the Epic of Gilgamesh.', 4,{label:'A royal library at Nineveh',dy:-12})
point('chariot', 'steppe', -1940, 1117, 119, 'The spoke-wheeled chariot',
  'Burials near the southern Ural Mountains preserve wheel impressions and the remains of horses. Spoked wheels were lighter than the solid wheels of earlier carts. Different societies adapted this technology for racing, ceremony and combat.', 4, { label:'Light chariots on the steppe' })
point('indo-aryan', 'india', -1660, 1108, 106, 'Indo-Aryan languages',
  'Linguists trace relationships between early Sanskrit and other Indo-Iranian languages. Migrations into South Asia and interactions with established populations unfolded across generations. No single route or date captures that whole process.', 5, {label:'Indo-Aryan languages spread'})
band('vedic', 'india', -1500, -600, 1170, 20, 'Vedic period',
  'Groups in northern South Asia composed and recited hymns that became the Vedas. Early verses describe cattle, chariots and rituals. Later texts reflect settled agriculture, growing kingdoms and debate about the meaning of sacrifice.', 5)
point('rigveda', 'india', -1350, 1239, 99, 'The Rigveda',
  'Poets composed hymns to deities including Agni, associated with fire. Generations of specialists preserved words and accents through exacting oral recitation. The tradition kept a vast text alive long before surviving manuscripts were made.', 5,{ label:'Hymns of the Rigveda' })
point('ganges', 'india', -865, 1227, 83, 'Villages of the Ganges plain',
  'Farmers expanded cultivation across the fertile Ganges basin. A growing agricultural surplus supported towns and crafts. Rival kingdoms and communities with councils later contested control of these resources.', 5, {label:'Farming expands along the Ganges'})
band('erlitou', 'china', -1900, -1500, 1315, 18, 'Erlitou culture',
  'Large rammed-earth foundations, roads and bronze workshops distinguish Erlitou in the Yellow River region. Some scholars connect the site to the Xia dynasty of later histories. No contemporary written record confirms that identification.', 5)
band('shang', 'china', -1600, -1046, 1340, 32, 'Shang Dynasty',
  'Kings at Anyang consulted ancestors about harvests, war and childbirth. They commanded workshops that cast elaborate ritual bronzes in clay molds. Inscribed bones preserve the earliest substantial body of Chinese writing.', '1114', {art:'oracle'})
point('oracle', 'china', -1210, 1395, 65, 'Oracle bones',
  'Diviners heated prepared hollows in cattle bones or turtle shells. The king interpreted the cracks. Inscriptions sometimes preserve a question, a prediction and what actually happened, giving a rare look at the court’s concerns.', '1114', {label:'Writing on oracle bones',art:'oracle',size:47,above:true})
band('zhou', 'china', -1046, -256, 1340, 28, 'Zhou Dynasty',
  'Zhou rulers explained their conquest of the Shang through the Mandate of Heaven. A ruler could lose authority through bad government. Regional lords later gained independence even as Zhou kings retained ritual importance.', 5)
point('luoyang', 'china', -770, 1404, 86, 'The Zhou court moves east',
  'After an attack on the western capital, the Zhou court reestablished itself at Luoyang. Regional powers increasingly made their own alliances and fought wars in the name of a king with little power to command them.', 5, {label:'Zhou court moves east to Luoyang'})
point('lapita', 'pacific', -1350, 1447, 91, 'Lapita seafarers',
  'Dentate-stamped pottery links settlements across thousands of kilometers of ocean. Lapita voyagers carried crops and animals into Remote Oceania. The distribution of obsidian shows that some maintained contact with islands far behind them.', voyaging, {label:'Lapita sailors enter Remote Oceania'})
point('tonga', 'pacific', -850, 1452, 79, 'Settlement of Tonga',
  'Long sea crossings brought voyagers to Tonga and Samoa. Over many generations their descendants developed closely related Polynesian languages and maritime traditions. Farther east, some island groups remained uninhabited for many more centuries.', voyaging,{label:'Voyagers reach Tonga and Samoa'})

// Cities, states and religions of the classical period
band('nazca', 'andes', -100, 800, 150, 18, 'Nasca culture',
  'On Peru’s dry southern coast, farming communities depended on scarce water in river valleys. They produced brightly painted pottery and created enormous designs across the desert surface. A ceremonial center at Cahuachi drew people from many settlements.', '700', {circa:true})
band('moche', 'andes', 100, 800, 195, 22, 'Moche',
  'Communities along the north coast of Peru built adobe pyramids and dug irrigation canals. Moche artists modeled remarkably individual faces on pottery. Excavated tombs with rich metal ornaments reveal competing centers of wealth and ritual authority.', 8, {circa:true})
point('lines', 'andes', 20, 213, 80, 'Nasca lines',
  'People removed dark stones from the surface of the desert to reveal pale earth below. The resulting straight lines and animal figures have lasted for centuries in dry conditions. Some designs may have formed paths for ceremonial walks.', '700',{label:'Figures drawn in the desert',circa:true})
band('teotihuacan', 'meso', 1, 600, 277, 21, 'Teotihuacan',
  'A broad avenue linked pyramids with plazas in the Valley of Mexico. Many residents lived in apartment compounds around courtyards. Neighborhoods with distinctive pottery and burial customs suggest the city attracted migrants from far away.', '414',{art:'sun',circa:true})
point('sun', 'meso', 150, 337, 82, 'Pyramid of the Sun',
  'At Teotihuacan, builders raised a colossal platform beside the Avenue of the Dead. The familiar name came from much later visitors. We do not know what the city’s original inhabitants called the pyramid.', '414',{label:'Pyramid of the Sun',art:'sun',size:78,above:true,circa:true})
point('maya-writing', 'meso', -250, 280, 115, 'Early Maya writing',
  'A painted fragment from San Bartolo in Guatemala combines a number with a deer sign. It records a day in a 260-day ritual calendar. Several Indigenous communities continue to count days in related calendars.', 8,{label:'Maya scribes record calendar signs',circa:true})
band('maya', 'meso', 250, 900, 333, 31, 'Classic Maya cities',
  'Rival courts such as Tikal, Calakmul and Palenque formed shifting alliances. Scribes recorded dynastic events using a writing system that combined word signs and syllables. Maya communities endured long after many southern capitals declined.', 8, {circa:true})
band('hopewell', 'north', 1, 400, 435, 22, 'Hopewell earthworks',
  'Communities in the Ohio Valley laid out precise circles, squares and octagons in earth. Visitors brought copper from the Great Lakes, mica from the Appalachians and other distant materials. Shared gatherings connected dispersed settlements.', '1689', {circa:true, label:'Hopewell'})
point('obsidian', 'north', 300, 392, 55, 'An exchange in obsidian',
  'Volcanic glass from the Yellowstone region reached Ohio earthworks. The distinctive chemistry of each source makes it possible to match a finished tool to a particular volcanic deposit thousands of kilometers away.', '1689',{label:'Obsidian travels east',circa:true})
point('terracotta', 'africa', -390, 436, 56, 'Nok terracottas',
  'Hollow clay figures could crack if hot air expanded inside during firing. Openings through eyes and mouths offered an escape route. The pierced features also gave these figures a distinctive expression.', ['The Met · Nok terracottas','https://www.metmuseum.org/essays/nok-terracottas-500-b-c-200-a-d'],{label:'Nok clay figures',art:'nok',size:54,above:true,circa:true})
point('meroe', 'africa', -220, 600, 75, 'The royal cemeteries of Meroë',
  'Kushite queens and kings were buried below small, steep pyramids. Some tomb chapels show the deceased receiving offerings. Carvers combined traditions from Egypt with local ways of representing royalty.', '1336',{label:'Royal pyramids at Meroë',circa:true})
band('aksum', 'africa', 100, 900, 585, 29, 'Kingdom of Aksum',
  'Aksum linked the highlands of Ethiopia and Eritrea with the Red Sea. Merchants shipped ivory and other goods through the port of Adulis. Coins bearing royal portraits circulated widely and later carried Christian crosses.', '15',{circa:true})
point('ezana', 'africa', 340, 526, 73, 'Ezana adopts Christianity',
  'Inscriptions left by King Ezana document a change in the religious language of the court. Christian crosses on Aksumite coins carried the change into the hands of traders around the Red Sea.', 9,{label:'Christianity at Aksum',circa:true,dy:30})
band('la-tene', 'europe', -450, -50, 654, 22, 'La Tène culture',
  'Metalworkers made curving patterns on swords, brooches and vessels across parts of Europe. The style is often linked with Celtic-speaking peoples. Different communities used the same forms without belonging to a single state.', 6,{circa:true})
band('republic', 'med', -509, -27, 726, 24, 'Roman Republic',
  'Elected magistrates, assemblies and the Senate shared power unequally. Rome extended systems of alliance across Italy and fought Carthage for control of the western Mediterranean. Conquest enriched powerful families and sharpened struggles over land and armies.', 6,{color:'violet'})
point('athens', 'med', -508, 801, 95, 'Democracy in Athens',
  'Cleisthenes reorganized citizens into groups that cut across local loyalties. A council prepared business for an assembly where male citizens voted. Women, enslaved people and many permanent residents had no vote.', 6,{label:'Democratic reforms in Athens',art:'helmet',size:56,above:true,dy:42})
point('hannibal', 'med', -218, 689, 45, 'Hannibal crosses the Alps',
  'The Carthaginian commander brought an army, including elephants, into Italy by land. Even after a catastrophic Roman defeat at Cannae, many allies stayed with Rome. The war ended years later in North Africa.', 6,{label:'Hannibal in Italy',font:11.5})
point('caesar', 'med', -44, 638, 105, 'The murder of Julius Caesar',
  'Conspirators killed Caesar at a Senate meeting, fearing the power he had accumulated as dictator. The ensuing wars ended with the victory of his adopted son Octavian, later known as Augustus.', 6,{label:'Julius Caesar assassinated',dy:24})
band('rome', 'med', -27, 395, 726, 54, 'Roman Empire',
  'Augustus kept familiar republican offices while concentrating command of the armies. Roads, ports and a common currency linked distant provinces. The empire rested on sharp inequalities, including widespread slavery. Its eastern half survived the loss of the west.', 7,{art:'augustus',color:'violet',label:'Roman\nEmpire',font:23})
point('augustus', 'med', -27, 787, 56, 'Augustus becomes emperor',
  'The Senate gave Octavian the title Augustus. Statues showed him as a youthful commander, even in old age. Images on coins and in public places let people recognize a ruler they would never meet.', 7,{art:'augustus',size:52,above:true,label:'Augustus',dy:31})
point('jesus', 'west', 30, 900, 113, 'Jesus of Nazareth',
  'A Jewish teacher in Roman-ruled Judea, Jesus was crucified under Pontius Pilate. Followers who believed in his resurrection formed communities across the Mediterranean. Their letters and accounts are central sources for the origins of Christianity.', 7,{label:'Life and death of Jesus',circa:true})
point('temple', 'west', 70, 902, 104, 'Destruction of the Second Temple',
  'Roman troops under Titus captured Jerusalem during a revolt and destroyed the Temple. Its loss transformed Jewish communal life. Over time, study, prayer and rabbinic teaching took on new importance.', 10,{label:'Rome destroys the Second Temple',dy:26})
point('constantine', 'med', 313, 820, 97, 'Religious toleration under Constantine',
  'Constantine and Licinius agreed that subjects could practice their religions freely and that confiscated Christian property should be restored. Imperial support gave Christian institutions new resources and a public presence.', 10,{label:'Constantine and Licinius allow Christian worship'})
point('fall-rome', 'europe', 476, 667, 121, 'The last western emperor',
  'Odoacer removed Romulus Augustulus in Italy. The date became a convenient marker for the fall of the Western Roman Empire, though Roman institutions persisted and an emperor continued to reign from Constantinople.', 10,{ label:'Western Roman rule ends in Italy',dy:-19})
band('persia', 'steppe', -550, -330, 1012, 48, 'Achaemenid Empire',
  'Cyrus and his successors joined territories from Anatolia to the Indus under Persian rule. Provincial governors worked with local elites. Roads and relay stations helped officials move messages, and several languages remained in use.', 4,{label:'Achaemenid\nEmpire',font:16})
point('cyrus', 'steppe', -539, 934, 77, 'Cyrus takes Babylon',
  'Cyrus presented himself to Babylon’s people as a ruler chosen by their god Marduk. A clay cylinder describes restoring sanctuaries. Such appeals to local traditions helped Persian rulers govern varied populations.', 4,{label:'Cyrus enters Babylon'})
point('alexander', 'med', -331, 919, 129, 'Alexander the Great',
  'At Gaugamela, Alexander of Macedon defeated Darius III. His army occupied the Persian royal centers and continued into South Asia. After his death, rival generals divided the territories into several kingdoms.', 6,{art:'alexander',size:95,above:true,label:'Alexander defeats Darius III',dy:-7})
theme('hellenism','med',-226,848,194,'The Hellenistic world','Hellenistic world','Greek-speaking kingdoms',
  'After Alexander’s conquests, Greek became a common language for trade and scholarship across much of the eastern Mediterranean. In cities such as Alexandria, scholars translated texts and debated ideas drawn from older traditions.',6,{circa:true,dy:11})
point('cleopatra','egypt',-30,885,108,'Cleopatra and the annexation of Egypt',
  'The last Ptolemaic queen allied herself with Mark Antony in Rome’s civil wars. Octavian defeated them and took control of Egypt. Its grain and tax revenues became important resources for Roman emperors.',6,{label:'Cleopatra dies in Alexandria',dy:-9})
band('parthia','steppe',-247,224,1002,26,'Parthian Empire',
  'The Arsacid kings of Parthia ruled much of Iran and Mesopotamia through regional dynasties and noble houses. Their territories lay between Roman markets and Central Asian trading towns. Mounted archers helped them resist Roman invasion.',10)
band('sasanian','steppe',224,651,1002,25,'Sasanian Empire',
  'The Sasanian court ruled from Ctesiphon on the Tigris. Kings sponsored Zoroastrian institutions and competed with Rome for frontier cities. Long wars strained both empires before the Arab conquests of the seventh century.',10)
theme('silk','steppe',-103,1090,121,'Silk Roads','Silk Roads','Overland trade',
  'Merchants usually traveled only part of the way across Eurasia. Goods changed hands at oasis towns, where travelers also encountered new languages, religions and technologies. Maritime routes complemented the caravan paths.',5,{circa:true})
point('buddha','india',-450,1128,133,'The Buddha',
  'Siddhartha Gautama taught in northern South Asia about suffering and how to end it. Communities of monks, nuns and lay followers preserved the teachings through recitation. Scholars disagree about the precise dates of his life.',5,{art:'buddha',size:68,above:true,label:'Teachings of the Buddha',circa:true})
band('maurya','india',-321,-185,1144,36,'Maurya Empire',
  'Chandragupta Maurya established a state centered at Pataliputra. His grandson Ashoka governed much of the subcontinent. Surviving inscriptions show the court communicating with different populations in several languages and scripts.',5,{label:'Maurya',font:15})
point('ashoka','india',-260,1224,97,'Ashoka’s edicts',
  'After the conquest of Kalinga, Ashoka expressed remorse for the suffering caused by war. He had messages about right conduct and tolerance cut into stone. Some frontier inscriptions used Greek and Aramaic.',5,{label:'Ashoka inscribes his edicts',circa:true})
point('sanchi','india',-50,1225,100,'The Great Stupa at Sanchi',
  'Generations of donors paid for additions to a Buddhist monument whose origins go back to Ashoka. Worshippers walked around the dome. The gateways are crowded with carved stories and scenes of everyday life.', '524',{art:'sanchi',size:95,above:true,label:'Sanchi’s carved gateways',circa:true,dy:18})
band('kushan','india',50,250,1144,33,'Kushan Empire',
  'Rulers with Central Asian origins controlled routes between Bactria and northern India. Their coins show deities from several traditions. Under Kanishka, patronage of Buddhism helped monastic institutions grow along trade routes.',12,{label:'Kushan\nEmpire',font:15,circa:true,color:'blue'})
band('gupta','india',320,550,1173,40,'Gupta Empire',
  'A dynasty based in northern India built power through marriage, war and tribute. Court patronage supported Sanskrit poetry and monumental art. Scholars working in this period developed influential methods in mathematics and astronomy.',12,{label:'Gupta\nEmpire',circa:true,font:18})
point('aryabhata','india',499,1093,107,'Aryabhata’s astronomy',
  'In the Aryabhatiya, the scholar Aryabhata described numerical rules in compact Sanskrit verses. He explained the apparent daily motion of the stars by comparing the rotating Earth to a moving boat.',12,{label:'Aryabhata writes on astronomy',dy:-25})
point('confucius','china',-500,1419,116,'Confucius',
  'Living amid rivalry between states, Confucius argued that rulers should cultivate virtue and lead through example. Short exchanges preserved by followers in the Analects show him discussing family duties, learning and the conduct of government.',5,{art:'confucius',size:72,above:true,label:'Confucius teaches in Lu',circa:true,dy:11})
point('qin','china',-221,1419,119,'Qin unification',
  'The ruler of Qin defeated the last rival kingdom and took the title First Emperor. His government standardized weights, measures and writing for official use. Heavy demands for labor helped fuel revolts soon after his death.',5,{label:'The First Emperor unifies China'})
band('han','china',-202,220,1315,49,'Han Dynasty',
  'Han rulers combined an imperial bureaucracy with the power of landed families. Envoys and armies traveled into Central Asia, widening contacts along the Silk Roads. A short-lived Xin dynasty interrupted Han rule from 9 to 23 CE.',5,{font:23})
point('paper','china',105,1399,92,'Papermaking at the Han court',
  'Cai Lun is traditionally credited with reporting improvements to papermaking to the court. Earlier paper fragments survive. Fibers from bark, hemp and rags could be pulped and formed into sheets lighter than bamboo strips.',5,{label:'Cai Lun reports on papermaking'})
point('three-kingdoms','china',220,1397,92,'Three Kingdoms',
  'Rival states known as Wei, Shu and Wu claimed the right to succeed the Han. Their struggles later became the subject of plays and a celebrated historical novel that still shapes popular images of these rulers.',12,{label:'China divides into three kingdoms'})
band('jin','china',266,420,1315,21,'Jin Dynasty',
  'The Jin briefly reunited China. Conflict in the north pushed the court and many families south, where Jiankang became a political and cultural center. Migration helped change the economic geography of the Yangtze region.',12,{label:'Jin'})
point('kofun','pacific',350,1434,96,'Kofun burial mounds',
  'Across Japan, some rulers were buried beneath enormous keyhole-shaped mounds. Clay figures called haniwa lined the surfaces. Goods in the tombs connect emerging centers of power to the Korean peninsula and China.', '1593',{label:'Keyhole tombs in Japan',circa:true,place:'Japan',jp:'古墳時代',links:['nara']})

// 500–1500
band('tiwanaku','andes',500,1000,233,24,'Tiwanaku',
  'Near Lake Titicaca, farmers used raised fields separated by channels to produce food at high altitude. A monumental center drew people to sunken courts and carved stone gateways. Tiwanaku goods reached valleys far below the plateau.', '567',{circa:true})
band('wari','andes',600,1000,173,18,'Wari',
  'From Peru’s central highlands, Wari rulers built planned compounds in distant valleys. Storehouses, roads and shared ceramic styles reveal connections between these provincial centers. Later Andean states also relied on roads and organized labor.',8,{circa:true})
band('chimu','andes',1000,1470,173,23,'Chimú kingdom',
  'The rulers of Chimor governed from Chan Chan, a city of high-walled adobe compounds. Canals carried river water into desert fields. Skilled metalworkers and other specialists served the court and later the Inca conquerors.', '366',{circa:true})
point('chan-chan','andes',1250,220,64,'Chan Chan',
  'Walls in the Chimú capital bear rows of fish, seabirds and net-like patterns. The imagery reflects the importance of Peru’s coastal waters to people living in one of the world’s driest regions.', '366',{label:'Adobe palaces at Chan Chan',circa:true})
band('inca','andes',1438,1533,141,36,'Inca Empire',
  'The rulers of Tawantinsuyu governed from Cusco through local leaders, a system of labor obligations and vast storehouses. Knotted cords called khipus helped officials record quantities of people and goods. Their road network crossed mountains and deserts.', '1459',{label:'Inca',font:15})
point('machu','andes',1450,218,66,'Machu Picchu',
  'Stone terraces, drains and retaining walls kept a ridge-top settlement stable through heavy rains. The site may have served as a royal estate associated with Pachacuti. Its setting connected the court to a sacred mountain landscape.', '274',{circa:true,dy:-13})
point('chichen','meso',900,337,93,'Chichén Itzá',
  'El Castillo rises above a city that linked the Yucatán peninsula to distant trade routes. Maya inscriptions, a large ball court and architectural elements shared with central Mexico show the mix of traditions at the site.', '483',{label:'Chichén Itzá',art:'maya',size:86,above:true,circa:true,dy:37})
point('maya-change','meso',830,410,91,'Changes in the Maya lowlands',
  'Several southern Maya cities stopped erecting dated monuments. War, drought and political instability affected different places in different ways. Other cities grew, especially farther north, and Maya languages and communities continue today.',8,{label:'Southern Maya capitals decline',circa:true,dy:-25})
band('toltec','meso',950,1150,277,21,'Toltecs',
  'At Tula, stone columns in the form of warriors supported a temple roof. Centuries later, Nahua histories remembered Tollan as a center of artistry and authority. Its reputation helped later rulers claim legitimacy.',8,{circa:true,dy:0})
band('aztec','meso',1428,1521,277,46,'Aztec Empire',
  'Tenochtitlan, Texcoco and Tlacopan formed a Triple Alliance and collected tribute from subject towns. The island capital depended on causeways, canoe traffic and nearby raised fields. Resentment of tribute later helped Spanish invaders find Indigenous allies.',8,{art:'aztec',label:'Aztec',font:14})
point('tenochtitlan','meso',1325,316,96,'Tenochtitlan',
  'Mexica histories tell of the founding of a city on an island in Lake Texcoco. Canals and causeways connected it to market towns, while aqueducts carried fresh water. Modern Mexico City covers much of the old capital.',8,{label:'Tenochtitlan founded',art:'aztec',size:66,above:true,circa:true})
band('chaco','north',850,1250,397,19,'Chaco Canyon',
  'Ancestral Pueblo builders hauled timber across long distances to create multistory great houses. Roads and shared architectural forms connected communities in the arid Southwest. Many present-day Pueblo peoples maintain deep ties to Chaco.', '353')
band('cahokia','north',1050,1350,449,27,'Cahokia',
  'Near today’s St. Louis, a city of plazas, neighborhoods and earthen monuments grew beside fertile floodplains. Building Monks Mound required moving earth on a remarkable scale. Its inhabitants were part of the wider Mississippian world.', '198',{circa:true})
point('norse','north',1000,453,86,'Norse landfall in North America',
  'At L’Anse aux Meadows in Newfoundland, turf buildings and evidence of ironworking mark a Norse base. Wood cut with metal blades in 1021 provides a precise date for activity at the site, long after Indigenous peoples settled the region.', '4',{label:'Norse reach Newfoundland',circa:true,dy:-21,font:12})
band('ghana','africa',700,1200,510,20,'Ghana Empire',
  'In the western Sahel, rulers of Ghana taxed commerce between gold-producing regions and the Sahara. Merchants moved salt south by camel caravan. The empire lay mostly in parts of present-day Mauritania and Mali.',15,{circa:true})
band('mali','africa',1235,1600,510,29,'Mali Empire',
  'Mande oral traditions tell of Sundiata’s rise to power. Mali’s rulers controlled trade along the Niger and access to goldfields. Cities such as Timbuktu and Djenné became important places to buy books and study law.',15,{circa:true,color:'green'})
point('musa','africa',1324,561,63,'Mansa Musa’s pilgrimage',
  'Mali’s ruler traveled to Mecca through Cairo with a large entourage. Accounts of the gold he distributed circulated around the Mediterranean. A map made in Mallorca in 1375 shows him seated with a golden orb.',15,{label:'Mansa Musa visits Cairo',art:'musa',size:60,above:true})
band('zimbabwe','africa',1100,1450,616,23,'Great Zimbabwe',
  'Shona-speaking communities built massive curving walls from granite blocks fitted without mortar. Cattle supported local wealth. Glass beads and imported ceramics connect the settlement to Swahili ports and Indian Ocean commerce.', '364',{circa:true})
point('timbuktu','africa',1470,566,71,'Manuscripts of Timbuktu',
  'Scholars taught and copied texts on theology, law, astronomy and grammar. Families preserved many manuscripts in private libraries. Books crossed the Sahara alongside gold, cloth and salt.', '119',{label:'Scholars at Timbuktu',circa:true,dy:-3})
band('franks','europe',481,843,675,23,'Frankish kingdoms',
  'Clovis and his successors built kingdoms across much of former Roman Gaul. The dynasty later gave way to the Carolingians. Alliances between rulers and bishops helped connect communities separated by distance and custom.',13,{label:'Franks'})
point('charlemagne','europe',800,744,97,'Charlemagne crowned emperor',
  'Pope Leo III crowned the Frankish ruler in Rome. At monasteries and court schools, scholars copied manuscripts in a clear script called Carolingian minuscule. Many ancient texts survive through those copies.',13,{label:'Charlemagne crowned in Rome'})
band('vikings','europe',793,1066,639,19,'Viking Age',
  'Scandinavian sailors traveled rivers and seas as raiders, traders, settlers and mercenaries. Silver coins from Islamic lands reached Baltic settlements, while ships also crossed the North Atlantic to Iceland and Greenland.',13)
band('france','europe',843,1792,705,21,'Kingdom of France',
  'The division of the Frankish realm at Verdun gave Charles the Bald a western kingdom. Later rulers extended royal justice and taxation into lands once controlled by powerful lords. The monarchy first fell during the French Revolution.',13,{label:'France'})
band('england','europe',927,1707,665,24,'Kingdom of England',
  'A unified English kingdom took shape under Æthelstan. The Norman conquest changed who controlled land and power. Later conflicts over royal taxation helped assemblies of nobles, clergy and townspeople develop into Parliament.',13,{label:'England'})
band('holy-roman','europe',962,1806,779,28,'Holy Roman Empire',
  'Otto I’s coronation tied kingship north of the Alps to an imperial title rooted in Rome. Emperors shared authority with princes, bishops and cities. Over time a small group of electors gained a formal role in choosing the ruler.',13)
point('norman','europe',1066,742,42,'The Norman conquest',
  'William of Normandy defeated Harold at Hastings. He redistributed much of England’s land to his followers. The Domesday survey later recorded landholding, resources and obligations across much of the kingdom.',13,{label:'Battle of Hastings',font:11})
point('magna','europe',1215,740,40,'Magna Carta',
  'Rebel barons compelled King John to accept limits on some royal actions. The first agreement quickly broke down, but later reissues endured. Clauses about lawful judgment eventually shaped much broader claims about rights.',13,{font:12})
theme('plague','europe',1347,967,127,'The Black Death','Black Death','Plague spreads west',
  'Plague moved along commercial routes across Eurasia and into North Africa and Europe. Enormous losses of life disrupted families and labor markets. In some places surviving workers gained bargaining power, provoking efforts to restrict wages.',16)
band('byzantine','med',395,1453,835,28,'Byzantine Empire',
  'People in this eastern Roman state called themselves Romans. Its capital, Constantinople, commanded the waters between the Black Sea and the Mediterranean. Greek gradually became the main language of government. The empire changed enormously over a thousand years.',10,{color:'blue',art:'justinian'})
point('justinian','med',537,752,93,'Justinian and Hagia Sophia',
  'After a revolt destroyed an earlier church, Justinian ordered an enormous domed basilica in Constantinople. Its builders used curved triangular supports to carry a circular dome over a square space. Justinian also sponsored a compilation of Roman law.',10,{label:'Justinian builds Hagia Sophia',art:'justinian',size:58,above:true,dy:22})
point('hijra','west',622,926,108,'The Hijra',
  'Muhammad and his followers migrated from Mecca to Medina, where they formed a political and religious community. The migration became the starting point of the Islamic calendar. Its years follow the phases of the Moon.',11,{label:'Muhammad moves to Medina'})
band('umayyad','west',661,750,922,59,'Umayyad Caliphate',
  'The Umayyads governed from Damascus. Armies advanced into Central Asia, North Africa and Iberia. Arabic became increasingly important in government and a reformed coinage carried inscriptions across the empire.',11,{label:'Umayyad',font:10.8,color:'green'})
point('dome','west',691,1061,83,'Dome of the Rock',
  'The caliph Abd al-Malik commissioned an octagonal shrine in Jerusalem. Mosaics and long Arabic inscriptions form part of its interior. The building draws on architectural traditions familiar across the late antique Mediterranean.', '148',{art:'dome',size:73,above:true,dy:13})
band('abbasid','west',750,1258,942,35,'Abbasid Caliphate',
  'The Abbasids shifted the political center east toward Iraq and founded Baghdad. Merchants, physicians, translators and scholars worked in the city. Regional rulers gained autonomy long before a Mongol army ended Abbasid rule in Baghdad.',11,{color:'green'})
theme('baghdad','west',850,1054,145,'Scholarship in Baghdad','Islamic Golden Age','Translation in Baghdad',
  'Scholars working in Arabic compared and developed knowledge from Greek, Persian and Indian sources. Al-Khwarizmi described methods for solving equations. A word in the title of one of his books gave us the term algebra.',11,{circa:true})
band('fatimid','egypt',909,1171,879,25,'Fatimid Caliphate',
  'The Fatimids established a rival caliphate in North Africa. After taking Egypt in 969 they founded Cairo. Its location linked Mediterranean ports with the Red Sea and the Indian Ocean.',11,{color:'green',label:'Fatimids'})
point('crusade','med',1099,1011,83,'Jerusalem and the First Crusade',
  'Crusaders captured Jerusalem and killed many of its Muslim and Jewish inhabitants. The new Latin states relied on trade and diplomacy as well as warfare. Saladin took Jerusalem back in 1187.',13,{label:'Crusaders take Jerusalem',dy:-23})
band('mongols','steppe',1206,1368,1084,54,'Mongol Empire',
  'Temüjin united steppe groups and took the title Chinggis Khan. His successors commanded mounted armies across Eurasia. Conquest destroyed cities and displaced people, while relay stations enabled new kinds of long-distance travel. The empire split into rival khanates.',14,{label:'Mongol\nEmpire',font:17,color:'gold',art:'mongol'})
point('genghis','steppe',1206,1004,73,'Chinggis Khan',
  'A gathering of Mongol leaders recognized Temüjin as supreme ruler. He organized military units around loyalty to commanders, drawing soldiers from different groups. His armies expanded into northern China and Central Asia.',14,{label:'Chinggis Khan',art:'mongol',size:72,above:true,dy:-1})
point('timur','steppe',1398,1037,86,'Timur sacks Delhi',
  'Timur built a Central Asian empire centered on Samarkand. His armies sacked Delhi and forcibly moved skilled artisans to work on projects in his capital. A descendant, Babur, later founded the Mughal dynasty.',14,{label:'Timur enters Delhi',dy:10})
band('chola','india',850,1279,1211,21,'Chola dynasty',
  'The Cholas ruled from the fertile Kaveri delta. Temple inscriptions record land grants and donations from merchants. Naval expeditions reached Sri Lanka and Southeast Asia, where Tamil-speaking traders were active in port cities.',12,{circa:true})
band('delhi','india',1206,1526,1159,25,'Delhi Sultanate',
  'Successive dynasties based in Delhi drew on mounted armies, local alliances and taxes on agriculture. The court supported Persian literature and monumental architecture. Provincial rulers repeatedly challenged Delhi’s reach.',12)
point('angkor','india',1120,1140,90,'Angkor Wat',
  'In present-day Cambodia, Suryavarman II commissioned a temple to Vishnu within a vast landscape of channels and reservoirs. Carvings narrate scenes from Sanskrit epics. Later worshippers made the temple a major Buddhist sanctuary.', '668',{label:'Angkor Wat built in Cambodia',circa:true})
band('tang','china',618,907,1315,35,'Tang Dynasty',
  'Travelers from across Asia lived in Chang’an. Foreign music, textiles and religions were familiar at court. The An Lushan rebellion devastated much of northern China and left the dynasty more dependent on regional military leaders.',12,{art:'tang'})
point('wu','china',690,1376,72,'Wu Zetian',
  'After exercising power as empress and regent, Wu declared her own Zhou dynasty. She used Buddhist patronage and official examinations to strengthen her court. The Tang dynasty returned in 705.',12,{art:'tang',size:58,above:true,label:'Wu Zetian rules as emperor'})
band('song','china',960,1279,1315,29,'Song Dynasty',
  'Commercial growth linked Chinese cities and countryside. Printed books reached wider audiences, and merchants used paper money. After losing the north to the Jurchen Jin, the court moved south to Hangzhou.',12)
point('printing','china',1040,1259,67,'Movable type in China',
  'Bi Sheng arranged individual baked-clay characters on a plate and could reuse them in later texts. Woodblock printing remained practical for many publishers because they could store whole pages for reprinting.',12,{label:'Bi Sheng uses movable type',circa:true})
band('yuan','china',1271,1368,1347,35,'Yuan Dynasty',
  'Kublai Khan proclaimed the Yuan dynasty and completed the conquest of the Southern Song in 1279. At his capital, today’s Beijing, officials and artisans from many parts of Eurasia worked alongside Chinese administrators.',14,{label:'Yuan',font:14,color:'gold'})
band('ming','china',1368,1644,1315,33,'Ming Dynasty',
  'The Ming restored a Chinese-led dynasty after the Yuan. Early rulers sponsored ocean voyages and built the Forbidden City. Later, silver arriving from Japan and the Americas helped pay taxes and fueled expanding markets.',17)
point('zheng','china',1405,1254,77,'Zheng He’s voyages',
  'A Ming fleet left on the first of seven major expeditions. Across the Indian Ocean, expeditions exchanged gifts, asserted imperial power and gathered envoys to visit the Chinese court. Some ships reached East African ports.',17,{label:'Zheng He sails west'})
addJapan({ band, point })
point('rapa','pacific',1210,1453,69,'Moai of Rapa Nui',
  'Rapa Nui sculptors carved huge figures from volcanic rock. Communities moved many to ceremonial platforms around the island, where most faced inland toward settlements. The figures are closely associated with ancestral authority.', '715',{label:'Moai on Rapa Nui',art:'moai',size:39,above:true,dy:1,circa:true,font:12})
point('maori','pacific',1280,1455,78,'Settlement of Aotearoa',
  'Voyagers from eastern Polynesia settled the islands now known as New Zealand. Their descendants developed Māori communities in a cooler climate, adapting food practices and navigation to unfamiliar coasts and forests.', ['Te Ara · Māori arrival and settlement','https://teara.govt.nz/en/history/page-1'],{circa:true,label:'Māori in Aotearoa',font:12,dy:23})

// Intercontinental exchange, conquest and independence
point('columbus','north',1492,389,83,'Columbus in the Caribbean',
  'A Spanish-sponsored fleet reached Caribbean islands inhabited by Taíno communities. Subsequent voyages brought conquest, coerced labor and devastating epidemics. Food crops and animals moved between the Americas, Africa and Eurasia in the Columbian exchange.',105,{art:'ship',size:64,above:true,label:'Atlantic crossing of Columbus',dy:8,font:12.7})
band('peru','andes',1542,1824,161,22,'Viceroyalty of Peru',
  'Spain governed much of South America from Lima. Colonial authorities adapted the Andean labor levy to supply mines with workers. Indigenous communities defended claims to land and resources in courts as well as through rebellion.',105,{color:'violet',label:'Colonial Peru'})
point('potosi','andes',1545,215,74,'Silver at Potosí',
  'The mountain called Cerro Rico drew miners and merchants to a high plateau in modern Bolivia. Enforced labor helped supply silver to distant markets. Some silver crossed the Atlantic and some the Pacific, connecting Andean mines to demand in China.', '420',{label:'Silver mining at Potosí',dy:12})
point('bolivar','andes',1824,194,110,'Independence in the Andes',
  'The victory at Ayacucho ended the main Spanish royalist army’s hold on the central Andes. Soldiers from different parts of South America fought under Antonio José de Sucre. The new republics inherited deep divisions over land and political power.',108,{label:'Victory at Ayacucho',dy:25})
band('new-spain','meso',1535,1821,277,22,'New Spain',
  'Mexico City stood over the ruins of Tenochtitlan. The viceroyalty linked American mines, Atlantic ports and the Manila galleons. Indigenous towns retained local institutions even while paying tribute and facing severe population loss.',105,{color:'violet'})
point('haiti','meso',1804,218,80,'Haitian Revolution',
  'Enslaved people rose against the plantation regime in Saint-Domingue in 1791. Black revolutionaries defeated a French expedition and proclaimed Haiti independent in 1804. The new state challenged slavery throughout the Atlantic world.',108,{label:'Haiti declares independence',dy:-11,font:12.5})
point('mexico','meso',1821,279,82,'Mexico becomes independent',
  'A revolt begun in 1810 became a long and changing civil war. A coalition formed around the Plan of Iguala brought Spanish rule to an end. Mexico briefly became an empire before establishing a republic.',108,{label:'Mexican independence',dy:57,font:12.5})
point('cuba','meso',1959,196,98,'Cuban Revolution',
  'Rebels led by Fidel Castro overthrew Fulgencio Batista. As the new government nationalized property and aligned with the Soviet Union, relations with the United States deteriorated, bringing the Cold War into the Caribbean.',114,{label:'Cuban Revolution',dy:9})
band('usa','north',1776,2000,397,40,'United States',
  'Thirteen colonies declared independence from Britain. A federal constitution divided powers among national institutions and the states. Expansion across the continent displaced Native nations, while the struggle over slavery led to civil war and emancipation.',107,{color:'violet',font:17})
point('jamestown','north',1607,345,92,'Jamestown',
  'English settlers established a colony on the James River in Powhatan territory. Tobacco turned land into a profitable commodity for planters. Their growing demand for labor helped entrench the system of racial slavery in Virginia.',105,{label:'English settlement at Jamestown',dy:14})
point('civil-war','north',1861,435,34,'The American Civil War',
  'Southern states seceded to protect slavery. As armies fought, enslaved people fled to Union lines and pressed for freedom. Union victory and the Thirteenth Amendment brought constitutional abolition in 1865, followed by battles over citizenship.',109,{label:'US Civil War',dy:-12,font:11.2,end:1865})
point('apollo','north',1969,348,50,'Apollo 11',
  'Neil Armstrong and Buzz Aldrin landed on the Moon while Michael Collins orbited above. The mission grew out of rivalry between the United States and the Soviet Union. Astronauts returned with rocks that helped reconstruct lunar history.', ['NASA · Apollo 11','https://www.nasa.gov/mission/apollo-11/'],{label:'Moon landing',art:'apollo',size:31,above:true,font:12,dy:-2})
theme('slave-trade','africa',1640,549,141,'The transatlantic slave trade','Atlantic slave trade','Forced migration',
  'Over several centuries, enslavers forced millions of Africans onto ships bound for the Americas. Captives resisted on ships, escaped from plantations and built new communities. Plantation profits reached merchants and financial institutions across the Atlantic.',103,{circa:true,dy:12,font:12})
band('kongo','africa',1390,1914,463,19,'Kingdom of Kongo',
  'Kongo rulers governed a network of provinces in west-central Africa. Court leaders adopted Christianity and exchanged letters with Portugal. King Afonso I protested the kidnapping and sale of his subjects by slave traders.',103,{label:'Kongo',circa:true})
point('partition','africa',1884,533,86,'The Berlin Conference',
  'European powers convened to set rules for colonial claims and trade in Africa. They excluded African representatives. Actual conquest took decades of warfare and negotiation, and Africans resisted in many different ways.',109,{label:'Berlin Conference',dy:-7})
point('independence','africa',1960,541,102,'African independence movements',
  'Seventeen African countries gained independence in 1960. Labor organizers, political parties, veterans and armed movements had taken different routes toward self-government. Many new states inherited economies organized around colonial exports.',115,{label:'Independence across Africa',dy:6})
point('print','europe',1450,743,44,'Printing with movable type in Europe',
  'Johannes Gutenberg and his collaborators combined metal type, ink and a press in Mainz. Copies of a text could circulate faster and in larger numbers. Printers in East Asia had already used movable type centuries earlier.',105,{label:'Printing in Mainz',circa:true,font:11.6})
point('luther','europe',1517,612,74,'The Reformation',
  'Martin Luther challenged the sale of indulgences. Print carried the dispute to readers far beyond university circles. Reformers differed over authority and worship, and European rulers fought over religious and political allegiance.',105,{label:'Luther and reform',dy:15})
band('britain','europe',1707,2000,646,33,'Great Britain and the UK',
  'The 1707 Acts of Union joined England and Scotland as Great Britain. Ireland joined in 1801. Most of Ireland later left the union. British power overseas grew through trade, naval warfare, plantation slavery and colonial rule.',106,{label:'Britain'})
point('industrial','europe',1760,579,84,'Industrial Revolution',
  'British manufacturers mechanized spinning and weaving. Coal and steam power loosened the tie between factories and rivers. Cheap textiles depended in part on cotton produced by enslaved labor in the Americas.',109,{label:'Industrial Revolution',circa:true,dy:-7})
point('french','europe',1789,730,63,'French Revolution',
  'A fiscal crisis led Louis XVI to summon the Estates-General. Delegates asserted the authority of a National Assembly. Popular uprisings and debate about citizenship transformed France and inspired struggles beyond Europe.',107,{label:'French Revolution',font:12,dy:28})
point('victoria','europe',1837,686,36,'Queen Victoria',
  'Victoria’s long reign coincided with railway expansion, industrial cities and a growing British Empire. Her title Empress of India came decades after the East India Company lost control to the Crown following the uprising of 1857.',109,{label:'Victoria',art:'victoria',size:34,above:true,font:10.5,dy:49})
point('ww1','europe',1914,787,130,'First World War',
  'After the assassination of Archduke Franz Ferdinand in Sarajevo, decisions by rival governments turned a regional crisis into war. Soldiers and workers from colonies fought on multiple continents. Four major empires collapsed by the end of the conflict in 1918.',111,{label:'World War I',dy:-5,end:1918,place:'Global'})
point('ww2','europe',1939,787,130,'Second World War',
  'Germany invaded Poland in 1939, widening a conflict that had already engulfed much of China. The Axis powers faced a global coalition. Nazi Germany and its collaborators murdered six million Jews in the Holocaust. The war ended in 1945.',113,{label:'World War II',dy:4,end:1945,place:'Global'})
point('web','europe',1989,777,145,'World Wide Web',
  'Tim Berners-Lee proposed a system of linked documents at CERN so researchers could share information. It used the existing internet. In 1993 CERN made the underlying software freely available, helping the Web spread around the world.', ['CERN · The birth of the Web','https://home.cern/science/computing/the-birth-of-the-web'],{dy:5})
band('ottoman','west',1299,1922,878,37,'Ottoman Empire',
  'An Anatolian frontier principality expanded into southeastern Europe, the Arab lands and North Africa. The empire incorporated communities with many languages and religions. Military and administrative reforms reshaped it long before its defeat in the First World War.',17,{color:'green',circa:true})
point('constantinople','med',1453,945,90,'The fall of Constantinople',
  'Mehmed II captured the Byzantine capital after a siege that used large cannon. He rebuilt and repopulated the city as an Ottoman capital. Constantinople remained a meeting point of Mediterranean and Black Sea trade.',17,{label:'Ottomans take Constantinople',dy:7})
point('suleiman','west',1520,950,86,'Suleiman the Magnificent',
  'Under Suleiman, Ottoman armies advanced into Hungary and competed with the Safavids in Iraq. His court also sponsored legal compilations, poetry and the imperial mosques designed by Sinan.',104,{label:'Suleiman takes power',dy:20})
band('safavid','west',1501,1736,1041,28,'Safavid Iran',
  'Shah Ismail made Twelver Shiism the state religion. Safavid rulers competed with the Ottomans and patronized artists, architects and silk merchants. Isfahan became a capital known for monumental public squares and tiled mosques.',104,{color:'green'})
band('russia','steppe',1721,1917,973,37,'Russian Empire',
  'Peter I adopted the title emperor after victory over Sweden. Imperial expansion brought many language communities under the tsars. Serfdom shaped rural life until emancipation in 1861, while industrial growth transformed cities.',109,{label:'Russian\nEmpire',font:16})
band('ussr','steppe',1922,1991,973,45,'Soviet Union',
  'The Bolshevik revolution and civil war preceded the formation of the USSR. Forced collectivization, industrialization and political terror transformed society under Stalin. After victory over Nazi Germany, the USSR emerged as a rival superpower to the United States.',112,{label:'USSR',font:12})
point('un','west',1945,905,74,'United Nations',
  'Representatives of fifty countries signed the UN Charter in San Francisco. The new organization set out to maintain peace and encourage cooperation. Its Security Council gave five powerful states a permanent seat and veto.', ['United Nations · The Charter','https://www.un.org/en/about-us/un-charter'],{label:'UN founded',dy:20,place:'Global'})
theme('cold-war','steppe',1962,1063,116,'Cold War','Cold War','Missile crisis',
  'In 1962 the United States discovered Soviet nuclear missile sites in Cuba. A negotiated withdrawal and promises from both superpowers ended the crisis. The larger rivalry shaped wars and political struggles across Asia, Africa and Latin America.',114,{font:13,dy:4})
band('mughal','india',1526,1857,1159,37,'Mughal Empire',
  'Babur founded a dynasty after victory at Panipat. Akbar brought diverse regional elites into imperial service. Land revenue supported a mobile court, monumental architecture and workshops whose artists combined Persian and South Asian traditions.',104,{color:'green'})
point('taj','india',1632,1096,68,'The Taj Mahal',
  'Shah Jahan commissioned this tomb at Agra for Mumtaz Mahal. Craftspeople inlaid the marble with colored stones. Gardens and water channels frame the mausoleum, which stands at the river’s edge.', '252',{label:'Taj Mahal begun'})
band('raj','india',1858,1947,1159,36,'British Raj',
  'After a major uprising, the British Crown took over from the East India Company. The Raj combined provinces under direct rule with princely states. Political organizations grew into mass movements for self-government.',109,{color:'violet',label:'Raj',font:14})
point('partition-india','india',1947,1200,134,'Partition and independence',
  'British India was partitioned as India and Pakistan became independent. Millions of people crossed new borders in Punjab and Bengal. Widespread violence and the loss of homes divided families for generations.',114,{label:'India and Pakistan',dy:20})
point('manila','pacific',1571,1245,87,'Manila galleons',
  'Spanish ships linked Manila and Acapulco. Merchants traded silver from American mines for silk, porcelain and other Asian goods. Sailors from the Philippines and elsewhere sustained this long Pacific crossing.',106,{label:'Galleons link Manila and Mexico'})
band('qing','china',1644,1912,1315,34,'Qing Dynasty',
  'Manchu rulers took Beijing and built a vast multiethnic empire. Population growth and commercial expansion changed daily life. Foreign wars and domestic rebellions strained imperial institutions before the revolution of 1911.',102)
point('opium','china',1839,1245,86,'First Opium War',
  'British merchants sold Indian opium in China to finance trade in tea and other goods. When Qing officials confiscated opium, Britain went to war. The Treaty of Nanjing opened treaty ports and ceded Hong Kong Island to Britain.',109,{label:'First Opium War',dy:-13,end:1842})
point('revolution','china',1949,1316,82,'People’s Republic of China',
  'After years of war with Japan and civil war, the Communist Party proclaimed the People’s Republic in Beijing. The Nationalist government retreated to Taiwan. The separation reshaped politics across the Taiwan Strait.',114,{label:'People’s Republic of China',font:12,dy:9})
point('hiroshima','pacific',1945,1440,99,'Hiroshima and Nagasaki',
  'The United States dropped atomic bombs on Hiroshima and Nagasaki in August 1945. Tens of thousands died almost immediately, and many others died from injuries and radiation. Survivors became leading voices for nuclear disarmament.',113,{dy:16,place:'Japan',jp:'広島と長崎'})
