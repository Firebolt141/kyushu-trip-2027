// All trip content lives here. Edit this file to change the plan; the page renders from it.
// Times and prices were checked in December 2026 against the sources listed at the bottom of the page (mostly 2026 timetables).
// Anything marked "approx." or "estimate" is not confirmed. Re-check timetables in February 2027, when spring schedules are final.
// Photos: each `img` is a key into window.PHOTOS (photos.js), which holds fixed Wikimedia Commons thumbnail links and credits.

const gmaps = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);

window.TRIP = {
  title: "Kyushu Outdoors in Sakura Season",
  dates: "March 25 to 28, 2027",
  eyebrow: "Fukuoka · Takachiho · Beppu · Yufuin",
  heroImage: "manai",
  glanceLead:
    "Three full days in a loop from Fukuoka, all by bus and train: row your own boat under the waterfall in Takachiho Gorge, watch the night kagura dance, walk Beppu's boiling Hells and lie in a hot sand bath, then stroll Yufuin's lake before the scenic train back.",

  glance: [
    { label: "When", value: "Thu Mar 25 to Sun Mar 28", note: "Monday is optional: see the ideas under the itinerary" },
    { label: "Route", value: "Fukuoka, Takachiho, Beppu, Yufuin", note: "A loop that ends back at Hakata on Sunday evening" },
    { label: "Getting around", value: "Buses and trains", note: "No car. Reserve the Gokase-go bus and two trains" },
    { label: "Book first", value: "Gorge boat: Mar 12 at 9:00", note: "Online booking opens exactly two weeks ahead" },
  ],

  // Overview map (approximate points). Grey = optional.
  mapStops: [
    { name: "Fukuoka (Hakata, Tenjin)", lat: 33.5897, lng: 130.4207, day: "Thu night, Fri start, Sun end" },
    { name: "Takachiho", lat: 32.7116, lng: 131.3077, day: "Fri: gorge boats, kagura, night" },
    { name: "Nobeoka", lat: 32.5869, lng: 131.6649, day: "Sat: bus to train" },
    { name: "Oita", lat: 33.2333, lng: 131.6063, day: "Sat: change trains" },
    { name: "Beppu (Kannawa)", lat: 33.3178, lng: 131.4785, day: "Sat: Hells, sand bath, night" },
    { name: "Yufuin", lat: 33.2654, lng: 131.3553, day: "Sun: lake walk, train home" },
    { name: "Dazaifu (optional Monday)", lat: 33.5196, lng: 130.5347, day: "Mon, if you stay" },
    { name: "Yanagawa (optional Monday)", lat: 33.1631, lng: 130.4057, day: "Mon, if you stay: canal punt" },
  ],
  route: ["Fukuoka", "Takachiho", "Nobeoka", "Oita", "Beppu", "Yufuin", "Fukuoka"],

  days: [
    {
      id: "day0",
      tag: "Arrival",
      date: "Thursday, March 25",
      title: "Friend lands in Fukuoka",
      summary: "A short evening: airport to hotel, then a late bowl of ramen or a food stall if you're hungry. Stay near Tenjin for Friday's 10:05 bus.",
      sleep: "Fukuoka, near Tenjin or Hakata Station",
      img: "nakasu",
      items: [
        { time: "20:00", kind: "travel", title: "Land at Fukuoka Airport (FUK)", text: "From the Domestic Terminal, the subway reaches Hakata in about 5 min and Tenjin in about 11 min (¥260 by IC card). From the International Terminal, take the Nishitetsu bus to Hakata Station (about 25 min, ¥310) or a taxi (about 15 min, around ¥1,500)." },
        { time: "21:00", kind: "stay", title: "Check in", text: "One night only. Near Tenjin is easiest, because Friday's bus leaves from Tenjin; near Hakata Station is fine too (5 min by subway)." },
        { time: "21:30", kind: "eat", title: "Optional late ramen", text: "Shin-Shin in Tenjin serves Hakata tonkotsu ramen until 3:00 AM (last order 2:00 AM). Or walk to the Nakasu riverside food stalls, open until about 2:00 AM.", place: "ramen" },
      ],
    },
    {
      id: "day1",
      tag: "Day 1",
      date: "Friday, March 26",
      title: "Bus into the mountains, row under the waterfall",
      summary: "Meet at Tenjin, ride the highway bus to Takachiho, row a boat between basalt cliffs to the foot of Manai Falls, and finish with the night kagura dance.",
      sleep: "Takachiho (inn with dinner, walking distance to the shrine)",
      img: "gorge",
      items: [
        { time: "06:20", kind: "travel", title: "Firebolt flies Tokyo Haneda to Fukuoka", text: "Early options: 06:20 to 08:20 (ANA, Skymark) or 06:20 to 08:25 (JAL). The subway from the Domestic Terminal to Tenjin takes about 11 min, so there's an hour to spare." },
        { time: "09:40", kind: "travel", title: "Meet at the Tenjin bus terminal", text: "Nishitetsu Tenjin Expressway Bus Terminal, on the 3rd floor of Solaria Stage above Nishitetsu Fukuoka (Tenjin) Station. Buy lunch and drinks for the bus here. Bring all your bags; you won't be back in Fukuoka until Sunday evening." },
        { time: "10:05", kind: "travel", title: "Gokase-go highway bus to Takachiho", text: "About 3.5 hours, reaching Takachiho Bus Center at 13:41 (2026 timetable). Seats must be reserved; about ¥4,700 to ¥6,580 depending on the date. There's a rest stop on the way." },
        { time: "13:45", kind: "stay", title: "Drop bags at the inn", text: "Most Takachiho inns will hold bags before check-in. Ask when you book." },
        { time: "14:15", kind: "see", title: "Down to the gorge, walk the rim path", text: "20 to 30 min on foot downhill from the bus center, or 5 to 10 min by taxi (the gorge shuttle doesn't run in March). The 1 km path along the rim looks down on Manai Falls and the boats.", place: "manai" },
        { time: "15:00", kind: "see", title: "Rowboat to Manai Falls", text: "Book a slot around 15:00, which leaves room if the bus runs late. 30 minutes, up to 3 people per boat, ¥5,100 per boat on Fridays. You row it yourselves; there are no kayaks or guided boats. Book online from 9:00 on Friday, March 12, exactly two weeks ahead; there's no phone booking. Last reception is 16:30. Boats stop for high water.", place: "gorge" },
        { time: "16:15", kind: "see", title: "Takachiho Shrine", text: "Cedar-shaded shrine with giant twin trees, about 15 min on foot from the bus center. See it in daylight now, then come back for the kagura.", place: "tshrine" },
        { time: "18:00", kind: "eat", title: "Dinner at the inn, or chicken nanban in town", text: "Few places open late, so an inn dinner is the easy choice. Tell the inn you're going to the kagura.", place: "nanban" },
        { time: "20:00", kind: "see", title: "Takachiho Night Kagura", text: "An hour of masked sacred dance telling the sun-goddess myth, every night at Takachiho Shrine's kagura hall. Reception from 19:00, ¥1,000 cash, about 120 seats, so arrive by 19:30.", place: "tshrine" },
      ],
    },
    {
      id: "day2",
      tag: "Day 2",
      date: "Saturday, March 27",
      title: "Down to the coast and up to the Hells of Beppu",
      summary: "A local bus down the valley to Nobeoka, a limited express up the coast, then Beppu's boiling coloured ponds and a hot sand bath at night.",
      sleep: "Beppu, Kannawa area (ryokan with hot-spring baths)",
      img: "umijigoku",
      items: [
        { time: "06:00", kind: "see", title: "Optional: sunrise at Kunimigaoka", text: "A hilltop lookout over the valleys, about 15 min by taxi. Sunrise is around 6:15. Sea-of-cloud mornings are more common in autumn, so treat it as a bonus. Book the taxi the night before." },
        { time: "09:30", kind: "travel", title: "Local bus, Takachiho to Nobeoka", text: "Miyazaki Kotsu's Nobeoka line from Takachiho Bus Center, via the bypass. About 80 to 90 min to Nobeoka Station, ¥1,940, no reservation. Pay in cash or by IC card. If you miss it, the 10:30 bus still makes a later train (see the next step)." },
        { time: "11:00", kind: "eat", title: "Chicken nanban in its hometown", text: "Nobeoka is where chicken nanban was invented. With about 45 minutes before the train, get a takeaway box or a station bento to eat on board.", place: "nanban" },
        { time: "11:44", kind: "travel", title: "Nichirin 8 limited express, Nobeoka to Oita", text: "Arrives Oita 13:41 (October 2026 timetable). Reserve seats; they go on sale at 10:00 one month ahead (February 27). Coast and mountain views on the right side. Backup: Nichirin 10 at 13:45, reaching Oita at 15:41." },
        { time: "13:45", kind: "travel", title: "Oita to Beppu, then up to Kannawa", text: "Any local JR train to Beppu, about 10 to 15 min. From Beppu Station's west exit, a Kamenoi bus or a taxi takes about 20 min to Kannawa. Drop bags at the ryokan." },
        { time: "14:45", kind: "see", title: "The Hells of Beppu", text: "Boiling ponds in cobalt blue, red and white, open until 17:00. The five Kannawa hells are walkable; ¥2,400 covers all seven over two days, which leaves the last two for Sunday morning.", place: "hells" },
        { time: "17:00", kind: "eat", title: "Steam-cooked dinner (if not eating at the ryokan)", text: "Jigoku Mushi Kobo Kannawa: steam your own vegetables, seafood and eggs over hot-spring vents. Open until 18:00, so go straight from the Hells. If your ryokan includes dinner, check in by 6:00 PM instead.", place: "jigokumushi" },
        { time: "19:30", kind: "see", title: "Hot sand bath at Hyotan Onsen", text: "Five minutes from the Kannawa bus stop. Baths ¥1,160 plus ¥840 for the sand bath (yukata included). Sand bath last entry 22:30. Cash only.", place: "hyotan" },
      ],
    },
    {
      id: "day3",
      tag: "Day 3",
      date: "Sunday, March 28",
      title: "Yufuin's lake, then the scenic train back",
      summary: "A bus over the mountain pass to Yufuin, a street-food lunch and a walk round Lake Kinrin, then the forest-green Yufuin no Mori train to Hakata and an evening flight home.",
      sleep: "Home (Firebolt). Your friend: Fukuoka if staying on",
      img: "yufudake",
      items: [
        { time: "08:00", kind: "see", title: "Optional: the last two Hells", text: "Your Hells ticket covers two more, the red Blood Pond Hell and a geyser, about 10 min by bus or taxi from Kannawa. Open from 8:00. Skip it for a slow breakfast and a last bath.", place: "hells" },
        { time: "10:00", kind: "travel", title: "Bus to Yufuin", text: "Kamenoi Bus route 36 runs about hourly over the mountain pass from Beppu Station, about 50 to 60 min, around ¥1,100 to ¥1,200. Check whether it stops near Kannawa; otherwise go to Beppu Station first (about 20 min). Check the exact departure on the day." },
        { time: "11:15", kind: "stay", title: "Leave bags at Yufuin Station", text: "Coin lockers and a luggage counter are at the station." },
        { time: "11:30", kind: "see", title: "Walk Yufuin's main street to Lake Kinrin", text: "Yunotsubo Kaido runs from the station to the lake, about 20 min on foot, lined with snack stalls.", place: "yunotsubo" },
        { time: "12:00", kind: "eat", title: "Street-food lunch", text: "Croquettes, milk pudding, rice balls and toriten as you walk.", place: "yufueat" },
        { time: "13:00", kind: "see", title: "Lake Kinrin", text: "A spring-fed lake under Mount Yufu with a short shoreline path. Then a foot bath or a quick dip at a day-use bath before the train.", place: "kinrin" },
        { time: "15:56", kind: "travel", title: "Yufuin no Mori 4, Yufuin to Hakata", text: "Arrives Hakata 18:10 (October 2026 timetable; this train runs on set dates, and a regular Yufu 74 runs at the same times when it doesn't). All seats reserved: about ¥6,130, or ¥5,600 with JR Kyushu's online ticket. Sale opens at 10:00 one month ahead (February 28) and sells out fast. Earlier backup: Yufu 4 at 14:15, reaching Hakata at 16:31.", place: "yufutrain" },
        { time: "18:20", kind: "eat", title: "Dinner at Hakata Station", text: "Motsunabe at Oyama in the station building, open until 23:00, so there's no need to go far before the airport.", place: "hotpot" },
        { time: "20:00", kind: "travel", title: "Subway to the airport", text: "Hakata to the Domestic Terminal in about 5 min. Book a flight to Tokyo leaving at 20:45 or later; the last ones go at about 21:05 to 21:25." },
      ],
    },
  ],

  optionalDay: {
    title: "Can you stay on Monday, March 29?",
    intro: "To fit Takachiho and Beppu into three days, Dazaifu, the Yanagawa canal punt and the Aso grassland were cut. With one more night in Fukuoka, Monday brings the canal ride back:",
    options: [
      {
        name: "Dazaifu and a Yanagawa canal punt",
        text: "Nishitetsu's Dazaifu and Yanagawa ticket (¥2,930) covers the trains from Tenjin to Dazaifu, on to Yanagawa and back, plus an hour-long punt down willow-lined canals with a boatman. Steamed eel for lunch, and the doll festival's silk decorations are up until April 3. Back in Tenjin by late afternoon for an evening flight.",
        img: "yanagawa",
        maps: gmaps("Yanagawa river cruise Shogetsu"),
      },
      {
        name: "Nokonoshima island",
        text: "A ten-minute ferry from Meinohama to an island park with rapeseed fields and cherry trees in late March. A relaxed half day that leaves time for Fukuoka Castle and Ohori Park before you fly.",
        img: "nokonoshima",
        maps: gmaps("Nokonoshima Island Park"),
      },
    ],
  },

  events: [
    {
      name: "Cherry blossom season",
      when: "Late March to early April",
      text: "Fukuoka's normal first bloom is March 22 and full bloom March 31. In 2026 they opened March 24 and peaked April 3. Expect trees well into bloom on your dates. The 2027 forecasts come out in early 2027.",
      img: "sakura",
      maps: gmaps("Maizuru Park Fukuoka"),
    },
    {
      name: "Fukuoka Castle Sakura Festival",
      when: "2026 edition: about March 26 to April 6",
      text: "Food stalls and evening light-up from 6:00 to 10:00 PM. The 2027 dates usually appear in February or March. You're only in Fukuoka in the evenings, so it fits if you stay on Sunday night or Monday.",
      img: "castle",
      maps: gmaps("Maizuru Park Fukuoka Castle Ruins"),
    },
    {
      name: "Yanagawa Doll Festival (Sagemon Meguri)",
      when: "February 11 to April 3, 2027",
      text: "Hanging silk decorations fill shops and old houses across the canal town. You'll see them if you add the Monday canal day.",
      img: "hina",
      maps: gmaps("Yanagawa Fukuoka"),
    },
    {
      name: "Takachiho Night Kagura",
      when: "Every night, 20:00 to 21:00",
      text: "Four of the 33 traditional kagura dances, performed nightly at Takachiho Shrine. ¥1,000 cash at the door, reception from 19:00. Friday night.",
      img: "kagura",
      maps: gmaps("Takachiho Shrine"),
    },
    {
      name: "Just missed: Beppu Hot Spring Festival",
      when: "Early April (April 1 to 5 in 2026)",
      text: "Beppu's big hot-spring festival starts a few days after your trip.",
      img: "steamvent",
      maps: gmaps("Beppu Station"),
    },
  ],

  sights: [
    { id: "yanagawa", name: "Yanagawa canal punt (optional Monday)", area: "Yanagawa, Fukuoka", text: "An hour on a flat boat poled through willow-lined moats. About ¥1,500 to ¥1,800 alone, or included in the Nishitetsu ticket. From 9:00 until dusk.", img: "yanagawa", maps: gmaps("Yanagawa river cruise Shogetsu") },
    { id: "gorge", name: "Takachiho Gorge rowboats", area: "Takachiho, Miyazaki", text: "Row yourselves between 80 m basalt cliffs to the foot of Manai Falls. 8:30 to 17:00, 30 minutes, book online two weeks ahead.", img: "gorge", maps: gmaps("Takachiho Gorge boat rental") },
    { id: "manai", name: "Manai Falls and the gorge path", area: "Takachiho", text: "A 17 m waterfall dropping straight into the gorge, seen from the 1 km rim path.", img: "manai", maps: gmaps("Manai Falls Takachiho") },
    { id: "tshrine", name: "Takachiho Shrine", area: "Takachiho", text: "Cedar-shaded shrine with giant twin trees, home of the nightly kagura.", img: "tshrine", maps: gmaps("Takachiho Shrine") },
    { id: "iwato", name: "Amano Iwato Shrine", area: "Takachiho", text: "Where the sun goddess is said to have hidden in a cave. A riverside path leads to a grotto stacked with stones. About 15 min by taxi; a good swap if the gorge boats are closed.", img: "iwato", maps: gmaps("Amano Iwato Shrine") },
    { id: "dazaifu", name: "Dazaifu Tenmangu (optional Monday)", area: "Dazaifu", text: "Shrine to the god of learning, with a freshly restored main hall.", img: "dazaifu", maps: gmaps("Dazaifu Tenmangu") },
    { id: "castle", name: "Fukuoka Castle ruins and Ohori Park", area: "Fukuoka", text: "Stone walls, turrets and a lake loop with almost 1,000 cherry trees.", img: "ohori", maps: gmaps("Fukuoka Castle Ruins") },
    { id: "yufutrain", name: "Yufuin no Mori train", area: "Yufuin to Hakata", text: "Forest-green resort express with big windows and wood interiors.", img: "yufutrain", maps: gmaps("Yufuin Station") },
    { id: "yunotsubo", name: "Yufuin village", area: "Yufuin, Oita", text: "A hot-spring village under the twin peaks of Mount Yufu.", img: "yufuin", maps: gmaps("Yunotsubo Kaido Yufuin") },
    { id: "kinrin", name: "Lake Kinrin", area: "Yufuin", text: "Small spring-fed lake, famous for morning mist.", img: "kinrin", maps: gmaps("Lake Kinrin Yufuin") },
    { id: "hells", name: "The Hells of Beppu", area: "Kannawa, Beppu", text: "Boiling ponds in cobalt blue and blood red. ¥2,400 for all seven, 8:00 to 17:00.", img: "umijigoku", maps: gmaps("Umi Jigoku Beppu") },
    { id: "hyotan", name: "Hyotan Onsen", area: "Kannawa, Beppu", text: "Waterfall baths and a steaming sand bath, open 9:00 to 1:00 AM. Cash only.", img: "kannawa", maps: gmaps("Hyotan Onsen Beppu") },
  ],

  outdoors: [
    { name: "Nokonoshima island", area: "Fukuoka, half day", text: "Ten minutes by ferry (¥230) from Meinohama. Island Park (¥1,500, 9:00 to 17:00) has rapeseed fields and about 200 cherry trees in late March. Bus 300 to 304 from Tenjin to the ferry, about 30 min. Good for an optional Monday.", img: "nokonoshima", maps: gmaps("Nokonoshima Island Park") },
    { name: "Hike Mount Yufu", area: "Yufuin, full day", text: "The 1,583 m twin peak above Yufuin, about 2 hours up from the Yufudake trailhead stop on the Beppu to Yufuin bus. A real hike: on Sunday, take an early bus from Beppu, hike, then ride on down to Yufuin for the 15:56 train. Check weather and trail conditions.", img: "yufudake", maps: gmaps("Yufudake trailhead") },
    { name: "Aso and Kusasenri grassland", area: "Aso, Kumamoto (cut for time)", text: "A wide meadow in an old crater with horses and views of the smoking main peak. It needs most of a day from Beppu or Takachiho, and the crater itself was closed in December 2026, so it's the first thing to add on a longer trip.", img: "kusasenri", maps: gmaps("Kusasenri Aso") },
    { name: "Kunimigaoka at dawn", area: "Takachiho", text: "A hilltop lookout famous for seas of cloud over the valleys at sunrise (more common in autumn). About 15 min by taxi from town; an optional Saturday dawn.", img: "kunimi", maps: gmaps("Kunimigaoka Takachiho") },
    { name: "Kurokawa Onsen", area: "Between Aso and Yufuin", text: "A hot-spring village of riverside outdoor baths; buy a pass to try three. Highway buses stop here; check times before planning around it.", img: "kurokawa", maps: gmaps("Kurokawa Onsen") },
    { name: "Kokonoe Yume Otsurihashi", area: "Kokonoe, Oita", text: "Japan's highest pedestrian suspension bridge, 173 m above a forested gorge with waterfalls. Easiest by taxi from Bungo-Nakamura Station on the Yufuin line.", img: "yumebridge", maps: gmaps("Kokonoe Yume Otsurihashi") },
    { name: "Nabegataki Falls", area: "Oguni, Kumamoto", text: "A wide curtain waterfall you can walk behind. Hard without a car: plan on a taxi or a day tour.", img: "nabegataki", maps: gmaps("Nabegataki Falls") },
    { name: "Kuju highlands", area: "Oita", text: "Rolling volcanic highlands and passes near Kurokawa. Beautiful, but realistically a car or tour trip.", img: "kuju", maps: gmaps("Makinoto Pass Kuju") },
    { name: "Itoshima coast", area: "West of Fukuoka", text: "Sakurai Futamigaura, the wedded rocks with a white torii in the sea. JR Chikuhi line to Chikuzen-Maebaru, then a local bus or taxi.", img: "itoshima", maps: gmaps("Sakurai Futamigaura") },
  ],

  stays: [
    {
      night: "Takachiho: Friday, March 26",
      note: "Stay in town so you can walk to the shrine for the night kagura. Inns with dinner make the evening easy, since few restaurants open late. Ask the inn to hold bags from about 14:00.",
      options: [
        { level: "Budget", name: "Hotel Grateful Takachiho", text: "Simple business-style hotel in town. Check whether breakfast is included.", img: "kunimi", maps: gmaps("Hotel Grateful Takachiho") },
        { level: "Best value", name: "Hotel Takachiho", text: "Rated 8.4/10, near Takachiho Shrine and about 10 min on foot from the gorge.", img: "tshrine", maps: gmaps("Hotel Takachiho Miyazaki") },
        { level: "Splurge", name: "Ryokan Shinsen", text: "Rated 9.8/10, with a multi-course kaiseki dinner. Around US$680 a night for two.", link: "https://www.hotels.com/ho394598", img: "kaiseki", maps: gmaps("Ryokan Shinsen Takachiho") },
      ],
    },
    {
      night: "Beppu: Saturday, March 27",
      note: "Stay in Kannawa, the steam district: the Hells, the sand bath and the steam kitchen are all walkable. Saturday night in spring books up, so reserve early.",
      options: [
        { level: "Budget", name: "Beppu Kannawa Onsen Kannawaso", text: "Simple hot-spring inn in Kannawa. Check recent reviews and room type before booking.", link: "https://au.hotels.com/ho313875232/", img: "kannawa", maps: gmaps("Kannawaso Beppu") },
        { level: "Best value", name: "Kannawaen", text: "Ryokan 3 min on foot from the Hells, rated 9.4/10. Some rooms with private open-air baths. Half-board needs check-in by 6:00 PM.", link: "https://sp.booking.com/hotel/jp/kannawaen.html", img: "ryokan", maps: gmaps("Kannawaen Beppu") },
        { level: "Splurge", name: "Manrikiya or Yasuraginoyado Yufu", text: "Top-rated Kannawa ryokan. Yufu listed from about US$616 a night for two.", link: "https://www.booking.com/ryokans/city/jp/beppu.html", img: "kaiseki", maps: gmaps("Manrikiya Beppu Kannawa") },
      ],
    },
    {
      night: "Fukuoka: Thursday, March 25 (friend), and Sunday if staying on",
      note: "Near Tenjin suits Friday's 10:05 bus; near Hakata Station suits the airport and Sunday's train. They're 5 min apart by subway.",
      options: [
        { level: "Budget", name: "9h nine hours Hakata Station", text: "Capsule hotel by Hakata Station, fine for one night alone.", link: "https://www.agoda.com/nine-hours-hakata-station/hotel/fukuoka-jp.html", img: "capsule", maps: gmaps("nine hours Hakata station") },
        { level: "Best value", name: "Dormy Inn Premium Hakata Canal City Mae", text: "Natural hot-spring baths and sauna, 10 min walk from Hakata Station, close to Nakasu. Listed around ¥6,000 to ¥18,500.", link: "https://www.trip.com/hotels/fukuoka-hotel-detail-1779184/hotel-dormy-inn-premium-hakata-canalcitymae-fukuoka/", img: "onsen", maps: gmaps("Dormy Inn Premium Hakata Canal City Mae") },
        { level: "Splurge", name: "Hotel Okura Fukuoka", text: "Classic upscale hotel in Nakasu-Kawabata, steps from the river food stalls.", link: "https://okura.com/japan/fukuoka/hotel-okura-fukuoka", img: "nakasu", maps: gmaps("Hotel Okura Fukuoka") },
      ],
    },
  ],

  food: [
    { id: "ramen", name: "Hakata tonkotsu ramen", where: "Shin-Shin, Tenjin", text: "Thin noodles in creamy pork-bone broth. Open 11:00 to 3:00 AM (last order 2:00 AM).", img: "ramen", maps: gmaps("Hakata Ramen ShinShin Tenjin") },
    { id: "hotpot", name: "Hakata hot pots: mizutaki and motsunabe", where: "Hanamidori (Tenjin), Oyama (Hakata Station)", text: "Mizutaki is milky chicken broth finished with rice porridge. Motsunabe is beef offal, cabbage and chives in garlicky broth (pictured). Oyama in Hakata Station is open 11:00 to 23:00 daily, right for Sunday's dinner before the airport.", img: "motsunabe", maps: gmaps("Hakata Hanamidori Tenjin") },
    { id: "yatai", name: "Yatai street-food stalls", where: "Nakasu riverside", text: "Ramen, grilled skewers and beef tongue at open-air stalls, about 6 PM to 2 AM. Stalls may close in heavy rain.", img: "yatai", maps: gmaps("Nakasu yatai street Fukuoka") },
    { id: "umegae", name: "Umegae mochi", where: "Dazaifu (optional Monday)", text: "Grilled rice cake with sweet red-bean filling, stamped with a plum blossom. About ¥150.", img: "umegae", maps: gmaps("Kasanoya Dazaifu") },
    { id: "unagi", name: "Steamed eel (unagi seiro-mushi)", where: "Yanagawa (optional Monday)", text: "Grilled eel on sauce-steamed rice with shredded egg, served in a wooden box. The reason to arrive hungry.", img: "unagi", maps: gmaps("Yanagawa unagi seiromushi") },
    { id: "yufueat", name: "Yufuin snacks and toriten", where: "Yunotsubo Kaido, Yufuin", text: "Croquettes, milk pudding, rice balls, and toriten, Oita's light chicken tempura with vinegar-soy and mustard (pictured).", img: "toriten", maps: gmaps("Yunotsubo Kaido Yufuin") },
    { id: "jigokumushi", name: "Hell-steamed food", where: "Jigoku Mushi Kobo Kannawa, Beppu", text: "Steam your own meal over hot-spring vents. Staff help with timing. 10:00 to 18:00.", img: "steamvent", maps: gmaps("Jigoku Mushi Kobo Kannawa") },
    { id: "nanban", name: "Chicken nanban", where: "Takachiho and Nobeoka", text: "Fried chicken dipped in sweet vinegar and topped with tartar sauce. Invented in Nobeoka, where you change to the train on Saturday.", img: "nanban", maps: gmaps("chicken nanban Takachiho") },
  ],

  transport: [
    { leg: "Fukuoka Airport to Tenjin or Hakata", how: "Subway (Domestic) or bus (International)", time: "5 to 25 min", cost: "¥260 to ¥310" },
    { leg: "Tenjin to Takachiho (Fri)", how: "Gokase-go highway bus, 10:05 to 13:41 (reserve)", time: "about 3.5 h", cost: "¥4,700 to ¥6,580 depending on date" },
    { leg: "Takachiho town to the gorge", how: "Walk or taxi", time: "20 to 30 min walk, 5 to 10 min taxi", cost: "free, or about ¥1,000" },
    { leg: "Takachiho to Nobeoka (Sat)", how: "Miyazaki Kotsu local bus, 9:30 (no reservation)", time: "80 to 90 min", cost: "¥1,940" },
    { leg: "Nobeoka to Oita (Sat)", how: "Nichirin 8 limited express, 11:44 to 13:41 (reserve)", time: "about 2 h", cost: "roughly ¥4,000 to ¥5,000 (estimate)" },
    { leg: "Oita to Beppu, then Kannawa", how: "JR local train, then Kamenoi bus or taxi", time: "about 15 min, then 20 min", cost: "a few hundred yen, or about ¥2,000 by taxi" },
    { leg: "Beppu to Yufuin (Sun)", how: "Kamenoi Bus route 36", time: "50 to 60 min", cost: "about ¥1,100 to ¥1,200" },
    { leg: "Yufuin to Hakata (Sun)", how: "Yufuin no Mori 4, 15:56 to 18:10 (reserve)", time: "2 h 14 min", cost: "¥6,130 (¥5,600 online)" },
    { leg: "Hakata to Fukuoka Airport", how: "Subway", time: "5 min", cost: "¥260" },
  ],

  passes: [
    { title: "Point-to-point tickets beat rail passes here", text: "Only Saturday's Nichirin and Sunday's Yufuin no Mori are JR trains; the rest are buses. JR Kyushu's online tickets are cheaper than station prices." },
    { title: "Three seats to reserve", text: "The Gokase-go bus (Friday), the Nichirin 8 (Saturday) and the Yufuin no Mori 4 (Sunday). Saturday's local bus needs no booking." },
    { title: "Cash and IC cards", text: "Suica and PASMO work on Fukuoka's subway and on many buses. Carry cash for rural buses, taxis, food stalls, Hyotan Onsen and the kagura." },
  ],

  budget: {
    note: "Per person, sharing rooms, Thursday to Sunday (your friend has three nights; Firebolt has two). Excludes flights. The gorge boat is ¥5,100 per boat, so about ¥2,550 each for two. Late-March weekends cost more, so book early. Rough estimates.",
    rows: [
      { item: "Transport inside Kyushu", lean: "¥21,000", mid: "¥22,000", comfy: "¥25,000" },
      { item: "Stays (Fukuoka, Takachiho, Beppu)", lean: "¥15,000", mid: "¥32,000", comfy: "¥70,000" },
      { item: "Food", lean: "¥12,000", mid: "¥18,000", comfy: "¥28,000" },
      { item: "Activities (boat, Hells, sand bath, kagura)", lean: "¥8,000", mid: "¥8,000", comfy: "¥9,000" },
      { item: "Total (approx.)", lean: "¥56,000", mid: "¥80,000", comfy: "¥132,000" },
    ],
  },

  rain: [
    { where: "Takachiho", text: "Boats close when the river is high. If Friday's boats are shut, walk the gorge path and visit Amano Iwato Shrine instead, and keep the night kagura, which is indoors. If they reopen Saturday, row at 8:30, take the 10:30 bus to Nobeoka and the 13:45 Nichirin, and you'll still reach Kannawa by about 16:30 for a few Hells." },
    { where: "Getting to Beppu", text: "If the 9:30 bus runs late, the 13:45 Nichirin is the backup. Buses and trains run in rain; only heavy storms stop them." },
    { where: "Beppu and Yufuin", text: "Rain barely matters: hot springs, the sand bath and steam cooking are better in cool weather. Yufuin has museums and cafes along the main street." },
  ],

  packing: [
    "Layers and a light jacket: late March is mild in the day and cold at night, colder in Takachiho.",
    "Shoes with grip for the gorge path and the wet steps down to the boats.",
    "A light rain shell, and gloves are nice for rowing.",
    "Small towel for hot springs. Onsen are bathed in naked, men and women separate; wash before getting in. Some refuse visible tattoos.",
    "Cash: ¥30,000 each for buses, stalls, baths and the kagura.",
    "Pack light. You carry your bags from Friday morning to Sunday evening, on buses and trains. Coin lockers are at Yufuin and Beppu stations.",
    "Phone with mobile data for maps and bus apps.",
  ],

  checklist: [
    { text: "Firebolt: book Haneda to Fukuoka for March 26 (earliest leaves 06:20)", when: "Now" },
    { text: "Book flights home from Fukuoka on Sunday March 28, leaving 20:45 or later (or Monday if staying on)", when: "Now" },
    { text: "Friend: book the Fukuoka hotel for March 25", when: "Now" },
    { text: "Book the Takachiho inn for Friday March 26 (with dinner)", when: "Now" },
    { text: "Book the Kannawa ryokan for Saturday March 27", when: "Now" },
    { text: "Reserve the Gokase-go bus, Tenjin 10:05 on March 26", when: "When sales open" },
    { text: "Check the 2027 cherry blossom forecast", when: "Feb to mid-Mar" },
    { text: "Reserve Nichirin 8 seats, Nobeoka to Oita (sale opens 10:00, one month ahead)", when: "Feb 27, 10:00" },
    { text: "Reserve Yufuin no Mori 4 seats, Yufuin to Hakata (sale opens 10:00, one month ahead)", when: "Feb 28, 10:00" },
    { text: "Book the Takachiho Gorge rowboat online for about 15:00 on Friday (opens 9:00 sharp)", when: "Mar 12, 9:00" },
    { text: "Re-check all train and bus times after JR Kyushu's spring timetable change", when: "Mid-March" },
    { text: "Check the gorge boat status and the weather", when: "Mar 25" },
  ],

  sources: [
    { name: "Takachiho Gorge boat booking guide (One Day Away Travel)", url: "https://onedayawaytravel.com/takachiho-gorge-booking/" },
    { name: "Buses to Takachiho (One Day Away Travel)", url: "https://onedayawaytravel.com/takachiho-bus/" },
    { name: "Nobeoka to Takachiho bus timetable (Miyazaki Kotsu)", url: "https://www.miyakoh.co.jp/rosen/0_jikoku/7-01_20260401.pdf" },
    { name: "Getting to Takachiho (japan-guide)", url: "https://www.japan-guide.com/e/e8051.html" },
    { name: "Nichirin timetable, October 2026 (JR Group)", url: "https://jr-group.jp/nichirin-timetable/" },
    { name: "Yufu and Yufuin no Mori timetable, October 2026 (JR Group)", url: "https://jr-group.jp/yufu-timetable/" },
    { name: "Takachiho Night Kagura (Miyazaki tourism)", url: "https://www.kanko-miyazaki.jp/en/sightseeing/1172" },
    { name: "Dazaifu and Yanagawa Sightseeing Ticket (Fukuoka Now)", url: "https://www.fukuoka-now.com/en/?p=71762" },
    { name: "Nokonoshima travel guide (GLTJP)", url: "https://www.gltjp.com/en/article/item/21665/" },
    { name: "Fukuoka Castle Sakura Festival 2026 (gofukuoka.jp)", url: "https://www.gofukuoka.jp/events/detail/1854053d-da55-4680-8f4a-5b28d4066416" },
    { name: "Fukuoka first bloom 2026 (Japan Meteorological Agency)", url: "https://www.data.jma.go.jp/fukuoka/gyomu/osirase/20260324_sakurakaika_fukuoka.pdf" },
    { name: "Yanagawa Doll Festival 2027 (watabi)", url: "https://watabi.org/articles/yanagawa-hina-matsuri-2027" },
    { name: "Yufuin no Mori timetable and fares (Ekitan)", url: "https://ekitan.com/en/article/yufuinnomori-jikoku-ryoukin" },
    { name: "Haneda to Fukuoka flights (Ekitan)", url: "https://ekitan.com/timetable/airplane/domestic/section/all/sf-22/st-45" },
    { name: "Fukuoka Airport to Hakata (GLTJP)", url: "https://www.gltjp.com/en/article/item/21073/" },
    { name: "Dazaifu Tenmangu guide (watabi)", url: "https://watabi.org/en/articles/dazaifu-tenmangu-guide" },
    { name: "Beppu Hells tickets", url: "https://www.japan-travel-kit.com/guides/attractions/beppu-hells-tickets" },
    { name: "Hyotan Onsen guide", url: "https://japanactivity.com/hyotan-onsen-beppu-guide" },
    { name: "Nakasu yatai guide (GLTJP)", url: "https://www.gltjp.com/en/article/item/21461/" },
    { name: "Shin-Shin Tenjin (GLTJP)", url: "https://www.gltjp.com/en/directory/item/13252/" },
    { name: "Hakata Hanamidori Tenjin (Crossroad Fukuoka)", url: "https://crossroadfukuoka.jp/en/inbound-shop/15202" },
    { name: "Hakata Motsunabe Oyama (Gurunavi)", url: "https://gurunavi.com/en/f158510/rst" },
    { name: "24 hours in Yufuin (Where and Wander)", url: "https://whereandwander.com/24-hours-in-yufuin-guide-what-to-do-eat-see/" },
  ],
};
