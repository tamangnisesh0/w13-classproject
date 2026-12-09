const places = [
  {
    id: 1,
    name: "Kathmandu",
    country: "Nepal",
    region: "Bagmati Province",
    population: "Around 1 million (city)",
    image: `${import.meta.env.BASE_URL}images/kathmandu.jpg`,
    tagline: "The Living Valley of Ancient Temples & Himalayan Heritage",
    shortDescription:
      "Nepal's vibrant capital nestled in a Himalayan valley, celebrated for centuries-old stupas, intricate palace squares, and timeless spirituality.",
    detailedDescription: [
      "Kathmandu is the historic and cultural heart of Nepal, set in a lush bowl-shaped valley ringed by forested hills and distant snowcapped Himalayan peaks. For centuries, it served as a thriving crossroads of trans-Himalayan trade, shaping an extraordinary blend of Hindu and Buddhist art, architecture, and daily devotion.",
      "From the fluttering prayer flags crowning Swayambhunath hill to the bustling courtyards of Durbar Square and serene monasteries surrounding Boudhanath, every street reveals living heritage. Alongside its sacred landmarks, the city pulses with artisan workshops, lively spice markets, rooftop cafes, and warm Nepali hospitality.",
    ],
    attractions: [
      {
        name: "Swayambhunath Stupa",
        detail:
          "An iconic hilltop Buddhist complex offering sweeping panoramic views over the entire Kathmandu Valley.",
      },
      {
        name: "Pashupatinath Temple",
        detail:
          "One of the most sacred Hindu temples dedicated to Lord Shiva, situated along the banks of the Bagmati River.",
      },
      {
        name: "Boudhanath Stupa",
        detail:
          "A monumental white-domed stupa and peaceful center of Tibetan Buddhist culture, encircled by monasteries and prayer wheels.",
      },
      {
        name: "Kathmandu Durbar Square",
        detail:
          "A UNESCO World Heritage plaza of historic royal palaces, tiered pagodas, intricately carved wooden windows, and courtyards.",
      },
    ],
    cultureSummary:
      "Kathmandu's identity is deeply rooted in Newari craftsmanship and a remarkable harmony between Hinduism and Buddhism, where temples, stupas, and community shrines are often revered side by side.",
    cultureHighlights: [
      "Celebrates vibrant annual festivals including Dashain, Tihar, Indra Jatra, and Holi with traditional music and chariot processions.",
      "Renowned for master woodcarving, bronze sculpture, thanka painting, and distinctive multi-tiered pagoda architecture.",
      "Home to the centuries-old tradition of the Kumari, the Living Goddess revered in historic Durbar Square.",
    ],
    localFood: [
      {
        name: "Momo",
        detail:
          "Delicate steamed or pan-seared dumplings stuffed with spiced vegetables or meat, served with tangy sesame-tomato achar.",
      },
      {
        name: "Newari Khaja Set (Samay Baji)",
        detail:
          "A traditional festive platter featuring beaten rice, spiced grilled meat, marinated soybeans, ginger, and fermented greens.",
      },
      {
        name: "Dal Bhat Tarkari",
        detail:
          "Nepal's comforting staple meal of fragrant lentil soup, steamed rice, seasonal curried vegetables, and spicy pickles.",
      },
      {
        name: "Yomari",
        detail:
          "A beloved steamed rice-flour delicacy filled with melted molasses and toasted sesame seeds, enjoyed during winter festivals.",
      },
    ],
    interestingFacts: [
      "Geological evidence suggests the Kathmandu Valley was once a vast prehistoric lake before its waters drained south.",
      "The valley contains seven UNESCO World Heritage monument zones within a relatively compact metropolitan area.",
      "Kathmandu takes its name from Kasthamandap, a historic wooden pavilion traditionally believed to have been built from a single massive sal tree.",
      "Situated at roughly 1,400 meters (4,600 feet) above sea level, the city enjoys mild springs and crisp autumn skies.",
    ],
  },
  {
    id: 2,
    name: "Jhapa",
    country: "Nepal",
    region: "Koshi Province",
    population: "Around 1 million (district)",
    image: `${import.meta.env.BASE_URL}images/jhapa.jpg`,
    tagline: "Eastern Nepal's Emerald Gateway of Tea Gardens & Wetlands",
    shortDescription:
      "A verdant district in southeastern Nepal known for sweeping tea estates, tranquil wetlands, sacred rivers, and rich multicultural traditions.",
    detailedDescription: [
      "Jhapa is a picturesque district in the fertile eastern Terai plains of Nepal, celebrated for its rolling green tea gardens, serene community lakes, and thriving agricultural heritage. Framed by foothills to the north and bordered by major river systems, it serves as the welcoming eastern gateway to the country.",
      "Beyond its tranquil landscapes, Jhapa shines through its cultural diversity and warm community spirit. Visitors can wander through shaded sal forests, cross wooden bridges over misty wetlands, explore historic religious shrines, and experience authentic rural hospitality away from crowded tourist trails.",
    ],
    attractions: [
      {
        name: "Jamunkhadi Wetland & Lake",
        detail:
          "A peaceful eco-tourism sanctuary featuring a shimmering lake, suspension bridge, lush greenery, and a community conservation park.",
      },
      {
        name: "Kankai Mai & Kankai Dham",
        detail:
          "A revered pilgrimage site along the scenic Kankai River, popular for sacred festivals, picnics, and riverside serenity.",
      },
      {
        name: "Arjundhara Dham",
        detail:
          "Often called the 'Pashupatinath of the East,' this sacred temple and pond complex is tied to legends from the Mahabharata.",
      },
      {
        name: "Kichakbadh & Tea Gardens",
        detail:
          "An ancient archaeological site alongside Jhapa's expansive flatland tea estates such as Tokla, carpeted in neat emerald rows.",
      },
    ],
    cultureSummary:
      "Jhapa is a harmonious mosaic of Nepal's diverse ethnic communities—including Rajbanshi, Limbu, Rai, Meche, Santhal, Dhimal, Brahmin, and Chhetri—living together in vibrant cultural exchange.",
    cultureHighlights: [
      "Indigenous festivals such as Siruwa, Sakela, and Chhath are celebrated alongside Dashain, Tihar, and Maghe Sankranti.",
      "Rich folk traditions feature rhythmic Dhimal and Rajbanshi dances, seasonal harvest songs, and community melas (fairs).",
      "Daily life reflects warm eastern Terai hospitality centered around freshly brewed local tea and shared village gatherings.",
    ],
    localFood: [
      {
        name: "Bhakka",
        detail:
          "A traditional steamed rice-flour cake popular on cool eastern Terai mornings, served piping hot with spicy tomato chutney.",
      },
      {
        name: "Fresh Jhapa Chiya (Tea)",
        detail:
          "Aromatic milk or black tea brewed directly from leaves harvested across Jhapa's renowned local tea estates.",
      },
      {
        name: "Sel Roti & Achar",
        detail:
          "Crispy ring-shaped sweet rice bread prepared during celebrations and paired with spiced potato and radish pickles.",
      },
      {
        name: "Gundruk & Local Terai Thali",
        detail:
          "Hearty home-style meals pairing fragrant local rice, savory fermented leafy greens, lentils, and fresh river fish.",
      },
    ],
    interestingFacts: [
      "Jhapa is home to Kechana Kalan, widely recognized as the lowest elevation point in Nepal at roughly 58 to 70 meters above sea level.",
      "It is one of Nepal's premier agricultural hubs, often nicknamed the country's eastern food basket for its abundant rice, betel nut, and tea.",
      "Tokla Tea Estate in Jhapa is among the oldest and largest flatland tea plantations in Nepal.",
      "Through Kakarbhitta, Jhapa serves as Nepal's principal eastern international border gateway connecting to northeastern India.",
    ],
  },
  {
    id: 3,
    name: "Ulsan",
    country: "South Korea",
    region: "Southeastern Coast",
    population: "Around 1.1 million",
    image: `${import.meta.env.BASE_URL}images/ulsan.jpg`,
    tagline: "Where Dramatic Coastal Cliffs Meet Korea's Maritime & Modern Spirit",
    shortDescription:
      "A dynamic coastal metropolis in South Korea blending scenic ocean cliffs, expansive bamboo gardens, whale heritage, and world-leading innovation.",
    detailedDescription: [
      "Ulsan sits along South Korea's dramatic southeastern coast, where rugged granite headlands meet the deep blue waters of the East Sea. Widely renowned as the engine of Korea's modern industrial growth, Ulsan surprises visitors with an extraordinary abundance of coastal parks, mountain ridges, and restored natural waterways.",
      "Whether strolling across the suspension bridge to the rocky islets of Daewangam Park at sunrise, walking beneath towering green stalks at Taehwagang National Garden, or discovering ancient maritime history at Jangsaengpo, Ulsan offers a captivating balance of natural beauty and urban energy.",
    ],
    attractions: [
      {
        name: "Daewangam Park",
        detail:
          "A breathtaking coastal headland of sculpted sea cliffs, hundred-year-old pine trails, a lighthouse, and an iconic bridge to Daewangam Rock.",
      },
      {
        name: "Taehwagang National Garden",
        detail:
          "South Korea's second national garden, famed for its lush 4-kilometer Simnidaebat bamboo forest and seasonal riverside flower fields.",
      },
      {
        name: "Ilsan Beach",
        detail:
          "A crescent-shaped urban beach beside Daewangam Park, lined with ocean-view cafes, gentle waves, and lively evening promenades.",
      },
      {
        name: "Jangsaengpo Whale Museum",
        detail:
          "A cultural waterfront district celebrating Ulsan's historic connection with whales through exhibitions, a retro village, and eco-cruises.",
      },
    ],
    cultureSummary:
      "Ulsan weaves together thousands of years of coastal and prehistoric heritage with a proud modern identity shaped by craftsmanship, seafaring communities, and innovation.",
    cultureHighlights: [
      "Home to the prehistoric Bangudae Petroglyphs, ancient cliff carvings depicting whales and maritime life from millennia ago.",
      "Preserves traditional Korean earthenware craftsmanship at Oegosan Onggi Village, the nation's largest ceramic jar village.",
      "Hosts signature seasonal celebrations including the Ulsan Whale Festival, Ganjeolgot Sunrise Festival, and Taehwagang Spring Flower Festival.",
    ],
    localFood: [
      {
        name: "Eonyang Bulgogi",
        detail:
          "Ulsan's celebrated regional delicacy of finely minced, marinated beef shaped into tender patties and grilled over oak charcoal.",
      },
      {
        name: "Bangojin Fresh Hoe & Mulhoe",
        detail:
          "Ultra-fresh coastal sashimi and chilled spicy raw fish soup served at bustling harborside restaurants along the East Sea.",
      },
      {
        name: "Bangeojin Seafood Stew (Haemultang)",
        detail:
          "A rich, warming broth simmered with locally caught crab, clams, squid, and seasonal Korean vegetables.",
      },
      {
        name: "Ulsan Bae (Sweet Local Pears)",
        detail:
          "Crisp, juicy pears grown in Ulsan's sunlit orchards, enjoyed fresh or featured in regional teas and traditional sweets.",
      },
    ],
    interestingFacts: [
      "Ganjeolgot Cape in Ulsan is famous as the first point on the Korean mainland to greet the New Year's sunrise.",
      "Taehwagang River was remarkably restored from heavy industrialization into an ecological gem now designated as a National Garden.",
      "Ulsan is home to the world's largest single automobile manufacturing complex as well as one of the planet's largest shipyards.",
      "The Yeongnam Alps surrounding western Ulsan feature peaks over 1,000 meters known for golden silver-grass meadows every autumn.",
    ],
  },
];

export default places;
