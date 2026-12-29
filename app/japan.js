// The three bands follow the establishment of military governments. Formal
// appointments to the office of shogun are dated separately in the stories.
const columbia = ['Columbia University · Japanese history', 'https://afe.easia.columbia.edu/timelines/japan_timeline.htm']
const met = (name, page) => ['The Met · ' + name, 'https://www.metmuseum.org/essays/' + page]
const nippon = (name, page) => ['Nippon.com · ' + name, 'https://www.nippon.com/en/articles/-/' + page]
const whe = (name, page) => ['World History Encyclopedia · ' + name, 'https://www.worldhistory.org/' + page + '/']
const heian = met('Heian Japan', 'heian-period-794-1185')
const kamakura = whe('Kamakura period', 'Kamakura_Period')
const muromachi = whe('Muromachi period', 'Muromachi_Period')
const edo = ['Japan Guide · Edo period', 'https://www.japan-guide.com/e/e2128.html']
const edoArt = met('Art of the Edo period', 'art-of-the-edo-period-1615-1868')

export const japanGuide = {
  id: 'japan', type: 'guide', name: 'Japan', jp: '日本', start: 794, end: 1868, x: 1393,
  body: 'Japan’s imperial court appointed military leaders called shoguns (将軍). Each headed a government called a bakufu (幕府). The three shogunates took their names from places, ruling families or both.',
}

// A common axis keeps each change of government legible on the world chart.
export function addJapan({ band, point }) {
  function period(id, from, to, name, jp, body, ref, options) {
    band(id, 'pacific', from, to, 1393, 36, name, body, ref,
      { place: 'Japan', jp, color: 'red', font: 15, ...options })
  }
  function event(id, year, name, jp, body, ref, options) {
    point(id, 'pacific', year, 1455, 76, name, body, ref,
      { place: 'Japan', jp, font: 12.5, ...options })
  }

  period('nara', 710, 794, 'Nara period', '奈良時代',
    'In 710 the court established a capital at Heijō-kyō, present-day Nara. A grid of streets and a palace in the north reflected the influence of Tang China. In 752 an international gathering of monks and officials celebrated the dedication of the Great Buddha at Tōdai-ji.',
    whe('Nara period', 'Nara_Period'), { label: 'Nara', x: 1454, width: 24, font: 14, color: 'sand' })

  period('heian', 794, 1185, 'Heian Japan', '平安時代',
    'Emperor Kanmu moved the capital to Heian-kyō, today’s Kyoto, in 794. Courtiers competed for rank through marriage, poetry and ceremony. In the provinces, landholders increasingly relied on warriors to manage and defend their estates. Those ties helped the Taira and Minamoto families build rival armies.',
    heian, { label: 'Heian Japan', width: 26, color: 'sand', links: ['fujiwara', 'genji', 'genpei'] })

  event('fujiwara', 858, 'Fujiwara regents', '藤原氏と摂関政治',
    'When the child emperor Seiwa came to the throne, his maternal grandfather Fujiwara no Yoshifusa governed on his behalf. By marrying daughters into the imperial house, the Fujiwara could raise future rulers in their own households. Later regents also advised adult emperors.',
    heian, { label: 'Fujiwara regents', links: ['heian', 'genji'] })

  event('genji', 1008, 'The Tale of Genji', '源氏物語',
    'Murasaki Shikibu wrote about love, rank and rivalry at the Heian court. A poem sent after a meeting could change a relationship, and the handwriting, paper and choice of season all carried meaning. Her diary shows that the tale was circulating by 1008.',
    heian, { circa: true, aliases: '紫式部', links: ['heian', 'fujiwara'] })

  event('genpei', 1180, 'Genpei War', '源平合戦',
    'The Minamoto and Taira competed for power at court. Minamoto no Yoritomo organized his followers from Kamakura while his half-brother Yoshitsune led forces west. The Taira lost the naval battle of Dan-no-ura in 1185. Yoritomo kept his headquarters in the east, far from Kyoto.',
    kamakura, { end: 1185, dy: -36, aliases: 'Gempei 源平の戦い 壇ノ浦 源義経 平氏', links: ['heian', 'kamakura'] })

  period('kamakura', 1185, 1333, 'Kamakura shogunate', '鎌倉幕府',
    'Minamoto no Yoritomo won recognition for the appointment of military governors (shugo) and estate stewards (jitō) in 1185. His retainers could now police provinces and collect dues. The court in Kyoto continued to govern alongside this new center of power in Kamakura.',
    nippon('When did the Kamakura shogunate begin?', '13697'), {
      label: 'Kamakura\nshogunate', bakufu: true, aliases: '源頼朝 Minamoto',
      milestones: [
        [1192, 'The emperor appointed Yoritomo shogun. This later date marks his title, which is why both 1185 and 1192 appear in histories.'],
        [1232, 'The Hōjō regents issued a code for warrior courts. It addressed practical disputes over inheritance, property and duties.'],
        [1333, 'Ashikaga Takauji defected to Emperor Go-Daigo’s side. Nitta Yoshisada took Kamakura, ending Hōjō rule.'],
      ],
      links: ['genpei', 'hojo', 'mongol-japan', 'kenmu'],
    })

  event('hojo', 1203, 'The Hōjō regency', '北条氏と執権政治',
    'After Yoritomo died, his widow Hōjō Masako and her family gained power. Her father Tokimasa became the first shogunal regent, or shikken. Later shoguns included aristocrats and imperial princes, while Hōjō regents made many of the decisions in Kamakura.',
    nippon('The Kamakura shoguns', '18138'), {
      label: 'Hōjō', x: 1352, width: 37, aliases: '北条政子 北条時政 承久の乱 Jokyu',
      milestones: [[1221, 'Retired emperor Go-Toba challenged the warriors in the Jōkyū War. Kamakura’s victory let it appoint many more stewards in western Japan.']],
      links: ['kamakura', 'mongol-japan'],
    })

  event('mongol-japan', 1274, 'Mongol invasions of Japan', '元寇',
    'Kublai Khan sent two invasion forces across the sea from Korea. After the first attack in 1274, defenders built a stone wall along Hakata Bay. In 1281, sustained resistance and a powerful storm wrecked the second campaign. The shogunate gained little new land with which to reward its warriors.',
    whe('The two invasions', 'article/1415/the-mongol-invasions-of-japan-1274-and-1281'), {
      label: 'Mongol\nraids', x: 1352, width: 39, font: 11, dy: -14, aliases: '文永の役 弘安の役 1281',
      links: ['kamakura', 'yuan', 'mongols'],
    })

  event('kenmu', 1333, 'Kenmu Restoration', '建武の新政',
    'Emperor Go-Daigo tried to govern directly after the fall of Kamakura. Warriors who had helped him expected land and offices. Rival claims flooded the court, and the emperor lost a crucial ally when Ashikaga Takauji turned against him. By 1336 Go-Daigo had lost Kyoto.',
    columbia, { end: 1336, label: 'Kenmu\nRestoration', aliases: 'Kemmu 後醍醐天皇 建武政権', dy: 23, links: ['kamakura', 'muromachi', 'nanbokucho'] })


  period('muromachi', 1336, 1573, 'Muromachi shogunate', '室町幕府',
    'Ashikaga Takauji established a warrior government in Kyoto in 1336. His family gave this government its other name, the Ashikaga shogunate (足利幕府). Muromachi was the district where his grandson Yoshimitsu built his headquarters. The shoguns relied on powerful provincial governors, who could also turn into rivals.',
    muromachi, {
      label: 'Muromachi\nshogunate', bakufu: true, aliases: '足利幕府 足利尊氏 Ashikaga shogunate',
      milestones: [
        [1338, 'The Northern Court appointed Takauji shogun, two years after he took Kyoto.'],
        [1392, 'Yoshimitsu negotiated the reunion of the two imperial courts. He also sponsored Noh theater and renewed official trade with Ming China.'],
        [1573, 'Oda Nobunaga forced the fifteenth Ashikaga shogun, Yoshiaki, out of Kyoto. The family had held the title long after losing control of many provinces.'],
      ],
      links: ['kenmu', 'nanbokucho', 'onin', 'sengoku', 'momoyama'],
    })

  event('nanbokucho', 1336, 'Northern and Southern Courts', '南北朝時代',
    'Two emperors claimed the throne. Ashikaga Takauji backed the Northern Court in Kyoto, while Go-Daigo established the Southern Court at Yoshino. Warrior families chose sides and sometimes switched allegiance. The rivalry lasted until 1392, overlapping the first decades of Ashikaga rule.',
    columbia, { label: 'Two\ncourts', x: 1353, width: 36, font: 11.5, dy: 39, end: 1392, aliases: 'Nanboku-chō Nanbokucho 吉野', links: ['kenmu', 'muromachi'] })

  event('kinkaku', 1397, 'The Golden Pavilion', '金閣寺',
    'After stepping down as shogun, Ashikaga Yoshimitsu built a retreat at Kitayama in Kyoto. Its Golden Pavilion combined the styles of an aristocratic residence, a warrior hall and a Zen temple. The estate became a Buddhist temple after his death.',
    whe('Kinkakuji', 'Kinkakuji'), { label: 'Golden\nPavilion', dy: 19, aliases: 'Kinkakuji 足利義満', links: ['muromachi', 'ming'] })

  event('onin', 1467, 'Ōnin War', '応仁の乱',
    'Disputes over the next shogun and the leadership of powerful warrior houses drew rival armies into Kyoto. Much of the capital burned. When the fighting there ended in 1477, regional lords had greater freedom to pursue their own wars. The Ashikaga still held the office of shogun.',
    muromachi, { end: 1477, dy: 3, links: ['muromachi', 'sengoku'] })

  period('sengoku', 1467, 1568, 'Sengoku period', '戦国時代',
    'During the Warring States period, regional lords called daimyō built castles, organized armies and made laws for their own territories. The Ashikaga shogunate still existed. This chart uses Nobunaga’s entry into Kyoto in 1568 as a turning point. Some accounts extend the era to unification or to Sekigahara in 1600.',
    whe('Sengoku period', 'Sengoku_Period'), { label: 'Sengoku', x: 1352, width: 21, font: 12, color: 'gold',
      aliases: '戦国大名 Oda Nobunaga 織田信長', links: ['onin', 'muromachi', 'momoyama', 'sekigahara'] })

  event('momoyama', 1573, 'Azuchi–Momoyama period', '安土桃山時代',
    'Oda Nobunaga and Toyotomi Hideyoshi brought much of Japan under one authority. Neither became shogun. Hideyoshi ruled as imperial regent, or kanpaku. The period takes its name from castles associated with the two leaders, Azuchi and Fushimi-Momoyama.',
    nippon('Toyotomi Hideyoshi’s Japan', '12677'), {
      label: 'Azuchi–\nMomoyama', end: 1603, dy: -16, aliases: '織田信長 豊臣秀吉 関白',
      milestones: [
        [1582, 'Nobunaga died at Honnō-ji after a betrayal. Hideyoshi defeated the attacker and emerged as Nobunaga’s successor.'],
        [1590, 'The fall of Odawara brought the last major holdout under Hideyoshi. Land surveys helped his government assess rice yields and military obligations.'],
        ['1592 & 1597', 'Hideyoshi ordered two invasions of Korea. Korean forces and Ming China resisted. The wars devastated Korean communities and ended after his death in 1598.'],
      ],
      links: ['sengoku', 'muromachi', 'sekigahara'],
    })

  event('sekigahara', 1600, 'Battle of Sekigahara', '関ヶ原の戦い',
    'After Hideyoshi died, his heir was still a child. Two coalitions fought over who would direct the country. Tokugawa Ieyasu won at Sekigahara and redistributed domains, rewarding allies and moving rivals away from strategic routes. Three years later he became shogun.',
    nippon('The battle of Sekigahara', '12684'), {
      label: 'Sekigahara', x: 1393, width: 66, dy: -7, font: 11.5, links: ['momoyama', 'tokugawa'],
    })

  period('tokugawa', 1603, 1868, 'Tokugawa shogunate', '江戸幕府',
    'In 1603 the emperor appointed Tokugawa Ieyasu shogun. His government in Edo, now Tokyo, controlled foreign relations and important cities. Daimyō governed their own domains under rules set by the shogunate. The city gave the Edo period its name, and the ruling family gave us the name Tokugawa shogunate (徳川幕府).',
    edo, {
      label: 'Tokugawa\nshogunate', bakufu: true, art: 'samurai', aliases: '徳川幕府 徳川家康 Edo bakufu 江戸時代 Edo period',
      milestones: [
        [1615, 'The fall of Osaka Castle eliminated the Toyotomi house as a rival to Tokugawa rule.'],
        [1635, 'The shogunate formalized alternate attendance (sankin kōtai). Lords had to maintain residences in Edo and travel regularly between the city and their domains.'],
        ['1867–68', 'The last shogun, Tokugawa Yoshinobu, returned governing authority to the emperor in 1867. The new imperial government abolished the shogunate in 1868.'],
      ],
      links: ['sekigahara', 'samurai', 'dejima', 'edo-culture', 'bakumatsu', 'meiji'],
    })

  event('dejima', 1641, 'Trade at Dejima', '出島',
    'The shogunate moved Dutch merchants to a small artificial island in Nagasaki harbor. Chinese merchants also traded at Nagasaki. Other channels ran through Tsushima to Korea, Satsuma to the Ryukyu Kingdom, and Matsumae to Ainu communities. The government tightly regulated these contacts.',
    nippon('Foreign relations in early modern Japan', '13190'), {
      label: 'Dejima', x: 1352, width: 38, font: 11, aliases: '鎖国 sakoku', links: ['tokugawa', 'bakumatsu'],
    })

  event('samurai', 1650, 'Samurai in peacetime', '江戸時代の武士',
    'With an end to prolonged civil war, many samurai worked as administrators and scholars. Their stipends were measured in rice. The distance between warrior ideals and urban life became a theme of popular literature.',
    edo, { art: 'samurai', size: 57, label: 'Samurai', circa: true, dy: 12, links: ['tokugawa', 'edo-culture'] })

  event('edo-culture', 1700, 'Kabuki and the floating world', '歌舞伎と浮世絵',
    'Merchants and artisans in Edo, Osaka and Kyoto filled theaters and bought prints of favorite actors. A designer, block cutter, printer and publisher could produce many copies of a single image. Fans recognized an actor from a family crest or a familiar pose.',
    edoArt, { label: 'Kabuki', x: 1352, width: 38, font: 11, circa: true, aliases: 'ukiyo-e ukiyoe Genroku 元禄', links: ['samurai', 'tokugawa'] })

  event('bakumatsu', 1853, 'Bakumatsu', '幕末',
    'US warships under Matthew Perry entered Edo Bay in 1853. The following year a treaty opened two ports to American ships for provisions. Arguments over who could authorize treaties brought the imperial court back into national politics. By 1867 opponents of the shogunate were organizing around the emperor.',
    ['National Diet Library of Japan · Opening the country', 'https://www.ndl.go.jp/modern/e/cha1/description01.html'], {
      end: 1868, aliases: 'ペリー 黒船 大政奉還 徳川慶喜 Yoshinobu', links: ['tokugawa', 'meiji'],
    })

  event('meiji', 1868, 'Meiji Restoration', '明治維新',
    'In 1868 an alliance led by Satsuma and Chōshū proclaimed a new government in the emperor’s name. Forces loyal to the old shogunate fought on in the Boshin War. Edo was renamed Tokyo, and in 1871 the government replaced the domains with prefectures.',
    ['National Diet Library of Japan · Chronology', 'https://www.ndl.go.jp/modern/e/utility/chronology.html'], {
      x: 1392, width: 78, dy: 22, aliases: '戊辰戦争', links: ['bakumatsu', 'tokugawa'],
    })
}
