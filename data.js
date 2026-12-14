// All trip content lives here. Edit this file to change the plan; the page renders from it.
// Times and prices were checked in December 2026 against the sources listed at the bottom of the page.
// Anything marked "approx." is an estimate. Re-check timetables in February 2027, when spring schedules are final.

const gmaps = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);

window.TRIP = {
  title: "Kyushu in Sakura Season",
  dates: "March 25 to 28, 2027 (+ optional March 29)",
  heroImage: "Fukuoka Castle cherry blossoms Maizuru Park",

  glance: [
    { label: "When", value: "Thu Mar 25 to Sun Mar 28", note: "Mon Mar 29 is an optional extra day" },
    { label: "Route", value: "Fukuoka, Yufuin, Beppu, Aso, Kumamoto", note: "A loop that ends back in Fukuoka" },
    { label: "Getting around", value: "Trains, buses, subway", note: "No car needed on any day" },
    { label: "Season", value: "Cherry blossoms opening", note: "Fukuoka's normal full bloom is March 31" },
  ],

  // Overview map (city-level points, approximate)
  mapStops: [
    { name: "Fukuoka (Hakata)", lat: 33.5897, lng: 130.4207, day: "Days 1 and 3" },
    { name: "Dazaifu", lat: 33.5196, lng: 130.5347, day: "Day 1" },
    { name: "Yufuin", lat: 33.2654, lng: 131.3553, day: "Day 2" },
    { name: "Beppu (Kannawa)", lat: 33.3178, lng: 131.4785, day: "Days 2 and 3" },
    { name: "Aso (seen from the train)", lat: 32.9486, lng: 131.0869, day: "Day 3" },
    { name: "Kumamoto", lat: 32.8063, lng: 130.7058, day: "Day 3" },
    { name: "Nagasaki (optional)", lat: 32.7524, lng: 129.8696, day: "Day 4" },
  ],

  days: [
    {
      id: "day0",
      tag: "Arrival",
      date: "Thursday, March 25",
      title: "Friend lands in Fukuoka",
      summary: "A short evening: airport to hotel, then a late bowl of ramen if you're hungry.",
      sleep: "Fukuoka, near Hakata Station",
      items: [
        { time: "20:00", kind: "travel", title: "Land at Fukuoka Airport (FUK)", text: "From the Domestic Terminal, take the subway to Hakata (about 12 to 15 min, ¥260 by IC card, every 5 to 7 min). From the International Terminal, take the Nishitetsu bus to Hakata Station (about 25 min, ¥310) or a taxi (about 15 min, around ¥1,500)." },
        { time: "21:00", kind: "stay", title: "Check in near Hakata Station", text: "Same hotel for two nights, so you only unpack once." },
        { time: "21:30", kind: "eat", title: "Optional late ramen", text: "Shin-Shin in Tenjin serves Hakata tonkotsu ramen until 3:00 AM (last order 2:00 AM). Or walk to the Nakasu riverside food stalls, which run until about 2:00 AM.", place: "shinshin" },
      ],
    },
    {
      id: "day1",
      tag: "Day 1",
      date: "Friday, March 26",
      title: "Fukuoka and Dazaifu",
      summary: "A shrine town in the morning, castle cherry blossoms in the afternoon, and Fukuoka's famous street-food stalls at night.",
      sleep: "Fukuoka, near Hakata Station",
      items: [
        { time: "06:20", kind: "travel", title: "Fly Tokyo Haneda to Fukuoka", text: "Early options: 06:20 to 08:20 (ANA, Skymark) or 06:20 to 08:25 (JAL); 07:00 to 08:55 (ANA) or 07:05 to 09:00 (JAL). Subway from the Domestic Terminal to Hakata takes about 15 min. Leave your bag at the hotel." },
        { time: "09:45", kind: "travel", title: "Bus to Dazaifu", text: "The Dazaifu Liner leaves Hakata Bus Terminal every 15 to 30 min. About 40 min, ¥800, and it drops you at Dazaifu Station, a short walk from the shrine." },
        { time: "10:30", kind: "see", title: "Dazaifu Tenmangu shrine", text: "The main hall reopened to visitors in September 2026 after a three-year restoration, so you'll see it freshly restored. Walk the approach street and stop for a grilled plum-blossom rice cake.", place: "dazaifu" },
        { time: "11:30", kind: "eat", title: "Plum rice cakes on the approach street", text: "Umegae mochi, about ¥150 each. Kasanoya is one of the long-running shops. Locals eat it at the shop, not while walking.", place: "umegae" },
        { time: "12:00", kind: "see", title: "Kyushu National Museum", text: "Reached by a long escalator tunnel from the shrine grounds. Main exhibition ¥700. Closed Mondays, so Friday is the right day.", place: "museum" },
        { time: "13:00", kind: "eat", title: "Lunch on the approach street", text: "Plenty of casual places between the station and the shrine. Keep it light; dinner is the big meal today." },
        { time: "14:00", kind: "travel", title: "Train back to Tenjin", text: "Nishitetsu line from Dazaifu, change at Futsukaichi. About 25 to 40 min, ¥480." },
        { time: "15:00", kind: "see", title: "Ohori Park and the Fukuoka Castle ruins", text: "A lake park next to the castle ruins, where almost 1,000 cherry trees grow. If the Fukuoka Castle Sakura Festival is on, the grounds have food stalls during the day.", place: "ohori" },
        { time: "18:00", kind: "see", title: "Castle cherry blossoms lit up", text: "In 2026 the festival lit the moat for free and the castle walls for ¥600, from 6:00 to 10:00 PM. The 2027 dates aren't announced yet; see the festivals section.", place: "castle" },
        { time: "19:30", kind: "eat", title: "Dinner: Hakata chicken hot pot (mizutaki)", text: "Hakata Hanamidori in Tenjin, open 17:00 to midnight on weekdays (last order 22:30). It serves lunch only on weekends, so Friday is your night for it. Book ahead.", place: "mizutaki" },
        { time: "21:30", kind: "eat", title: "Nakasu food stalls (yatai)", text: "Open-air stalls on the river, about 6:00 PM to 2:00 AM. Budget ¥2,000 to ¥3,000 per stall, order at least one item each, bring cash. Try two stalls.", place: "yatai" },
      ],
    },
    {
      id: "day2",
      tag: "Day 2",
      date: "Saturday, March 27",
      title: "Yufuin and Beppu hot springs",
      summary: "A scenic forest-green train to a mountain hot-spring village, then a night in Beppu's steaming Kannawa district.",
      sleep: "Beppu, Kannawa area (ryokan with hot-spring baths)",
      items: [
        { time: "09:17", kind: "travel", title: "Yufuin no Mori train, Hakata to Yufuin", text: "Arrives 11:31. All seats are reserved: ¥6,130, or ¥5,600 with JR Kyushu's online ticket. Seats go on sale at 10:00 AM one month ahead (February 27) and sell out fast. Collect paper tickets at the station before boarding.", place: "yufuinnomori" },
        { time: "11:30", kind: "see", title: "Walk Yufuin's main street to the lake", text: "Yunotsubo Kaido runs from the station area to Lake Kinrin, about 20 min on foot, lined with snack stalls and craft shops. Saturday is busy, so start eating early.", place: "yunotsubo" },
        { time: "12:15", kind: "eat", title: "Lunch in Yufuin", text: "Yufu Mabushi for claypot rice with Bungo beef (a line forms before opening), or Tabimusubi for rice balls and Oita chicken tempura. Snack on ¥200 croquettes at Kinsho and milk pudding at Milch.", place: "yufueat" },
        { time: "13:30", kind: "see", title: "Lake Kinrin and the Floral Village", text: "A small spring-fed lake under Mount Yufu, and a storybook lane of tiny shops beside it.", place: "kinrin" },
        { time: "15:00", kind: "travel", title: "Bus to Beppu", text: "Kamenoi Bus route 36 runs about hourly over the mountains to Beppu Station, about 50 to 60 min, around ¥1,100 to ¥1,200. From Beppu Station, local buses run to Kannawa (about 20 min)." },
        { time: "16:30", kind: "stay", title: "Check in at Kannawa", text: "Steam rises from vents in the streets here. If your ryokan includes dinner, many ask you to check in by 6:00 PM." },
        { time: "17:00", kind: "eat", title: "Steam-cooked dinner (if not eating at the ryokan)", text: "Jigoku Mushi Kobo Kannawa: you steam your own vegetables, seafood and eggs over hot-spring vents. Open 10:00 to 18:00, so go early.", place: "jigokumushi" },
        { time: "19:30", kind: "see", title: "Hot-spring sand bath at Hyotan Onsen", text: "Michelin three-star rated hot spring, 5 min walk from Kannawa bus stop. Baths ¥1,160 plus ¥840 for the sand bath (yukata included). Sand bath last entry 22:30. Cash only.", place: "hyotan" },
      ],
    },
    {
      id: "day3",
      tag: "Day 3",
      date: "Sunday, March 28",
      title: "Beppu's Hells, Aso, and Kumamoto Castle",
      summary: "Boiling coloured ponds in the morning, a train across the Aso volcano caldera, and Kumamoto Castle in blossom.",
      sleep: "Fukuoka (or fly back to Tokyo tonight)",
      items: [
        { time: "08:00", kind: "see", title: "The Hells of Beppu", text: "Seven boiling hot-spring ponds, open 8:00 to 17:00 daily. The common ticket (¥2,400) covers all seven, valid today and tomorrow. Five are walkable in Kannawa; Blood Pond Hell and Spout Hell are a short bus ride away in Shibaseki. Allow about 2.5 hours.", place: "hells" },
        { time: "10:45", kind: "travel", title: "Bus to Beppu Station, local train to Oita", text: "Beppu to Oita is about 10 to 15 min on a local train. Buy lunch at Oita Station: the train has no food service." },
        { time: "12:09", kind: "travel", title: "Kyushu Odan Express, Oita to Kumamoto", text: "Departs Oita 12:09, passes Aso at 13:56, arrives Kumamoto 15:05. The line crosses the Aso caldera, one of the world's largest. Reserve seats a month ahead. Fare about ¥6,000 (approx.).", place: "aso" },
        { time: "15:05", kind: "travel", title: "Tram to the castle", text: "From Kumamoto Station, the city tram reaches the castle area in about 15 min." },
        { time: "15:30", kind: "see", title: "Kumamoto Castle", text: "Open 9:00 to 17:00. Last entry 16:00, main keep 16:30, so arrive by 15:45. ¥800 (¥850 with the Wakuwakuza history museum). Rebuilt after the 2016 earthquake, and one of Japan's top cherry-blossom castles.", place: "kumamotojo" },
        { time: "17:15", kind: "eat", title: "Dinner: Kumamoto horse sashimi", text: "Suganoya Ginza-dori, about 600 m from the castle. Dinner 17:00 to 22:00 (last entry 20:30); closes on irregular days, so book.", place: "basashi" },
        { time: "19:00", kind: "travel", title: "Bullet train back to Hakata", text: "Kumamoto to Hakata in about 33 min. ¥5,310 unreserved, ¥6,040 reserved. Trains run until late evening." },
        { time: "20:00", kind: "travel", title: "Option: fly home tonight", text: "If Firebolt heads back to Tokyo tonight: the last Fukuoka to Haneda flights leave around 21:05 to 21:25 (December 2026 timetable). Hakata to the Domestic Terminal is 5 min by subway. It works, but it's tight; staying one more night is calmer." },
      ],
    },
  ],

  optionalDay: {
    title: "Optional Monday, March 29",
    intro: "Add a fourth day only if you want more. Two good fits, both from Fukuoka:",
    options: [
      {
        name: "Nagasaki day trip",
        text: "Relay Kamome express to Takeo Onsen (about 1 hour), then the Kamome bullet train to Nagasaki. See the Peace Park and Atomic Bomb Museum, Glover Garden, Dejima and Chinatown (try champon noodles). Back for an evening flight to Tokyo or another night in Fukuoka.",
        img: "Nagasaki Glover Garden",
        maps: gmaps("Nagasaki Peace Park"),
      },
      {
        name: "Yanagawa canal boats and doll festival",
        text: "Punted boat rides through willow-lined canals. Yanagawa's doll festival, with thousands of hanging silk ornaments, runs until April 3, 2027. Easy by Nishitetsu train from Tenjin. Pairs well with a slow morning and an afternoon flight.",
        img: "Yanagawa river cruise boat",
        maps: gmaps("Yanagawa river cruise Fukuoka"),
      },
    ],
  },

  events: [
    {
      name: "Cherry blossom season",
      when: "Late March to early April",
      text: "Fukuoka's normal first bloom is March 22 and normal full bloom March 31. In 2026 they opened March 24 and peaked April 3; in 2025, March 25 and March 28. Expect trees well into bloom on March 26 to 28, possibly at peak in a warm year. The first official 2027 forecasts come out in early 2027.",
      img: "Somei Yoshino cherry blossoms Fukuoka",
    },
    {
      name: "Fukuoka Castle Sakura Festival",
      when: "2026 edition: about March 26 to April 6",
      text: "Food zone, open house at the historic buildings, and evening light-up from 6:00 to 10:00 PM (moat free; castle walls ¥600, or ¥1,500 for three venues). The 2027 dates usually appear in February or March. If it runs, Friday evening is your night.",
      img: "Fukuoka Castle Tamon Turret cherry blossoms",
      maps: gmaps("Maizuru Park Fukuoka Castle Ruins"),
    },
    {
      name: "Yanagawa Doll Festival (Sagemon Meguri)",
      when: "February 11 to April 3, 2027",
      text: "Hanging silk decorations fill shops and old houses across the canal town. The boat parade is on March 22 (rain date March 28), so it's outside your dates, but the displays are up all week. Best on the optional fourth day.",
      img: "Sagemon Yanagawa hina dolls",
      maps: gmaps("Yanagawa Fukuoka"),
    },
    {
      name: "Kumamoto Castle in blossom",
      when: "Late March to early April",
      text: "One of Japan's classic cherry-blossom castles, with several hundred trees on the grounds. Your Sunday visit lands in the usual season.",
      img: "Kumamoto Castle cherry blossoms",
      maps: gmaps("Kumamoto Castle"),
    },
    {
      name: "Just missed: Beppu Hot Spring Festival",
      when: "Early April (April 1 to 5 in 2026)",
      text: "Beppu's big hot-spring festival starts a few days after your trip. Worth knowing in case dates ever shift.",
      img: "Beppu onsen steam Kannawa",
    },
  ],

  stays: [
    {
      night: "Fukuoka: March 25, 26 (and 28 if staying)",
      note: "Stay near Hakata Station: the airport subway, bullet trains, the Yufuin train and the Dazaifu bus all leave from there.",
      options: [
        { level: "Budget", name: "9h nine hours Hakata Station", text: "Capsule hotel by Hakata Station. Separate pods, not a shared room, so best if you don't mind sleeping apart.", link: "https://www.agoda.com/nine-hours-hakata-station/hotel/fukuoka-jp.html", img: "Capsule hotel Japan", maps: gmaps("nine hours Hakata station") },
        { level: "Best value", name: "Dormy Inn Premium Hakata Canal City Mae", text: "Natural hot-spring baths and sauna, 10 min walk from Hakata Station, close to Canal City and Nakasu. Listed around ¥6,000 to ¥18,500.", link: "https://www.trip.com/hotels/fukuoka-hotel-detail-1779184/hotel-dormy-inn-premium-hakata-canalcitymae-fukuoka/", img: "Canal City Hakata", maps: gmaps("Dormy Inn Premium Hakata Canal City Mae") },
        { level: "Comfort", name: "JR Kyushu Hotel Blossom Hakata Central", text: "Modern hotel right at Hakata Station. Easiest for early trains.", link: "https://www.booking.com/hotel/jp/jr-kyushu-blossom-hakata-central.html", img: "Hakata Station Fukuoka", maps: gmaps("JR Kyushu Hotel Blossom Hakata Central") },
        { level: "Splurge", name: "Hotel Okura Fukuoka", text: "Classic upscale hotel in Nakasu-Kawabata, steps from the river food stalls.", link: "https://okura.com/japan/fukuoka/hotel-okura-fukuoka", img: "Nakasu Fukuoka night", maps: gmaps("Hotel Okura Fukuoka") },
      ],
    },
    {
      night: "Beppu: March 27",
      note: "Stay in Kannawa, the steam district: the Hells, the sand bath and the steam-cooking kitchen are all walkable. Saturday night in spring books up, so reserve early.",
      options: [
        { level: "Budget", name: "Beppu Kannawa Onsen Kannawaso", text: "Simple hot-spring inn in Kannawa. Check recent reviews and the room type before booking.", link: "https://au.hotels.com/ho313875232/", img: "Kannawa onsen Beppu street", maps: gmaps("Kannawaso Beppu") },
        { level: "Best value", name: "Kannawaen", text: "Ryokan 3 min on foot from the Hells, rated 9.4/10 by 432 guests. Hot-spring baths 3:00 to 11:00 PM, some rooms with private open-air baths. Breakfast about ¥2,750 extra; half-board needs check-in by 6:00 PM.", link: "https://sp.booking.com/hotel/jp/kannawaen.html", img: "Ryokan rotenburo outdoor bath", maps: gmaps("Kannawaen Beppu") },
        { level: "Splurge", name: "Manrikiya or Yasuraginoyado Yufu", text: "Top-rated Kannawa ryokan (9.4 and 8.8 on Booking.com). Yufu listed from about US$616 a night for two.", link: "https://www.booking.com/ryokans/city/jp/beppu.html", img: "Japanese ryokan kaiseki dinner", maps: gmaps("Manrikiya Beppu Kannawa") },
        { level: "Station side", name: "Hotel Shiragiku", text: "8 min walk from Beppu Station, indoor and outdoor hot-spring baths, some rooms with private open-air baths. Handy if you'd rather be near the trains.", link: "https://www.japanican.com/hotel/japan/beppu/hotel-shiragiku", img: "Beppu city view", maps: gmaps("Hotel Shiragiku Beppu") },
      ],
    },
  ],

  food: [
    { id: "shinshin", name: "Hakata tonkotsu ramen", where: "Shin-Shin, Tenjin", text: "Thin noodles in creamy pork-bone broth. Open 11:00 to 3:00 AM (last order 2:00 AM), closes on irregular days. 4 min from Tenjin Station exit 4.", img: "Hakata ramen tonkotsu", maps: gmaps("Hakata Ramen ShinShin Tenjin") },
    { id: "mizutaki", name: "Mizutaki (chicken hot pot)", where: "Hakata Hanamidori, Tenjin", text: "Milky chicken broth hot pot, finished with rice porridge. Weekdays 11:30 to 15:00 and 17:00 to midnight; weekends lunch only.", img: "Mizutaki", maps: gmaps("Hakata Hanamidori Tenjin") },
    { id: "motsunabe", name: "Motsunabe (offal hot pot)", where: "Hakata Motsunabe Oyama, Hakata Station", text: "Beef offal, cabbage and chives in garlicky soy or miso broth. Inside the station (JR Hakata City B1), 11:00 to 23:00 daily. About ¥4,000 at dinner plus ¥300 cover. A good Sunday-night option.", img: "Motsunabe", maps: gmaps("Hakata Motsunabe Oyama Hakata 1-bangai") },
    { id: "yatai", name: "Yatai street-food stalls", where: "Nakasu riverside", text: "Takechan fr Tsukasa for ramen and fried ramen (takes cards), Hakata Yatai Tsunatsuna for wagyu offal, Furaikenbo for thick beef tongue. About 6 PM to 2 AM; stalls may close in heavy rain.", img: "Yatai Nakasu Fukuoka", maps: gmaps("Nakasu yatai street Fukuoka") },
    { id: "umegae", name: "Umegae mochi", where: "Dazaifu approach street", text: "Grilled rice cake with sweet red-bean filling, stamped with a plum blossom. About ¥150.", img: "Umegae mochi Dazaifu", maps: gmaps("Kasanoya Dazaifu") },
    { id: "yufueat", name: "Yufuin street snacks and claypot rice", where: "Yunotsubo Kaido, Yufuin", text: "Yufu Mabushi (claypot rice with Bungo beef), Kinsho croquettes (¥200), Milch milk pudding and cheesecake, Tabimusubi rice balls with chicken tempura.", img: "Yufuin Yunotsubo street food", maps: gmaps("Yunotsubo Kaido Yufuin") },
    { id: "jigokumushi", name: "Hell-steamed food", where: "Jigoku Mushi Kobo Kannawa, Beppu", text: "Steam your own meal over hot-spring vents. Ingredients included, staff help with timing. 10:00 to 18:00.", img: "Jigoku mushi Beppu steam cooking", maps: gmaps("Jigoku Mushi Kobo Kannawa") },
    { id: "toriten", name: "Toriten (Oita chicken tempura)", where: "Across Oita, including Beppu and Yufuin", text: "Light, crisp chicken tempura dipped in vinegar-soy with mustard. Oita's comfort food; look for it on lunch menus.", img: "Toriten Oita chicken tempura", maps: gmaps("toriten Beppu") },
    { id: "basashi", name: "Basashi (horse sashimi)", where: "Suganoya Ginza-dori, Kumamoto", text: "Kumamoto's signature dish, served thinly sliced with ginger and sweet soy. Lunch 11:30 to 14:30, dinner 17:00 to 22:00 (last entry 20:30). About ¥3,000 at lunch.", img: "Basashi horse meat sashimi", maps: gmaps("Suganoya Ginza-dori Kumamoto") },
    { id: "champon", name: "Champon noodles", where: "Nagasaki (optional day)", text: "Thick noodles in a seafood and pork broth piled with vegetables. Born in Nagasaki's Chinatown.", img: "Champon Nagasaki noodles", maps: gmaps("Nagasaki Chinatown champon") },
  ],

  sights: [
    { id: "dazaifu", name: "Dazaifu Tenmangu", area: "Dazaifu", text: "Shrine to the god of learning, with a freshly restored main hall (reopened September 2026).", img: "Dazaifu Tenmangu", maps: gmaps("Dazaifu Tenmangu") },
    { id: "museum", name: "Kyushu National Museum", area: "Dazaifu", text: "Wave-shaped glass museum on Asia-Japan exchange. ¥700, closed Mondays.", img: "Kyushu National Museum", maps: gmaps("Kyushu National Museum") },
    { id: "ohori", name: "Ohori Park", area: "Fukuoka", text: "Lake park with a 2 km walking loop beside the castle ruins.", img: "Ohori Park Fukuoka", maps: gmaps("Ohori Park Fukuoka") },
    { id: "castle", name: "Fukuoka Castle Ruins", area: "Fukuoka", text: "Stone walls and turrets surrounded by almost 1,000 cherry trees.", img: "Fukuoka Castle ruins stone wall", maps: gmaps("Fukuoka Castle Ruins") },
    { id: "yufuinnomori", name: "Yufuin no Mori train", area: "Hakata to Yufuin", text: "Forest-green resort express with big windows, wood interiors and a buffet counter.", img: "Yufuin no Mori train", maps: gmaps("Yufuin Station") },
    { id: "yunotsubo", name: "Yunotsubo Kaido", area: "Yufuin", text: "The village's main walking street, from the station side to the lake.", img: "Yufuin street Mount Yufu", maps: gmaps("Yunotsubo Kaido Yufuin") },
    { id: "kinrin", name: "Lake Kinrin", area: "Yufuin", text: "Small spring-fed lake under Mount Yufu, famous for morning mist.", img: "Lake Kinrin Yufuin", maps: gmaps("Lake Kinrin Yufuin") },
    { id: "hells", name: "The Hells of Beppu", area: "Kannawa and Shibaseki, Beppu", text: "Seven boiling ponds: cobalt Sea Hell, red Blood Pond Hell, a geyser and more. ¥2,400 for all seven.", img: "Umi Jigoku Beppu", maps: gmaps("Umi Jigoku Beppu") },
    { id: "hyotan", name: "Hyotan Onsen", area: "Kannawa, Beppu", text: "Hot-spring complex with waterfall baths and a steaming sand bath. Open 9:00 to 1:00 AM.", img: "Beppu sand bath onsen", maps: gmaps("Hyotan Onsen Beppu") },
    { id: "aso", name: "Aso caldera", area: "Seen from the train", text: "A giant volcanic caldera with grassland and an active crater. Your train runs right through it.", img: "Mount Aso caldera", maps: gmaps("Aso Station Kumamoto") },
    { id: "kumamotojo", name: "Kumamoto Castle", area: "Kumamoto", text: "Black-and-white keep and sweeping stone walls, restored after the 2016 earthquake.", img: "Kumamoto Castle", maps: gmaps("Kumamoto Castle") },
    { id: "nagasaki", name: "Nagasaki Peace Park", area: "Nagasaki (optional)", text: "Memorial park near the hypocentre, beside the Atomic Bomb Museum.", img: "Nagasaki Peace Statue", maps: gmaps("Nagasaki Peace Park") },
  ],

  transport: [
    { leg: "Airport to Hakata", how: "Subway (Domestic) or bus (International)", time: "12 to 25 min", cost: "¥260 to ¥310" },
    { leg: "Hakata to Dazaifu", how: "Dazaifu Liner bus", time: "about 40 min", cost: "¥800" },
    { leg: "Dazaifu to Tenjin", how: "Nishitetsu train, change at Futsukaichi", time: "25 to 40 min", cost: "¥480" },
    { leg: "Hakata to Yufuin", how: "Yufuin no Mori 1 (09:17 to 11:31)", time: "2 h 14 min", cost: "¥6,130 (¥5,600 online)" },
    { leg: "Yufuin to Beppu", how: "Kamenoi Bus route 36", time: "50 to 60 min", cost: "about ¥1,100 to ¥1,200" },
    { leg: "Beppu to Oita", how: "JR local train", time: "10 to 15 min", cost: "a few hundred yen" },
    { leg: "Oita to Kumamoto", how: "Kyushu Odan Express 4 (12:09 to 15:05)", time: "2 h 56 min", cost: "about ¥6,000 (approx.)" },
    { leg: "Kumamoto to Hakata", how: "Kyushu Shinkansen", time: "about 33 min", cost: "¥5,310 unreserved, ¥6,040 reserved" },
  ],

  passes: [
    { title: "JR Kyushu Northern Kyushu Rail Pass (3 days, ¥15,000)", text: "Covers the Yufuin no Mori, the Oita to Kumamoto express and the Kumamoto to Hakata bullet train, worth about ¥18,000 on this route. Used March 27 to 29, it also covers a Nagasaki day trip, which makes it a clear win. It is only for foreign passport holders visiting Japan on temporary visitor status. Residents of Japan can't buy it." },
    { title: "If you live in Japan", text: "Buy point-to-point tickets on JR Kyushu's online booking site. Its web discount tickets are cheaper than station prices (for example ¥5,600 instead of ¥6,130 to Yufuin)." },
    { title: "IC cards", text: "Suica, PASMO and other IC cards work on Fukuoka's subway and JR Kyushu around Fukuoka. Carry cash for rural buses, food stalls and hot springs like Hyotan Onsen, which is cash only." },
  ],

  budget: {
    note: "Per person, sharing rooms, for the three main days. Excludes flights to and from Tokyo. Late-March weekends in sakura season cost more, so book early. Rough estimates.",
    rows: [
      { item: "Transport inside Kyushu", lean: "¥21,000", mid: "¥21,000", comfy: "¥23,000" },
      { item: "Stays (Fukuoka + Beppu)", lean: "¥15,000", mid: "¥30,000", comfy: "¥60,000" },
      { item: "Food", lean: "¥12,000", mid: "¥18,000", comfy: "¥28,000" },
      { item: "Sights and hot springs", lean: "¥6,000", mid: "¥7,500", comfy: "¥9,000" },
      { item: "Total (approx.)", lean: "¥54,000", mid: "¥76,500", comfy: "¥120,000" },
    ],
  },

  rain: [
    { where: "Fukuoka", text: "Kyushu National Museum (indoors, 1 hour+), Canal City Hakata shopping and ramen, a long mizutaki lunch. Food stalls may close in heavy rain; Shin-Shin and Oyama are indoors." },
    { where: "Yufuin", text: "Make it a slow cafe-and-snack crawl, or take the train straight to Beppu and spend longer in hot springs." },
    { where: "Beppu", text: "Rain barely matters: hot springs, the sand bath and steam cooking are all better in cool weather." },
    { where: "Kumamoto", text: "The castle keep is an indoor museum. The Wakuwakuza history museum next door is covered (combo ticket ¥850)." },
  ],

  packing: [
    "Layers and a light jacket: late March is mild in the day and cool at night, colder in Yufuin and at Aso.",
    "Comfortable walking shoes: the Beppu Hells and Yufuin's main street add up to many steps.",
    "Small towel for hot springs (or rent one). Onsen are bathed in naked, men and women separate; wash before getting in.",
    "Some places refuse visible tattoos; ryokan with private baths avoid the issue.",
    "Cash: ¥20,000 to ¥30,000 each for stalls, buses and hot springs.",
    "Pack light. You change beds twice, and stairs at stations are common. Coin lockers are at all major stations.",
    "Passport for the friend (needed for a rail pass).",
    "Phone with mobile data for maps and train apps.",
  ],

  checklist: [
    { text: "Firebolt: book Haneda to Fukuoka flight for March 26 (earliest leaves 06:20)", when: "Now" },
    { text: "Book the Fukuoka hotel (March 25 and 26, plus 28 if staying)", when: "Now" },
    { text: "Book the Kannawa ryokan for Saturday March 27 (weekend in spring)", when: "Now" },
    { text: "Friend: check rail pass eligibility, then buy the Northern Kyushu Pass online", when: "January" },
    { text: "Check the 2027 cherry blossom forecast and the Fukuoka Castle festival dates", when: "Feb to mid-Mar" },
    { text: "Reserve Yufuin no Mori 1 seats (sale opens 10:00 AM, one month ahead)", when: "Feb 27, 10:00" },
    { text: "Reserve Kyushu Odan Express 4 seats, Oita to Kumamoto", when: "Feb 28, 10:00" },
    { text: "Book dinner: Hanamidori mizutaki (Fri) and Suganoya horse sashimi (Sun)", when: "Early March" },
    { text: "Decide on the optional Monday and Firebolt's flight home", when: "Early March" },
    { text: "Re-check all train times against JR Kyushu's spring timetable", when: "Mid March" },
    { text: "Collect paper train tickets at Hakata Station on arrival", when: "March 26" },
  ],

  sources: [
    { name: "Fukuoka Castle Sakura Festival 2026 (gofukuoka.jp)", url: "https://www.gofukuoka.jp/events/detail/1854053d-da55-4680-8f4a-5b28d4066416" },
    { name: "Fukuoka first bloom 2026 (Japan Meteorological Agency)", url: "https://www.data.jma.go.jp/fukuoka/gyomu/osirase/20260324_sakurakaika_fukuoka.pdf" },
    { name: "Fukuoka full bloom 2026 (Japan Meteorological Agency)", url: "https://www.jma-net.go.jp/fukuoka/gyomu/osirase/20260403_sakuramankai_fukuoka.pdf" },
    { name: "Yanagawa Doll Festival 2027 (watabi)", url: "https://watabi.org/articles/yanagawa-hina-matsuri-2027" },
    { name: "Fukuoka events in March (Crossroad Fukuoka)", url: "https://www.crossroadfukuoka.jp/en/articles/march" },
    { name: "JR Kyushu Rail Pass (official)", url: "https://www.jrkyushu.co.jp/english/railpass/railpass.html" },
    { name: "Yufuin no Mori timetable and fares (Ekitan)", url: "https://ekitan.com/en/article/yufuinnomori-jikoku-ryoukin" },
    { name: "Kyushu Odan Express timetable (JR Kyushu)", url: "https://www.jrkyushu.co.jp/english/train/odan.html" },
    { name: "Kumamoto to Hakata shinkansen fares (Ekitan)", url: "https://ekitan.com/en/article/kumamoto-to-hakata-shinkansen" },
    { name: "Haneda to Fukuoka flights (Ekitan)", url: "https://ekitan.com/timetable/airplane/domestic/section/all/sf-22/st-45" },
    { name: "Fukuoka to Haneda flights (Ekitan)", url: "https://ekitan.com/timetable/airplane/domestic/section/all/sf-45/st-22" },
    { name: "Fukuoka Airport to Hakata (GLTJP)", url: "https://www.gltjp.com/en/article/item/21073/" },
    { name: "Getting to Dazaifu (japan-guide)", url: "https://www.japan-guide.com/e/e4854.html" },
    { name: "Dazaifu Tenmangu guide (watabi)", url: "https://watabi.org/en/articles/dazaifu-tenmangu-guide" },
    { name: "Kumamoto Castle visitor information", url: "https://castle.kumamoto-guide.jp/en/info/" },
    { name: "Beppu Hells tickets", url: "https://www.japan-travel-kit.com/guides/attractions/beppu-hells-tickets" },
    { name: "Hyotan Onsen guide", url: "https://japanactivity.com/hyotan-onsen-beppu-guide" },
    { name: "Nakasu yatai guide (GLTJP)", url: "https://www.gltjp.com/en/article/item/21461/" },
    { name: "Shin-Shin Tenjin (GLTJP)", url: "https://www.gltjp.com/en/directory/item/13252/" },
    { name: "Hakata Hanamidori Tenjin (Crossroad Fukuoka)", url: "https://crossroadfukuoka.jp/en/inbound-shop/15202" },
    { name: "Hakata Motsunabe Oyama (Gurunavi)", url: "https://gurunavi.com/en/f158510/rst" },
    { name: "Suganoya Ginza-dori (Savor Japan)", url: "https://savorjapan.com/0031529853" },
    { name: "24 hours in Yufuin (Where and Wander)", url: "https://whereandwander.com/24-hours-in-yufuin-guide-what-to-do-eat-see/" },
  ],
};
