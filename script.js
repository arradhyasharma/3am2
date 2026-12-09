/* =========================================================
   BidCraft Arena v4 — Blind Random Reveal & Zero Repeat Items
   ========================================================= */

const CHALLENGE_SCHEMES = [
  {
    id: "best-pizza",
    badge: "PIZZA SHOP",
    title: "Best Pizza Shop",
    desc: "Wood-fired crusts, gourmet cheeses, sauces & toppings.",
    items: [
      { name: "Wood-Fired Sourdough Crust", tag: "BASE", rarity: "ESSENTIAL", desc: "Crispy blistered edges with a soft, airy center." },
      { name: "San Marzano Marinara Sauce", tag: "SAUCE", rarity: "SIGNATURE", desc: "Slow-simmered sweet Italian tomatoes with fresh basil." },
      { name: "Fresh Buffalo Mozzarella", tag: "CHEESE", rarity: "GOLD TIER", desc: "Creamy, melty cheese pulls in every single slice." },
      { name: "Truffle Alfredo White Sauce", tag: "SAUCE", rarity: "LUXURY", desc: "Rich garlic cream infused with black truffle aroma." },
      { name: "Smoky Pepperoni Slices", tag: "TOPPING", rarity: "POPULAR", desc: "Crisp-cupped spicy pepperoni with savory depth." },
      { name: "Chargrilled Peri-Peri Paneer", tag: "TOPPING", rarity: "CROWD FAVORITE", desc: "Tandoori-spiced cottage cheese cubes with smoky char." },
      { name: "Roasted Garlic & Herb Butter", tag: "FINISHER", rarity: "ESSENTIAL", desc: "Brushed onto the crust right out of the oven." },
      { name: "Caramelized Balsamic Onions", tag: "TOPPING", rarity: "GOURMET", desc: "Sweet, golden slow-cooked onions." },
      { name: "Jalapeño & Paprika Rings", tag: "SPICE", rarity: "BOLD", desc: "Crunchy heat to balance rich melted cheese." },
      { name: "Stuffed Cheese-Burst Crust", tag: "BASE", rarity: "GOLD TIER", desc: "Molten cheddar and mozzarella hidden inside the rim." },
      { name: "Wild Button & Shiitake Mushrooms", tag: "TOPPING", rarity: "GOURMET", desc: "Butter-sautéed earthy mushrooms." },
      { name: "Aged Parmesan Snow", tag: "CHEESE", rarity: "FINISHER", desc: "24-month aged parmesan grated fresh on top." },
      { name: "Hot Honey Chili Drizzle", tag: "FINISHER", rarity: "TRENDING", desc: "Sweet floral honey infused with red chili flakes." },
      { name: "Pesto Genovese Swirl", tag: "SAUCE", rarity: "GOURMET", desc: "Vibrant basil, pine nut, and olive oil drizzle." },
      { name: "5-Star Chef Oven Upgrade", tag: "PERK", rarity: "LEGENDARY", desc: "Bakes every pizza to golden perfection in 90 seconds." }
    ]
  },
  {
    id: "worst-pizza",
    badge: "CURSED PIZZA",
    title: "Worst Pizza Ever",
    desc: "Soggy bases, toothpaste drizzle, watermelon & sabotage.",
    items: [
      { name: "Soggy Cardboard Crust", tag: "BASE", rarity: "DISASTER", desc: "Bends in half and tastes like wet packaging." },
      { name: "Mint Toothpaste Swirl", tag: "SAUCE", rarity: "CURSED", desc: "Extra-strong menthol glaze instead of tomato sauce." },
      { name: "Expired Rubber Cheese", tag: "CHEESE", rarity: "HAZARD", desc: "Bounces like a cricket ball and refuses to melt." },
      { name: "Warm Watermelon Cubes", tag: "TOPPING", rarity: "CURSED", desc: "Releases lukewarm pink juice all over the slice." },
      { name: "Burnt Charcoal Disc", tag: "BASE", rarity: "DISASTER", desc: "Left in the oven for three hours straight." },
      { name: "Ketchup & Dish Soap Drizzle", tag: "SAUCE", rarity: "TOXIC", desc: "Blows tiny bubbles every time you take a bite." },
      { name: "Raw Unpeeled Potato Chunks", tag: "TOPPING", rarity: "CURSED", desc: "Rock-hard, dirty, and completely uncooked." },
      { name: "Sardine & Chocolate Syrup Mix", tag: "TOPPING", rarity: "LEGENDARY CURSE", desc: "Fishy sweetness nobody ever asked for." },
      { name: "Crushed Chalk Dust", tag: "SPICE", rarity: "CURSED", desc: "Dries out your mouth instantly." },
      { name: "Chewing Gum Pepperoni", tag: "TOPPING", rarity: "CURSED", desc: "Already chewed mint gum flattened into circles." },
      { name: "Lukewarm Tap Water Glaze", tag: "FINISHER", rarity: "SAD", desc: "Poured right before serving to ruin the crunch." },
      { name: "Vinegar-Soaked Marshmallows", tag: "TOPPING", rarity: "CURSED", desc: "Sour, sticky, and smells like a science lab." },
      { name: "Moldy Bread Crust", tag: "BASE", rarity: "TOXIC", desc: "Fuzzy green spots included free of charge." },
      { name: "20 Ghost Peppers (Unseeded)", tag: "SPICE", rarity: "EXTREME", desc: "Breathes actual fire for 45 minutes." },
      { name: "Broken Oven (Served Raw)", tag: "PERK", rarity: "ULTIMATE FAIL", desc: "Cold dough served straight on a paper plate." }
    ]
  },
  {
    id: "best-pasta",
    badge: "PASTA BAR",
    title: "Best Pasta Kitchen",
    desc: "Fresh tagliatelle, truffle alfredo, pesto & burrata.",
    items: [
      { name: "Handmade Egg Tagliatelle", tag: "PASTA", rarity: "ARTISAN", desc: "Silky bronze-die ribbons that hold sauce effortlessly." },
      { name: "Creamy Black Truffle Alfredo", tag: "SAUCE", rarity: "LUXURY", desc: "Velvety parmesan cream with earthy truffle shavings." },
      { name: "Fresh Basil Pesto Genovese", tag: "SAUCE", rarity: "SIGNATURE", desc: "Stone-ground sweet basil, toasted pine nuts, and olive oil." },
      { name: "Spicy Arrabbiata Red Sauce", tag: "SAUCE", rarity: "BOLD", desc: "Garlic, crushed tomatoes, and fiery red chilies." },
      { name: "Penne Rigate (Al Dente)", tag: "PASTA", rarity: "CLASSIC", desc: "Ridged tubes cooked to the exact second of perfection." },
      { name: "Burrata Cheese Crown", tag: "CHEESE", rarity: "GOLD TIER", desc: "Whole creamy burrata placed right in the center of the bowl." },
      { name: "Roasted Garlic & Olive Oil Aglio", tag: "SAUCE", rarity: "CLASSIC", desc: "Golden caramelized garlic chips in extra-virgin olive oil." },
      { name: "Stuffed Ricotta Ravioli", tag: "PASTA", rarity: "GOURMET", desc: "Pillowy pasta pockets filled with herb ricotta." },
      { name: "Pink Rosé Vodka Cream Sauce", tag: "SAUCE", rarity: "CROWD FAVORITE", desc: "Tangy tomato meets silky rich cream." },
      { name: "Sautéed Garlic Butter Mushrooms", tag: "ADD-IN", rarity: "GOURMET", desc: "Golden seared mushrooms with thyme." },
      { name: "24-Month Parmigiano Reggiano", tag: "CHEESE", rarity: "ESSENTIAL", desc: "Freshly shaved savory crystals." },
      { name: "Toasted Garlic Breadsticks", tag: "SIDE", rarity: "ESSENTIAL", desc: "Warm, buttery crunch for mopping up every drop." },
      { name: "Sun-Dried Tomatoes & Capers", tag: "ADD-IN", rarity: "MEDITERRANEAN", desc: "Bright tangy bursts in every forkful." },
      { name: "Freshly Rolled Potato Gnocchi", tag: "PASTA", rarity: "GOURMET", desc: "Cloud-soft dumplings seared in sage butter." },
      { name: "Michelin Pasta Chef Bonus", tag: "PERK", rarity: "LEGENDARY", desc: "Guarantees flawless al-dente texture." }
    ]
  },
  {
    id: "worst-pasta",
    badge: "PASTA FAIL",
    title: "Worst Pasta Disaster",
    desc: "Gluey mush, cold ketchup water, banana slices & chaos.",
    items: [
      { name: "Gluey Overcooked Mush Noodles", tag: "PASTA", rarity: "DISASTER", desc: "Boiled for 45 minutes until it turns into paste." },
      { name: "Cold Ketchup & Tap Water", tag: "SAUCE", rarity: "CURSED", desc: "Watery pink puddle with zero seasoning." },
      { name: "Crunchy Raw Macaroni", tag: "PASTA", rarity: "HAZARD", desc: "Never even touched boiling water." },
      { name: "Sour Spoiled Milk Sauce", tag: "SAUCE", rarity: "TOXIC", desc: "Lumpy, smelly, and terrifying." },
      { name: "Orange Juice & Garlic Broth", tag: "SAUCE", rarity: "CURSED", desc: "Citrus pulp mixed with raw garlic cloves." },
      { name: "Boiled Banana Slices", tag: "ADD-IN", rarity: "WEIRD", desc: "Slimy sweet mush tangled in spaghetti." },
      { name: "Sand-Filled Spinach", tag: "ADD-IN", rarity: "GRITTY", desc: "Unwashed leaves with extra crunch." },
      { name: "Chocolate Custard Alfredo", tag: "SAUCE", rarity: "CHAOS", desc: "Dessert pudding poured over salty noodles." },
      { name: "10 Tablespoons of Salt", tag: "SPICE", rarity: "HAZARD", desc: "Tastes like drinking pure ocean water." },
      { name: "Rubber Band Spaghetti", tag: "PASTA", rarity: "PRANK", desc: "Looks like pasta until you try to chew it." },
      { name: "Bitter Gourd (Karela) Puree", tag: "SAUCE", rarity: "PUNISHMENT", desc: "Bright green and intensely bitter." },
      { name: "Burnt Pan Scrapings", tag: "FINISHER", rarity: "DISASTER", desc: "Black smoky flakes from the bottom of the pot." },
      { name: "Peanut Butter & Pickle Sauce", tag: "SAUCE", rarity: "CURSED", desc: "Sticks to the roof of your mouth forever." },
      { name: "Vinegar & Baking Soda Fizz", tag: "SAUCE", rarity: "VOLCANO", desc: "Foams over the bowl onto the table." },
      { name: "Fork With Bent Prongs", tag: "PERK", rarity: "FAIL", desc: "Impossible to twirl a single noodle." }
    ]
  },
  {
    id: "diwali-shop",
    badge: "FESTIVE",
    title: "Grand Diwali Shop",
    desc: "Diyas, fairy lights, kaju katli, rangoli & festive gifts.",
    items: [
      { name: "Hand-Painted Terracotta Diyas (Set of 12)", tag: "LIGHTS", rarity: "ESSENTIAL", desc: "Traditional clay lamps with golden mirror work." },
      { name: "20-Meter Warm Fairy String Lights", tag: "LIGHTS", rarity: "POPULAR", desc: "Copper-wire LED lights for balconies and windows." },
      { name: "Royal Kaju Katli Silver Box", tag: "SWEETS", rarity: "GOLD TIER", desc: "Pure cashew fudge topped with edible silver leaf." },
      { name: "10-Color Rangoli Powder & Stencil Kit", tag: "DECOR", rarity: "CREATIVE", desc: "Vibrant eco-friendly colors with mandala stencils." },
      { name: "Marigold & Mango Leaf Toran", tag: "DECOR", rarity: "TRADITIONAL", desc: "Festive doorway garland for good luck." },
      { name: "Brass Pooja Thali Set", tag: "TRADITION", rarity: "HERITAGE", desc: "Engraved brass plate with bell, diya, and kumkum bowls." },
      { name: "Assorted Dry Fruit Gift Hamper", tag: "GIFTS", rarity: "LUXURY", desc: "Roasted almonds, pistachios, cashews, and saffron." },
      { name: "Floating Lotus LED Candles", tag: "LIGHTS", rarity: "AESTHETIC", desc: "Water-activated glowing lotus flowers for urli bowls." },
      { name: "Hot Gulab Jamun Tin", tag: "SWEETS", rarity: "CROWD FAVORITE", desc: "Soft khoya dumplings soaked in cardamom-rose syrup." },
      { name: "Electric Sparkler & Safe Pop-Pop Pack", tag: "FUN", rarity: "KID FAVORITE", desc: "Colorful hand sparklers and harmless snap pops." },
      { name: "Lantern Sky Kandil (Star Craft)", tag: "DECOR", rarity: "SIGNATURE", desc: "Foldable colorful paper star lantern." },
      { name: "Soan Papdi Passing Box", tag: "SWEETS", rarity: "MEME CLASSIC", desc: "Flaky, melt-in-mouth sweet box everyone gifts forward." },
      { name: "Golden String Curtain Lights", tag: "LIGHTS", rarity: "TRENDING", desc: "Waterfall backdrop lights for Diwali selfies." },
      { name: "Decorative Brass Urli Bowl", tag: "DECOR", rarity: "LUXURY", desc: "Filled with water, rose petals, and floating diyas." },
      { name: "Motichoor Ladoo Box", tag: "SWEETS", rarity: "ESSENTIAL", desc: "Bright orange saffron-infused tiny boondi ladoos." }
    ]
  },
  {
    id: "toy-shop",
    badge: "TOY STORE",
    title: "Ultimate Toy Shop",
    desc: "RC monster trucks, drones, speed-cubes, blasters & cards.",
    items: [
      { name: "High-Speed 4x4 RC Monster Truck", tag: "VEHICLES", rarity: "GOLD TIER", desc: "All-terrain suspension with rechargeable turbo battery." },
      { name: "500-Piece Sci-Fi Mech Building Set", tag: "BLOCKS", rarity: "CREATIVE", desc: "Posable robot armor with cockpit and laser shield." },
      { name: "Mini Indoor Quadcopter Drone", tag: "TECH", rarity: "TRENDING", desc: "360-degree flips and LED night-flight rings." },
      { name: "Foam Dart Rapid-Fire Blaster", tag: "ACTION", rarity: "CROWD FAVORITE", desc: "20-dart rotating drum with tactical scope." },
      { name: "Holographic Collector Card Tin", tag: "CARDS", rarity: "RARE", desc: "Includes 3 guaranteed ultra-rare foil cards." },
      { name: "Deluxe Magnetic Chess & Checkers", tag: "BOARD GAME", rarity: "CLASSIC", desc: "Folding travel board with weighted pieces." },
      { name: "Articulated Superhero Action Figure", tag: "FIGURES", rarity: "POPULAR", desc: "30 points of articulation with interchangeable hands." },
      { name: "Speed-Cube 3x3 Magnetic Edition", tag: "PUZZLE", rarity: "PRO", desc: "Butter-smooth corner cutting for sub-20s solves." },
      { name: "Walkie-Talkie Spy Communicators", tag: "GADGET", rarity: "ADVENTURE", desc: "3 km range with built-in Morse code button." },
      { name: "Die-Cast Supercar Collection (5-Pack)", tag: "VEHICLES", rarity: "COLLECTOR", desc: "Detailed metal sports cars with opening doors." },
      { name: "Voice-Changing Robot Companion", tag: "TECH", rarity: "FUN", desc: "Repeats what you say in 5 hilarious robot voices." },
      { name: "100-Trick Magic Show Box", tag: "MAGIC", rarity: "CLASSIC", desc: "Vanishing coins, trick cards, and floating wand." },
      { name: "Retro Handheld 400-in-1 Arcade", tag: "GAMING", rarity: "NOSTALGIA", desc: "Pocket pixel games with 2-player controller." },
      { name: "Foam Sword & Shield Duel Pack", tag: "ACTION", rarity: "BROTHER DUEL", desc: "Safe padded gear for epic living-room battles." },
      { name: "VIP Toy Store Golden Pass", tag: "PERK", rarity: "LEGENDARY", desc: "Pick any extra bonus toy for free." }
    ]
  },
  {
    id: "street-food",
    badge: "STREET STALL",
    title: "Midnight Street Food Cart",
    desc: "Momos, golgappe, kulhad chai, rolls & spicy chaat.",
    items: [
      { name: "Steaming Kurkure Momos (8 pcs)", tag: "MOMOS", rarity: "CROWD FAVORITE", desc: "Crunchy fried momos with fiery red chutney." },
      { name: "Pani Puri / Golgappe Bucket (20 pcs)", tag: "CHAAT", rarity: "GOLD TIER", desc: "Tangy mint-hing water and khatta-meetha tamarind." },
      { name: "Kulhad Ginger Masala Chai", tag: "DRINK", rarity: "ESSENTIAL", desc: "Clay-cup hot tea brewed with ginger and cardamom." },
      { name: "Double Egg Paneer Kathi Roll", tag: "ROLL", rarity: "HEARTY", desc: "Flaky paratha wrapped around spiced paneer and onions." },
      { name: "Cheese Corn Nachos & Salsa", tag: "SNACK", rarity: "POPULAR", desc: "Loaded with warm cheese sauce and jalapeños." },
      { name: "Aloo Tikki Chaat Platter", tag: "CHAAT", rarity: "CLASSIC", desc: "Crispy potato patties topped with curd, sev & chutneys." },
      { name: "Cold Coffee With Ice Cream Scoop", tag: "DRINK", rarity: "TRENDING", desc: "Frothy blended coffee topped with vanilla." },
      { name: "Masala Maggi With Veggies", tag: "NOODLES", rarity: "COMFORT", desc: "Hot two-minute noodles loaded with butter and peas." },
      { name: "Bun Maska & Osmania Biscuits", tag: "SNACK", rarity: "RETRO", desc: "Soft buttered bun paired with sweet-salty tea biscuits." },
      { name: "Crispy Chilli Potato Bowl", tag: "SNACK", rarity: "SPICY", desc: "Sesame-glazed Indo-Chinese potato strips." },
      { name: "Kesar Badam Milkshake", tag: "DRINK", rarity: "LUXURY", desc: "Rich saffron and almond chilled milk." },
      { name: "Midnight Cart Boss Pass", tag: "PERK", rarity: "LEGENDARY", desc: "Extra chutney and zero waiting in line." }
    ]
  },
  {
    id: "gaming-setup",
    badge: "GAMER RIG",
    title: "Dream Gaming & Desk Setup",
    desc: "Mechanical keyboards, ultrawide monitors, headsets & chairs.",
    items: [
      { name: "Custom Thocky Mechanical Keyboard", tag: "PERIPHERAL", rarity: "GOLD TIER", desc: "Lubed linear switches with PBT keycaps." },
      { name: "34-Inch Curved 165Hz Monitor", tag: "DISPLAY", rarity: "LUXURY", desc: "Smooth high-refresh screen for racing & shooters." },
      { name: "Lightweight Wireless Gaming Mouse", tag: "PERIPHERAL", rarity: "PRO", desc: "Zero-lag sensor at 54 grams." },
      { name: "Studio Planar Magnetic Headset", tag: "AUDIO", rarity: "SIGNATURE", desc: "Crystal-clear footsteps and deep bass." },
      { name: "Ergonomic Mesh Gaming Chair", tag: "SEATING", rarity: "ESSENTIAL", desc: "Breathable lumbar support for long sessions." },
      { name: "XL Desk Mat & Cable Sleeve", tag: "DESK", rarity: "CLEAN", desc: "Smooth glide surface with tidy cable routing." },
      { name: "Podcast Boom Mic + Pop Filter", tag: "STREAM", rarity: "CREATOR", desc: "Broadcast voice clarity for co-op chat." },
      { name: "Dual Controller Charging Dock", tag: "CONSOLE", rarity: "CONVENIENT", desc: "Always-ready controllers for 2-player duels." },
      { name: "Monitor Light Bar", tag: "LIGHTING", rarity: "AESTHETIC", desc: "Glare-free desk illumination at night." },
      { name: "Mini Desk Fridge (6 Cans)", tag: "PERK", rarity: "LEGENDARY", desc: "Keeps drinks icy cold right next to your mouse." }
    ]
  },
  {
    id: "superpower-lab",
    badge: "POWERS",
    title: "Superpower & Gadget Lab",
    desc: "Time stopwatches, jetpack boots, invisibility & shrink rays.",
    items: [
      { name: "10-Second Time-Freeze Stopwatch", tag: "TIME", rarity: "LEGENDARY", desc: "Pauses everyone else while you plan your move." },
      { name: "Jetpack Hover Boots", tag: "MOBILITY", rarity: "GOLD TIER", desc: "Glides five feet above ground on demand." },
      { name: "Invisibility Cloak (Shoes Visible)", tag: "STEALTH", rarity: "RARE", desc: "Sneak around undetected—watch your sneakers!" },
      { name: "Shrink-Ray Pocket Pistol", tag: "GADGET", rarity: "CREATIVE", desc: "Shrinks objects or yourself down to toy size." },
      { name: "Animal Translator Collar", tag: "PERK", rarity: "FUN", desc: "Understand what pets and street animals are saying." },
      { name: "Super-Jump Spring Leg Guards", tag: "MOBILITY", rarity: "POPULAR", desc: "Leap over walls and fences in one bound." },
      { name: "Instant Homework Logic Spark", tag: "MIND", rarity: "SMART", desc: "Solves tough math puzzles in half the time." },
      { name: "Magnetic Glove Gauntlets", tag: "GADGET", rarity: "PRO", desc: "Pull metal items across the room effortlessly." },
      { name: "Echo-Location Sound Pulse", tag: "SENSE", rarity: "STEALTH", desc: "Find lost keys or remotes in the dark." },
      { name: "Omega Hero Core", tag: "PERK", rarity: "LEGENDARY", desc: "Supercharges any gadget you already own." }
    ]
  },
  {
    id: "zombie-survival",
    badge: "SURVIVAL",
    title: "Apocalypse Survival Bunker",
    desc: "Grappling hooks, solar torches, ration packs & guard dogs.",
    items: [
      { name: "Solar-Powered Forever Torch", tag: "LIGHT", rarity: "ESSENTIAL", desc: "Never runs out of battery during blackouts." },
      { name: "30-Day Ration & Water Crate", tag: "SUPPLIES", rarity: "GOLD TIER", desc: "Compact high-energy meals and clean water filters." },
      { name: "Tactical Grappling Hook & Rope", tag: "GEAR", rarity: "ADVENTURE", desc: "Climb rooftops and cross gaps quickly." },
      { name: "Loyal Guard Dog Companion", tag: "ALLY", rarity: "SIGNATURE", desc: "Sharp ears and unbeatable loyalty." },
      { name: "Heavy-Duty Duct Tape & Multi-Tool", tag: "CRAFT", rarity: "ESSENTIAL", desc: "Fixes almost anything in a pinch." },
      { name: "Long-Range Walkie-Talkie Pair", tag: "COMMS", rarity: "TEAMWORK", desc: "Stay connected across buildings without signal." },
      { name: "Reinforced Treehouse Lookout", tag: "BASE", rarity: "DEFENSE", desc: "High-ground shelter away from ground trouble." },
      { name: "First-Aid & Thermal Blanket Kit", tag: "MEDICAL", rarity: "ESSENTIAL", desc: "Keeps the crew warm and patched up." },
      { name: "Camouflage Poncho Net", tag: "STEALTH", rarity: "TACTICAL", desc: "Blends into bushes and rocky terrain." },
      { name: "Bunker Master Keycard", tag: "PERK", rarity: "LEGENDARY", desc: "Unlocks the underground supply vault." }
    ]
  },
  {
    id: "space-mission",
    badge: "COSMOS",
    title: "Mars Colony & Space Crew",
    desc: "Oxygen pods, rover wheels, star maps & zero-G packs.",
    items: [
      { name: "6-Wheel Mars Terrain Rover", tag: "ROVER", rarity: "GOLD TIER", desc: "Climbs steep craters and rocky dunes." },
      { name: "High-Capacity Oxygen Reserve Pod", tag: "LIFE", rarity: "ESSENTIAL", desc: "Extra breathable air for deep spacewalks." },
      { name: "Zero-G Thruster Pack", tag: "FLIGHT", rarity: "SIGNATURE", desc: "Smooth mid-air steering in low gravity." },
      { name: "Deep-Space Star & Crater Map", tag: "NAV", rarity: "PRO", desc: "Charts safe landing zones and hidden ice caves." },
      { name: "Hydroponic Space-Garden Dome", tag: "FOOD", rarity: "CREATIVE", desc: "Grows fresh greens under LED grow lights." },
      { name: "Thermal Visor Helmet", tag: "GEAR", rarity: "TACTICAL", desc: "Spots heat signatures in freezing dust storms." },
      { name: "Meteor Sample Collector", tag: "SCIENCE", rarity: "RARE", desc: "Stores rare space rocks safely." },
      { name: "Solar Wing Array", tag: "POWER", rarity: "ESSENTIAL", desc: "Powers habitats and charging stations." },
      { name: "Astro-Communication Relay", tag: "COMMS", rarity: "POPULAR", desc: "Sends crisp signals back to mission control." },
      { name: "Commander's Star Badge", tag: "PERK", rarity: "LEGENDARY", desc: "First pick of every new planet sector." }
    ]
  },
  {
    id: "dessert-cafe",
    badge: "DESSERTS",
    title: "Royal Dessert & Gelato Parlor",
    desc: "Brownies, pistachio gelato, churros, waffles & fudge.",
    items: [
      { name: "Warm Walnut Fudge Brownie", tag: "CAKE", rarity: "GOLD TIER", desc: "Crackly top with a rich molten center." },
      { name: "Roasted Pistachio Gelato", tag: "GELATO", rarity: "LUXURY", desc: "Dense, nutty Italian ice cream." },
      { name: "Cinnamon Sugar Churros + Dip", tag: "FRIED", rarity: "CROWD FAVORITE", desc: "Crispy golden churros with warm chocolate dip." },
      { name: "Belgian Liege Waffle", tag: "WAFFLE", rarity: "SIGNATURE", desc: "Caramelized pearl sugar pockets inside." },
      { name: "Mango Sticky Rice / Kulfi Bowl", tag: "INDIAN", rarity: "POPULAR", desc: "Creamy frozen kulfi with sweet fruit." },
      { name: "Triple-Berry Cheesecake Slice", tag: "CAKE", rarity: "GOURMET", desc: "Tangy berry compote over creamy cheesecake." },
      { name: "Salted Caramel Sundae", tag: "SUNDAE", rarity: "CLASSIC", desc: "Vanilla scoops, sea-salt caramel, and roasted nuts." },
      { name: "Tiramisu Espresso Cup", tag: "ITALIAN", rarity: "GOURMET", desc: "Coffee-soaked ladyfingers and mascarpone." },
      { name: "Rainbow Sprinkles & Waffle Cone Pack", tag: "TOPPING", rarity: "FUN", desc: "Crunchy cones and colorful toppings." },
      { name: "Sweet Tooth VIP Pass", tag: "PERK", rarity: "LEGENDARY", desc: "Free extra scoop on every dessert." }
    ]
  },
  {
    id: "sports-arena",
    badge: "SPORTS",
    title: "Championship Sports Locker",
    desc: "Match balls, grip gloves, agility cones, jerseys & timers.",
    items: [
      { name: "Pro Match Football / Basketball", tag: "BALL", rarity: "ESSENTIAL", desc: "Balanced grip and true bounce for intense matches." },
      { name: "Goalkeeper / Batting Grip Gloves", tag: "GEAR", rarity: "PRO", desc: "High-tack palms for confident catches and swings." },
      { name: "Speed & Agility Cone Set (20 pcs)", tag: "TRAINING", rarity: "SMART", desc: "Set up obstacle courses and shuttle drills." },
      { name: "Custom Team Captain Jerseys", tag: "KIT", rarity: "GOLD TIER", desc: "Breathable matching kits with captain armbands." },
      { name: "Digital Split-Lap Stopwatch", tag: "TIMING", rarity: "ESSENTIAL", desc: "Tracks lap times and reaction sprints." },
      { name: "Portable Badminton / Table Net", tag: "COURT", rarity: "FUN", desc: "Sets up a quick match in minutes." },
      { name: "Insulated Sports Jug (2L)", tag: "HYDRATION", rarity: "POPULAR", desc: "Keeps water cold through every set." },
      { name: "Shock-Absorbing Shin & Wrist Guards", tag: "SAFETY", rarity: "ESSENTIAL", desc: "Extra protection during fast tackles." },
      { name: "Scoreboard Flip Cards", tag: "MATCH", rarity: "CLASSIC", desc: "Clear score tracking for two-player duels." },
      { name: "MVP Champion Trophy", tag: "PERK", rarity: "LEGENDARY", desc: "Bragging rights for the whole week." }
    ]
  },
  {
    id: "mystery-vault",
    badge: "MYSTERY",
    title: "Midnight Mystery Vault",
    desc: "Golden tickets, riddles, blind boxes & wild plot twists.",
    items: [
      { name: "Golden Veto Token", tag: "TWIST", rarity: "LEGENDARY", desc: "Cancel or swap one item after the round ends." },
      { name: "Double-or-Nothing Mystery Crate", tag: "MYSTERY", rarity: "CHAOS", desc: "A surprise item revealed right when you bid." },
      { name: "Price-Freeze Shield", tag: "TACTIC", rarity: "RARE", desc: "Locks a low bid for 3 seconds while rival thinks." },
      { name: "Secret Alias Mask", tag: "STEALTH", rarity: "FUN", desc: "Pitch your build under a dramatic spy name." },
      { name: "Bonus ₹10 Pocket Coupon", tag: "BUDGET", rarity: "GOLD TIER", desc: "Adds ₹10 to your current round spending power." },
      { name: "Riddle Master Clue Card", tag: "MIND", rarity: "SMART", desc: "Gives a sneaky hint before bidding starts." },
      { name: "Swap-One-Item Charm", tag: "TWIST", rarity: "RARE", desc: "Trade one of your won items with the other player." },
      { name: "Loud Gavel Hammer", tag: "STYLE", rarity: "POPULAR", desc: "Official dramatic slam when you win a bid." },
      { name: "Lucky Coin Flip", tag: "LUCK", rarity: "CLASSIC", desc: "Settles any tied spoken pitch in your favor." },
      { name: "Vault Master Crown", tag: "PERK", rarity: "LEGENDARY", desc: "Ultimate bragging rights in the vault." }
    ]
  },
  {
    id: "roadtrip-pack",
    badge: "ROADTRIP",
    title: "Highway Roadtrip Trunk",
    desc: "Car playlists, snack coolers, travel pillows & instant cameras.",
    items: [
      { name: "Roadtrip Anthem Playlist + Aux", tag: "VIBES", rarity: "ESSENTIAL", desc: "High-energy driving songs from start to finish." },
      { name: "Chilled Drink & Snack Cooler", tag: "FOOD", rarity: "GOLD TIER", desc: "Packs cold beverages, chips, and nuts." },
      { name: "Memory Foam Neck Pillow", tag: "COMFORT", rarity: "POPULAR", desc: "Cozy naps on long highway stretches." },
      { name: "Instant Film Travel Camera", tag: "MEMORIES", rarity: "TRENDING", desc: "Prints physical photos of funny stops." },
      { name: "Dashcam & Scenic Route Planner", tag: "NAV", rarity: "SMART", desc: "Captures the drive and finds best viewpoints." },
      { name: "Car Trivia & Word Game Cards", tag: "GAMES", rarity: "FUN", desc: "Keeps everyone laughing between stops." },
      { name: "Polarized Driving Sunglasses", tag: "STYLE", rarity: "CLASSIC", desc: "Cuts bright afternoon glare." },
      { name: "Powerbank Hub (20,000 mAh)", tag: "TECH", rarity: "ESSENTIAL", desc: "Keeps phones and music going all day." },
      { name: "Rain Poncho & Umbrella Duo", tag: "WEATHER", rarity: "PRACTICAL", desc: "Ready for sudden highway showers." },
      { name: "Co-Pilot Navigator Pass", tag: "PERK", rarity: "LEGENDARY", desc: "Full control of music, snacks, and pit stops." }
    ]
  },
  {
    id: "prank-arcade",
    badge: "PRANK LAB",
    title: "Harmless Prank & Joke Shop",
    desc: "Whoopee cushions, rubber snakes, trick mugs & confetti.",
    items: [
      { name: "Ultra-Loud Whoopee Cushion", tag: "CLASSIC", rarity: "GOLD TIER", desc: "Timeless sound effect at the worst possible moment." },
      { name: "Realistic Rubber Cobra", tag: "SHOCK", rarity: "POPULAR", desc: "Tucked inside a drawer or bag for a quick jump." },
      { name: "Dribble-Glass Trick Mug", tag: "TABLE", rarity: "FUN", desc: "Looks normal until you take a sip." },
      { name: "Spring-Snake Snack Can", tag: "SURPRISE", rarity: "SIGNATURE", desc: "Pops out a harmless foam snake when opened." },
      { name: "Mini Confetti Popper", tag: "PARTY", rarity: "TRENDING", desc: "Celebrates any funny moment with paper confetti." },
      { name: "Fake Spilled Juice Coaster", tag: "VISUAL", rarity: "CLEVER", desc: "Looks like a huge spill that never actually wets anything." },
      { name: "Delayed Buzzer Remote", tag: "SOUND", rarity: "TACTIC", desc: "Triggers a funny beep right during a serious pitch." },
      { name: "Glow-in-the-Dark Slime Jar", tag: "MESS-FREE", rarity: "CREATIVE", desc: "Stretchy glowing fun for desk duels." },
      { name: "Comedian Mic Badge", tag: "STYLE", rarity: "CLASSIC", desc: "Lets you deliver roast lines like a stand-up comic." },
      { name: "Master Prankster License", tag: "PERK", rarity: "LEGENDARY", desc: "Immune to the first prank of the round." }
    ]
  }
];

const state = {
  p1Name: "Player 1",
  p2Name: "Player 2",
  startingBudget: 50,
  p1Balance: 50,
  p2Balance: 50,
  maxRoundItems: 6,
  totalRoundSlots: 6,
  quotas: {},
  pool: [],
  seenKeys: new Set(),
  revealedDeck: [],
  currentIndex: 0,
  currentBid: 2,
  leadingPlayer: "p1",
  history: []
};

CHALLENGE_SCHEMES.forEach((s) => {
  state.quotas[s.id] = s.id === "worst-pizza" ? 6 : 0;
});

const els = {
  setupPanel: document.getElementById("setupPanel"),
  arenaMain: document.getElementById("arenaMain"),
  p1NameInput: document.getElementById("p1NameInput"),
  p2NameInput: document.getElementById("p2NameInput"),
  customBudgetInput: document.getElementById("customBudgetInput"),
  maxRoundItemsInput: document.getElementById("maxRoundItemsInput"),
  activeQuotaSummary: document.getElementById("activeQuotaSummary"),
  clearQuotasBtn: document.getElementById("clearQuotasBtn"),
  quick20MixBtn: document.getElementById("quick20MixBtn"),
  challengeCards: document.getElementById("challengeCards"),
  setupValidationMsg: document.getElementById("setupValidationMsg"),
  startAuctionBtn: document.getElementById("startAuctionBtn"),
  startDeckCountLabel: document.getElementById("startDeckCountLabel"),
  resetMatchBtn: document.getElementById("resetMatchBtn"),

  p1Card: document.getElementById("p1Card"),
  p2Card: document.getElementById("p2Card"),
  p1NameDisplay: document.getElementById("p1NameDisplay"),
  p2NameDisplay: document.getElementById("p2NameDisplay"),
  p1Balance: document.getElementById("p1Balance"),
  p2Balance: document.getElementById("p2Balance"),
  p1Progress: document.getElementById("p1Progress"),
  p2Progress: document.getElementById("p2Progress"),
  p1Spent: document.getElementById("p1Spent"),
  p2Spent: document.getElementById("p2Spent"),
  p1WonCount: document.getElementById("p1WonCount"),
  p2WonCount: document.getElementById("p2WonCount"),
  p1WonList: document.getElementById("p1WonList"),
  p2WonList: document.getElementById("p2WonList"),

  activeChallengeBadge: document.getElementById("activeChallengeBadge"),
  currentLotNum: document.getElementById("currentLotNum"),
  totalLotNum: document.getElementById("totalLotNum"),
  soldCount: document.getElementById("soldCount"),
  skippedCount: document.getElementById("skippedCount"),
  itemSchemeBadge: document.getElementById("itemSchemeBadge"),
  itemTagBadge: document.getElementById("itemTagBadge"),
  itemRarityBadge: document.getElementById("itemRarityBadge"),
  itemEmblem: document.getElementById("itemEmblem"),
  itemTitle: document.getElementById("itemTitle"),
  itemDesc: document.getElementById("itemDesc"),

  currentBidDisplay: document.getElementById("currentBidDisplay"),
  leadP1Btn: document.getElementById("leadP1Btn"),
  leadP2Btn: document.getElementById("leadP2Btn"),
  exactBidInput: document.getElementById("exactBidInput"),
  bidWarning: document.getElementById("bidWarning"),
  sellToP1Btn: document.getElementById("sellToP1Btn"),
  sellToP2Btn: document.getElementById("sellToP2Btn"),
  sellP1Label: document.getElementById("sellP1Label"),
  sellP2Label: document.getElementById("sellP2Label"),
  sellP1Price: document.getElementById("sellP1Price"),
  sellP2Price: document.getElementById("sellP2Price"),
  skipItemBtn: document.getElementById("skipItemBtn"),

  undoLastBtn: document.getElementById("undoLastBtn"),
  ledgerList: document.getElementById("ledgerList"),
  queueCount: document.getElementById("queueCount"),
  queueList: document.getElementById("queueList"),

  summaryModal: document.getElementById("summaryModal"),
  summaryTitle: document.getElementById("summaryTitle"),
  sumP1Name: document.getElementById("sumP1Name"),
  sumP2Name: document.getElementById("sumP2Name"),
  sumP1Spent: document.getElementById("sumP1Spent"),
  sumP2Spent: document.getElementById("sumP2Spent"),
  sumP1Left: document.getElementById("sumP1Left"),
  sumP2Left: document.getElementById("sumP2Left"),
  sumP1Items: document.getElementById("sumP1Items"),
  sumP2Items: document.getElementById("sumP2Items"),
  sumSkippedCount: document.getElementById("sumSkippedCount"),
  closeSummaryBtn: document.getElementById("closeSummaryBtn"),
  playAgainBtn: document.getElementById("playAgainBtn")
};

function formatINR(num) {
  return "₹" + Number(num).toLocaleString("en-IN");
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderSchemeCards() {
  els.challengeCards.innerHTML = CHALLENGE_SCHEMES.map((scheme) => {
    const count = state.quotas[scheme.id] || 0;
    const maxAvail = scheme.items.length;
    return `
      <div class="scheme-row ${count > 0 ? "active-scheme" : ""}" data-id="${scheme.id}">
        <div>
          <div class="scheme-top">
            <span class="scheme-badge">${scheme.badge}</span>
            <span class="scheme-avail">Up to ${maxAvail} unique</span>
          </div>
          <div class="scheme-name">${scheme.title}</div>
          <div class="scheme-desc">${scheme.desc}</div>
        </div>
        <div class="scheme-stepper">
          <span class="stepper-label">Items in round:</span>
          <div class="stepper-controls">
            <button type="button" class="step-btn" data-action="dec" data-id="${scheme.id}">-</button>
            <input
              type="number"
              class="scheme-count-input"
              data-id="${scheme.id}"
              min="0"
              max="${maxAvail}"
              value="${count}"
            />
            <button type="button" class="step-btn" data-action="inc" data-id="${scheme.id}">+</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  updateSetupSummary();
}

function getTotalQuotaSum() {
  return Object.values(state.quotas).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
}

function updateSetupSummary() {
  const sum = getTotalQuotaSum();
  const cap = Math.max(1, parseInt(els.maxRoundItemsInput.value, 10) || 1);
  const effectiveCount = Math.min(sum, cap);

  els.activeQuotaSummary.textContent = `Theme sum: ${sum} | Round cap: ${cap}`;
  els.startDeckCountLabel.textContent = effectiveCount;

  document.querySelectorAll(".mini-preset").forEach((btn) => {
    btn.classList.toggle("active", parseInt(btn.dataset.cap, 10) === cap);
  });

  document.querySelectorAll(".scheme-row").forEach((row) => {
    const id = row.dataset.id;
    row.classList.toggle("active-scheme", (state.quotas[id] || 0) > 0);
  });
}

function createBlindUniquePool() {
  const cap = Math.max(1, parseInt(els.maxRoundItemsInput.value, 10) || 1);
  const uniqueCandidateMap = new Map();

  for (const scheme of CHALLENGE_SCHEMES) {
    const requested = Math.max(0, Math.min(parseInt(state.quotas[scheme.id], 10) || 0, scheme.items.length));
    if (requested > 0) {
      const picked = shuffleArray(scheme.items).slice(0, requested);
      for (const item of picked) {
        const key = `${scheme.id}::${item.name.trim().toLowerCase()}`;
        if (!uniqueCandidateMap.has(key)) {
          uniqueCandidateMap.set(key, {
            ...item,
            uniqueKey: key,
            schemeId: scheme.id,
            schemeTitle: scheme.title
          });
        }
      }
    }
  }

  const uniqueList = shuffleArray(Array.from(uniqueCandidateMap.values())).slice(0, cap);
  return {
    pool: uniqueList,
    totalSlots: uniqueList.length
  };
}

function drawNextBlindUniqueItem() {
  if (state.revealedDeck.length >= state.totalRoundSlots) {
    return null;
  }

  state.pool = state.pool.filter((item) => !state.seenKeys.has(item.uniqueKey));
  if (state.pool.length === 0) {
    return null;
  }

  const randomIdx = Math.floor(Math.random() * state.pool.length);
  const [drawn] = state.pool.splice(randomIdx, 1);
  state.seenKeys.add(drawn.uniqueKey);
  state.revealedDeck.push(drawn);
  return drawn;
}

document.querySelectorAll(".theme-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".theme-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.body.className = btn.dataset.theme;
  });
});

document.querySelectorAll("#budgetPresets .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#budgetPresets .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    els.customBudgetInput.value = chip.dataset.budget;
  });
});

els.customBudgetInput.addEventListener("input", () => {
  document.querySelectorAll("#budgetPresets .chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.budget === els.customBudgetInput.value);
  });
});

document.querySelectorAll(".mini-preset").forEach((btn) => {
  btn.addEventListener("click", () => {
    els.maxRoundItemsInput.value = btn.dataset.cap;
    updateSetupSummary();
  });
});

els.maxRoundItemsInput.addEventListener("input", updateSetupSummary);

els.challengeCards.addEventListener("click", (e) => {
  const btn = e.target.closest(".step-btn");
  if (!btn) return;
  const id = btn.dataset.id;
  const scheme = CHALLENGE_SCHEMES.find((s) => s.id === id);
  if (!scheme) return;

  const current = state.quotas[id] || 0;
  const next = btn.dataset.action === "inc"
    ? Math.min(scheme.items.length, current + 1)
    : Math.max(0, current - 1);

  state.quotas[id] = next;
  const input = els.challengeCards.querySelector(`.scheme-count-input[data-id="${id}"]`);
  if (input) input.value = next;
  updateSetupSummary();
});

els.challengeCards.addEventListener("input", (e) => {
  const input = e.target.closest(".scheme-count-input");
  if (!input) return;
  const id = input.dataset.id;
  const scheme = CHALLENGE_SCHEMES.find((s) => s.id === id);
  if (!scheme) return;

  let val = parseInt(input.value, 10);
  if (isNaN(val) || val < 0) val = 0;
  if (val > scheme.items.length) val = scheme.items.length;

  state.quotas[id] = val;
  input.value = val;
  updateSetupSummary();
});

els.clearQuotasBtn.addEventListener("click", () => {
  CHALLENGE_SCHEMES.forEach((s) => {
    state.quotas[s.id] = 0;
  });
  renderSchemeCards();
});

els.quick20MixBtn.addEventListener("click", () => {
  CHALLENGE_SCHEMES.forEach((s) => {
    state.quotas[s.id] = 0;
  });
  CHALLENGE_SCHEMES.slice(0, 5).forEach((s) => {
    state.quotas[s.id] = 4;
  });
  els.maxRoundItemsInput.value = 20;
  renderSchemeCards();
});

els.startAuctionBtn.addEventListener("click", () => {
  const { pool, totalSlots } = createBlindUniquePool();
  if (totalSlots === 0) {
    els.setupValidationMsg.textContent = "Please set at least 1 item on one or more challenge schemes before starting!";
    els.setupValidationMsg.classList.remove("hidden");
    return;
  }
  els.setupValidationMsg.classList.add("hidden");

  const budget = Math.max(5, parseInt(els.customBudgetInput.value, 10) || 50);

  state.p1Name = els.p1NameInput.value.trim() || "Player 1";
  state.p2Name = els.p2NameInput.value.trim() || "Player 2";
  state.startingBudget = budget;
  state.p1Balance = budget;
  state.p2Balance = budget;
  state.maxRoundItems = Math.max(1, parseInt(els.maxRoundItemsInput.value, 10) || totalSlots);
  state.totalRoundSlots = totalSlots;
  state.pool = pool;
  state.seenKeys = new Set();
  state.revealedDeck = [];
  state.currentIndex = 0;
  state.history = [];
  state.leadingPlayer = "p1";
  state.currentBid = getDefaultStartingBid(budget);

  drawNextBlindUniqueItem();

  els.setupPanel.classList.add("hidden");
  els.arenaMain.classList.remove("hidden");
  els.summaryModal.classList.add("hidden");

  renderAll();
});

els.resetMatchBtn.addEventListener("click", () => {
  els.arenaMain.classList.add("hidden");
  els.summaryModal.classList.add("hidden");
  els.setupPanel.classList.remove("hidden");
  renderSchemeCards();
});

els.playAgainBtn.addEventListener("click", () => {
  els.summaryModal.classList.add("hidden");
  els.arenaMain.classList.add("hidden");
  els.setupPanel.classList.remove("hidden");
  renderSchemeCards();
});

els.closeSummaryBtn.addEventListener("click", () => {
  els.summaryModal.classList.add("hidden");
});

function getDefaultStartingBid(budget) {
  if (budget <= 50) return 2;
  if (budget <= 200) return 5;
  return 10;
}

document.querySelectorAll(".leader-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.leadingPlayer = btn.dataset.leader;
    updateBidUI();
  });
});

document.querySelectorAll(".inc-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.currentBid += parseInt(btn.dataset.add, 10);
    els.exactBidInput.value = state.currentBid;
    updateBidUI();
  });
});

els.exactBidInput.addEventListener("input", () => {
  const val = parseInt(els.exactBidInput.value, 10);
  if (!isNaN(val) && val >= 0) {
    state.currentBid = val;
    updateBidUI();
  }
});

els.sellToP1Btn.addEventListener("click", () => handleSale("p1"));
els.sellToP2Btn.addEventListener("click", () => handleSale("p2"));

els.skipItemBtn.addEventListener("click", () => {
  if (state.currentIndex >= state.revealedDeck.length) return;
  state.history.push({
    index: state.currentIndex,
    item: state.revealedDeck[state.currentIndex],
    status: "skip",
    price: 0
  });
  advanceLot();
});

els.undoLastBtn.addEventListener("click", () => {
  if (state.history.length === 0) return;
  const last = state.history.pop();
  if (last.status === "p1") state.p1Balance += last.price;
  if (last.status === "p2") state.p2Balance += last.price;

  if (last.index === state.revealedDeck.length - 1) {
    const popped = state.revealedDeck.pop();
    if (popped) {
      state.seenKeys.delete(popped.uniqueKey);
      state.pool.push(popped);
    }
  }

  state.currentIndex = last.index;
  state.currentBid = last.price > 0 ? last.price : getDefaultStartingBid(state.startingBudget);
  els.exactBidInput.value = state.currentBid;
  els.summaryModal.classList.add("hidden");
  renderAll();
});

document.querySelectorAll(".tab-btn").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const target = tab.dataset.tab;
    document.getElementById("ledgerTab").classList.toggle("hidden", target !== "ledgerTab");
    document.getElementById("queueTab").classList.toggle("hidden", target !== "queueTab");
  });
});

function handleSale(playerKey) {
  if (state.currentIndex >= state.revealedDeck.length) return;
  const price = state.currentBid;
  const avail = playerKey === "p1" ? state.p1Balance : state.p2Balance;
  if (price > avail) return;

  if (playerKey === "p1") state.p1Balance -= price;
  else state.p2Balance -= price;

  state.history.push({
    index: state.currentIndex,
    item: state.revealedDeck[state.currentIndex],
    status: playerKey,
    price
  });

  advanceLot();
}

function advanceLot() {
  state.currentIndex += 1;
  state.currentBid = getDefaultStartingBid(state.startingBudget);
  els.exactBidInput.value = "";

  if (state.currentIndex < state.totalRoundSlots) {
    drawNextBlindUniqueItem();
    renderAll();
  } else {
    renderAll();
    openSummaryModal();
  }
}

function renderAll() {
  renderScoreboards();
  renderStage();
  renderLedger();
  renderQueue();
}

function renderScoreboards() {
  els.p1NameDisplay.textContent = state.p1Name;
  els.p2NameDisplay.textContent = state.p2Name;
  els.leadP1Btn.textContent = state.p1Name;
  els.leadP2Btn.textContent = state.p2Name;
  els.sellP1Label.textContent = state.p1Name;
  els.sellP2Label.textContent = state.p2Name;

  const p1Spent = state.startingBudget - state.p1Balance;
  const p2Spent = state.startingBudget - state.p2Balance;

  els.p1Balance.textContent = formatINR(state.p1Balance);
  els.p2Balance.textContent = formatINR(state.p2Balance);
  els.p1Spent.textContent = formatINR(p1Spent);
  els.p2Spent.textContent = formatINR(p2Spent);

  els.p1Progress.style.width = Math.max(0, Math.min(100, (state.p1Balance / state.startingBudget) * 100)) + "%";
  els.p2Progress.style.width = Math.max(0, Math.min(100, (state.p2Balance / state.startingBudget) * 100)) + "%";

  const p1Wins = state.history.filter((h) => h.status === "p1");
  const p2Wins = state.history.filter((h) => h.status === "p2");
  const skips = state.history.filter((h) => h.status === "skip");

  els.p1WonCount.textContent = p1Wins.length;
  els.p2WonCount.textContent = p2Wins.length;

  els.p1WonList.innerHTML = p1Wins.length
    ? p1Wins.map((w) => `<span class="won-pill">${w.item.name} (${formatINR(w.price)})</span>`).join("")
    : `<span class="empty-hint">No items won yet</span>`;

  els.p2WonList.innerHTML = p2Wins.length
    ? p2Wins.map((w) => `<span class="won-pill">${w.item.name} (${formatINR(w.price)})</span>`).join("")
    : `<span class="empty-hint">No items won yet</span>`;

  const selectedSchemeNames = CHALLENGE_SCHEMES
    .filter((s) => (state.quotas[s.id] || 0) > 0)
    .map((s) => s.title);

  els.activeChallengeBadge.textContent =
    selectedSchemeNames.length === 1 ? selectedSchemeNames[0] : `${selectedSchemeNames.length} Schemes Mix`;
  els.totalLotNum.textContent = state.totalRoundSlots;
  els.currentLotNum.textContent = Math.min(state.currentIndex + 1, state.totalRoundSlots);
  els.soldCount.textContent = p1Wins.length + p2Wins.length;
  els.skippedCount.textContent = skips.length;
}

function renderStage() {
  const isFinished = state.currentIndex >= state.totalRoundSlots || !state.revealedDeck[state.currentIndex];
  if (isFinished) {
    els.itemSchemeBadge.textContent = "ROUND OVER";
    els.itemTagBadge.textContent = "COMPLETE";
    els.itemRarityBadge.textContent = "ALL UNIQUE ITEMS DONE";
    els.itemEmblem.textContent = "END";
    els.itemTitle.textContent = "All Round Items Auctioned!";
    els.itemDesc.textContent = "Open the final summary or use Undo Last to adjust the previous gavel drop.";
    els.sellToP1Btn.disabled = true;
    els.sellToP2Btn.disabled = true;
    els.skipItemBtn.disabled = true;
    return;
  }

  const item = state.revealedDeck[state.currentIndex];
  els.itemSchemeBadge.textContent = item.schemeTitle;
  els.itemTagBadge.textContent = item.tag;
  els.itemRarityBadge.textContent = item.rarity;
  els.itemEmblem.textContent = String(state.currentIndex + 1).padStart(2, "0");
  els.itemTitle.textContent = item.name;
  els.itemDesc.textContent = item.desc;
  els.skipItemBtn.disabled = false;
  updateBidUI();
}

function updateBidUI() {
  const bid = state.currentBid;
  els.currentBidDisplay.textContent = formatINR(bid);
  els.sellP1Price.textContent = formatINR(bid);
  els.sellP2Price.textContent = formatINR(bid);

  els.leadP1Btn.classList.toggle("active", state.leadingPlayer === "p1");
  els.leadP2Btn.classList.toggle("active", state.leadingPlayer === "p2");
  els.p1Card.classList.toggle("leading", state.leadingPlayer === "p1");
  els.p2Card.classList.toggle("leading", state.leadingPlayer === "p2");

  const finished = state.currentIndex >= state.totalRoundSlots;
  els.sellToP1Btn.disabled = bid > state.p1Balance || finished;
  els.sellToP2Btn.disabled = bid > state.p2Balance || finished;

  const leaderBalance = state.leadingPlayer === "p1" ? state.p1Balance : state.p2Balance;
  const leaderName = state.leadingPlayer === "p1" ? state.p1Name : state.p2Name;

  if (bid > leaderBalance) {
    els.bidWarning.textContent = `${leaderName} only has ${formatINR(leaderBalance)} left! Lower the bid or switch bidder.`;
    els.bidWarning.classList.remove("hidden");
  } else {
    els.bidWarning.classList.add("hidden");
  }
}

function renderLedger() {
  els.undoLastBtn.disabled = state.history.length === 0;
  if (state.history.length === 0) {
    els.ledgerList.innerHTML = `<div class="empty-ledger">No items auctioned yet. Announce the first item out loud and hammer down the final price!</div>`;
    return;
  }

  els.ledgerList.innerHTML = [...state.history]
    .reverse()
    .map((entry) => {
      if (entry.status === "skip") {
        return `
          <div class="ledger-item">
            <div class="li-main">
              <strong>#${entry.index + 1} ${entry.item.name}</strong>
              <span>${entry.item.schemeTitle} • No Bid / Skipped</span>
            </div>
            <div class="li-price">SKIPPED</div>
          </div>
        `;
      }
      const winner = entry.status === "p1" ? state.p1Name : state.p2Name;
      const cls = entry.status === "p1" ? "sold-p1" : "sold-p2";
      return `
        <div class="ledger-item ${cls}">
          <div class="li-main">
            <strong>#${entry.index + 1} ${entry.item.name}</strong>
            <span>${entry.item.schemeTitle} • Sold to ${winner}</span>
          </div>
          <div class="li-price">${formatINR(entry.price)}</div>
        </div>
      `;
    })
    .join("");
}

function renderQueue() {
  els.queueCount.textContent = state.totalRoundSlots;
  const rows = [];

  for (let idx = 0; idx < state.totalRoundSlots; idx++) {
    const record = state.history.find((h) => h.index === idx);
    const revealedItem = state.revealedDeck[idx];

    if (record) {
      const statusText = record.status === "skip" ? "SKIPPED" : `SOLD ${formatINR(record.price)}`;
      rows.push(`
        <div class="queue-item done">
          <span><strong>#${idx + 1}</strong> ${revealedItem.name}</span>
          <span style="font-family:var(--font-mono);font-size:0.72rem;">${statusText}</span>
        </div>
      `);
    } else if (idx === state.currentIndex && revealedItem) {
      rows.push(`
        <div class="queue-item current">
          <span><strong>#${idx + 1}</strong> ${revealedItem.name}</span>
          <span style="font-family:var(--font-mono);font-size:0.72rem;">LIVE NOW</span>
        </div>
      `);
    } else {
      rows.push(`
        <div class="queue-item sealed">
          <span><strong>#${idx + 1}</strong> ??? (Unseen Random Draw)</span>
          <span style="font-family:var(--font-mono);font-size:0.72rem;">HIDDEN</span>
        </div>
      `);
    }
  }

  els.queueList.innerHTML = rows.join("");
}

function openSummaryModal() {
  const p1Wins = state.history.filter((h) => h.status === "p1");
  const p2Wins = state.history.filter((h) => h.status === "p2");
  const skips = state.history.filter((h) => h.status === "skip");

  els.summaryTitle.textContent = "Round Complete — Final Comparison";
  els.sumP1Name.textContent = state.p1Name;
  els.sumP2Name.textContent = state.p2Name;
  els.sumP1Spent.textContent = formatINR(state.startingBudget - state.p1Balance);
  els.sumP2Spent.textContent = formatINR(state.startingBudget - state.p2Balance);
  els.sumP1Left.textContent = formatINR(state.p1Balance);
  els.sumP2Left.textContent = formatINR(state.p2Balance);

  els.sumP1Items.innerHTML = p1Wins.length
    ? p1Wins.map((w) => `<li><span>${w.item.name}</span><strong>${formatINR(w.price)}</strong></li>`).join("")
    : `<li><span>No items bought</span><strong>₹0</strong></li>`;

  els.sumP2Items.innerHTML = p2Wins.length
    ? p2Wins.map((w) => `<li><span>${w.item.name}</span><strong>${formatINR(w.price)}</strong></li>`).join("")
    : `<li><span>No items bought</span><strong>₹0</strong></li>`;

  els.sumSkippedCount.textContent = skips.length;
  els.summaryModal.classList.remove("hidden");
}

renderSchemeCards();


/* =========================================================
   Hub Controller + Secret Number Duel + Bomb Chip + Code Breaker
   ========================================================= */
(function initPartyHub() {
  const hubState = {
    activeMode: "auction", // "auction" | "number-duel" | "bomb-chip" | "code-breaker"
    seriesFormat: "free", // "free" | "bo3" | "bo5"
    seriesWins: { p1: 0, p2: 0 },
    privacyEnabled: true,
    sfxEnabled: true
  };

  let audioCtx = null;
  function playTone(freq, duration = 0.12, type = "sine", gainVal = 0.08) {
    if (!hubState.sfxEnabled) return;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {}
  }

  function playBoom() {
    playTone(110, 0.24, "sawtooth", 0.14);
    setTimeout(() => playTone(65, 0.3, "square", 0.12), 70);
  }

  function playWinFanfare() {
    playTone(523.25, 0.12, "triangle", 0.1);
    setTimeout(() => playTone(659.25, 0.12, "triangle", 0.1), 110);
    setTimeout(() => playTone(783.99, 0.24, "triangle", 0.12), 220);
  }

  function getPlayerName(pKey) {
    if (pKey === "p1") {
      return (els.p1NameInput && els.p1NameInput.value.trim()) || state.p1Name || "Player 1";
    }
    return (els.p2NameInput && els.p2NameInput.value.trim()) || state.p2Name || "Player 2";
  }

  function getSeriesTargetWins() {
    if (hubState.seriesFormat === "bo3") return 2;
    if (hubState.seriesFormat === "bo5") return 3;
    return null;
  }

  function recordSeriesWin(winnerKey) {
    if (!winnerKey) return;
    playWinFanfare();
    hubState.seriesWins[winnerKey] += 1;
    renderHubScoreboard();
  }

  function renderHubScoreboard() {
    const p1 = getPlayerName("p1");
    const p2 = getPlayerName("p2");
    const target = getSeriesTargetWins();
    const s1 = hubState.seriesWins.p1;
    const s2 = hubState.seriesWins.p2;

    const l1 = document.getElementById("hubP1ScoreLabel");
    const l2 = document.getElementById("hubP2ScoreLabel");
    if (l1) l1.innerHTML = `${p1}: <strong>${s1}</strong>${target ? `/${target}` : ""}`;
    if (l2) l2.innerHTML = `${p2}: <strong>${s2}</strong>${target ? `/${target}` : ""}`;

    if (target && (s1 >= target || s2 >= target)) {
      const champ = s1 >= target ? p1 : p2;
      const bannerIds = ["ndBanner", "bcBanner", "cbBanner"];
      bannerIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = `🏆 SERIES CHAMPION: ${champ} (${s1} – ${s2})! Click "Reset Series" to start a new series.`;
      });
    }
  }

  const curtainEl = document.getElementById("privacyCurtain");
  const curtainTitleEl = document.getElementById("curtainTitle");
  const curtainMsgEl = document.getElementById("curtainMessage");
  const revealCurtainBtn = document.getElementById("revealCurtainBtn");

  function showPrivacyCurtain(title, message) {
    if (!hubState.privacyEnabled || !curtainEl) return;
    curtainTitleEl.textContent = title || "Pass Device Over";
    curtainMsgEl.textContent = message || "Keep secret inputs and turns hidden.";
    curtainEl.classList.remove("hidden");
  }

  if (revealCurtainBtn) {
    revealCurtainBtn.addEventListener("click", () => {
      playTone(600, 0.08, "sine", 0.07);
      curtainEl.classList.add("hidden");
    });
  }

  function switchMode(mode) {
    hubState.activeMode = mode;
    playTone(480, 0.07, "sine", 0.06);

    document.querySelectorAll(".mode-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });

    const partySection = document.getElementById("partyModesSection");
    const ndView = document.getElementById("numberDuelView");
    const bcView = document.getElementById("bombChipView");
    const cbView = document.getElementById("codeBreakerView");

    if (mode === "auction") {
      partySection.classList.add("hidden");
      ndView.classList.add("hidden");
      bcView.classList.add("hidden");
      cbView.classList.add("hidden");
      const isAuctionStarted = !els.arenaMain.classList.contains("hidden");
      els.setupPanel.classList.toggle("hidden", isAuctionStarted);
      els.arenaMain.classList.toggle("hidden", !isAuctionStarted);
    } else {
      els.setupPanel.classList.add("hidden");
      els.arenaMain.classList.add("hidden");
      partySection.classList.remove("hidden");
      ndView.classList.toggle("hidden", mode !== "number-duel");
      bcView.classList.toggle("hidden", mode !== "bomb-chip");
      cbView.classList.toggle("hidden", mode !== "code-breaker");

      if (mode === "number-duel") renderNumberDuel();
      if (mode === "bomb-chip") renderBombChip();
      if (mode === "code-breaker") renderCodeBreaker();
    }
    renderHubScoreboard();
  }

  document.querySelectorAll(".mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchMode(btn.dataset.mode));
  });

  const seriesSelect = document.getElementById("seriesFormatSelect");
  if (seriesSelect) {
    seriesSelect.addEventListener("change", () => {
      hubState.seriesFormat = seriesSelect.value;
      renderHubScoreboard();
    });
  }

  const resetSeriesBtn = document.getElementById("resetSeriesBtn");
  if (resetSeriesBtn) {
    resetSeriesBtn.addEventListener("click", () => {
      hubState.seriesWins = { p1: 0, p2: 0 };
      playTone(360, 0.1, "sine", 0.07);
      renderHubScoreboard();
    });
  }

  const privacyToggleBtn = document.getElementById("privacyToggleBtn");
  if (privacyToggleBtn) {
    privacyToggleBtn.addEventListener("click", () => {
      hubState.privacyEnabled = !hubState.privacyEnabled;
      privacyToggleBtn.textContent = `Privacy Curtain: ${hubState.privacyEnabled ? "ON" : "OFF"}`;
      privacyToggleBtn.classList.toggle("active-toggle", hubState.privacyEnabled);
    });
  }

  const soundToggleBtn = document.getElementById("soundToggleBtn");
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      hubState.sfxEnabled = !hubState.sfxEnabled;
      soundToggleBtn.textContent = `SFX: ${hubState.sfxEnabled ? "ON" : "OFF"}`;
      soundToggleBtn.classList.toggle("active-toggle", hubState.sfxEnabled);
      if (hubState.sfxEnabled) playTone(587.33, 0.09, "sine", 0.08);
    });
  }

  /* =======================================================
     MODE 2: SECRET NUMBER DUEL
     ======================================================= */
  const ndState = {
    maxRange: 10000,
    phase: "setup-p1", // "setup-p1" | "setup-p2" | "playing" | "finished"
    secrets: { p1: null, p2: null },
    turn: "p1",
    bounds: {
      p1: { min: 1, max: 10000 },
      p2: { min: 1, max: 10000 }
    },
    radarUsed: { p1: false, p2: false },
    shieldArmed: { p1: false, p2: false },
    shieldUsed: { p1: false, p2: false },
    pendingShieldDisclosure: { p1: false, p2: false },
    radarOpen: false,
    rows: [],
    winner: null
  };

  function resetNumberDuel() {
    const sel = document.getElementById("ndRangeSelect");
    const maxR = sel ? parseInt(sel.value, 10) || 10000 : 10000;
    ndState.maxRange = maxR;
    ndState.phase = "setup-p1";
    ndState.secrets = { p1: null, p2: null };
    ndState.turn = "p1";
    ndState.bounds = {
      p1: { min: 1, max: maxR },
      p2: { min: 1, max: maxR }
    };
    ndState.radarUsed = { p1: false, p2: false };
    ndState.shieldArmed = { p1: false, p2: false };
    ndState.shieldUsed = { p1: false, p2: false };
    ndState.pendingShieldDisclosure = { p1: false, p2: false };
    ndState.radarOpen = false;
    ndState.rows = [];
    ndState.winner = null;

    const secretInput = document.getElementById("ndSecretInput");
    const guessInput = document.getElementById("ndGuessInput");
    if (secretInput) { secretInput.value = ""; secretInput.type = "password"; }
    if (guessInput) { guessInput.value = ""; guessInput.max = String(maxR); }
    document.getElementById("ndSetupError").classList.add("hidden");
    document.getElementById("ndPlayError").classList.add("hidden");
    document.getElementById("ndRadarPanel").classList.add("hidden");
    document.getElementById("ndWinnerBox").classList.add("hidden");
    renderNumberDuel();
  }

  function getTemperatureBadge(diff) {
    if (diff <= 50) return "🔥 Scorching";
    if (diff <= 500) return "☀️ Warm";
    if (diff <= 2000) return "❄️ Cool";
    return "🧊 Freezing";
  }

  function evaluateRadarQuestion(secretNum, qKey) {
    const digits = String(secretNum).split("").map(Number);
    const digitSum = digits.reduce((a, b) => a + b, 0);
    switch (qKey) {
      case "even": return { q: "Is it EVEN?", ans: secretNum % 2 === 0 ? "YES (Even)" : "NO (Odd)" };
      case "odd": return { q: "Is it ODD?", ans: secretNum % 2 !== 0 ? "YES (Odd)" : "NO (Even)" };
      case "div5": return { q: "Divisible by 5?", ans: secretNum % 5 === 0 ? "YES" : "NO" };
      case "div10": return { q: "Divisible by 10?", ans: secretNum % 10 === 0 ? "YES" : "NO" };
      case "ends6": return { q: "Ends with digit 6?", ans: secretNum % 10 === 6 ? "YES" : "NO" };
      case "digitsum_even": return { q: "Digit sum EVEN?", ans: digitSum % 2 === 0 ? "YES (Even)" : "NO (Odd)" };
      default: return { q: "Scan", ans: "—" };
    }
  }

  function renderNumberDuel() {
    const p1 = getPlayerName("p1");
    const p2 = getPlayerName("p2");
    const setupBox = document.getElementById("ndSetupBox");
    const playBox = document.getElementById("ndPlayBox");
    const banner = document.getElementById("ndBanner");

    if (ndState.phase === "setup-p1" || ndState.phase === "setup-p2") {
      setupBox.classList.remove("hidden");
      playBox.classList.add("hidden");
      const setterKey = ndState.phase === "setup-p1" ? "p1" : "p2";
      const setterName = setterKey === "p1" ? p1 : p2;
      const otherName = setterKey === "p1" ? p2 : p1;
      document.getElementById("ndSetupTitle").textContent = `${setterName}: Lock In Secret Number`;
      document.getElementById("ndSetupHint").textContent = `Pick a secret number from 1 to ${ndState.maxRange.toLocaleString()}. ${otherName}, look away! Never disclosed until an exact match.`;
      banner.textContent = `Secret Setup: ${setterName} is choosing a secret number (1 – ${ndState.maxRange.toLocaleString()}).`;
    } else {
      setupBox.classList.add("hidden");
      playBox.classList.remove("hidden");
      const activeKey = ndState.turn;
      const targetKey = activeKey === "p1" ? "p2" : "p1";
      const activeName = activeKey === "p1" ? p1 : p2;
      const targetName = targetKey === "p1" ? p1 : p2;
      const b = ndState.bounds[activeKey];

      document.getElementById("ndTurnHeading").textContent = `${activeName}'s Turn to Guess`;
      document.getElementById("ndTargetLabel").textContent = `${targetName}'s`;
      document.getElementById("ndCurrentRangeDisplay").textContent = `${b.min.toLocaleString()} – ${b.max.toLocaleString()}`;

      const radarBtn = document.getElementById("ndRadarBtn");
      const shieldBtn = document.getElementById("ndShieldBtn");
      radarBtn.disabled = ndState.radarUsed[activeKey] || ndState.phase === "finished";
      shieldBtn.disabled = ndState.shieldUsed[activeKey] || ndState.shieldArmed[activeKey] || ndState.phase === "finished";

      document.getElementById("ndRadarStatusP1").textContent = `${p1}: ${ndState.radarUsed.p1 ? "Used" : "Ready"}`;
      document.getElementById("ndRadarStatusP2").textContent = `${p2}: ${ndState.radarUsed.p2 ? "Used" : "Ready"}`;
      document.getElementById("ndShieldStatusP1").textContent = `${p1}: ${ndState.shieldArmed.p1 ? "ARMED" : ndState.shieldUsed.p1 ? "Used" : "Ready"}`;
      document.getElementById("ndShieldStatusP2").textContent = `${p2}: ${ndState.shieldArmed.p2 ? "ARMED" : ndState.shieldUsed.p2 ? "Used" : "Ready"}`;

      if (ndState.phase === "finished") {
        const winName = ndState.winner === "p1" ? p1 : p2;
        banner.textContent = `🎯 ${winName} guessed the exact number and won the duel!`;
        document.getElementById("ndWinnerBox").classList.remove("hidden");
        document.getElementById("ndWinnerText").textContent = `🏆 Winner: ${winName}!`;
        document.getElementById("ndRevealSecretsText").textContent = `Revealed Secrets — ${p1}: ${ndState.secrets.p1} | ${p2}: ${ndState.secrets.p2}`;
      } else {
        const disclosureNote = ndState.pendingShieldDisclosure[activeKey]
          ? " ⚠️ BLUFF SHIELD DISCLOSURE: Your opponent used their 1-time Bluff Shield on your previous guess!"
          : "";
        banner.textContent = `${activeName} is guessing ${targetName}'s secret number.${disclosureNote}`;
      }
    }

    const tbody = document.getElementById("ndGridBody");
    if (ndState.rows.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">No moves yet. Make the first guess!</td></tr>`;
    } else {
      tbody.innerHTML = [...ndState.rows].reverse().map((r, idx) => `
        <tr>
          <td>${ndState.rows.length - idx}</td>
          <td><strong>${r.guesser}</strong></td>
          <td>${r.actionText}</td>
          <td>${r.clueText}</td>
          <td>${r.tempText}</td>
          <td>${r.rangeText}</td>
        </tr>
      `).join("");
    }
  }

  function advanceNumberDuelTurn() {
    const nextTurn = ndState.turn === "p1" ? "p2" : "p1";
    ndState.turn = nextTurn;
    ndState.radarOpen = false;
    document.getElementById("ndRadarPanel").classList.add("hidden");
    document.getElementById("ndGuessInput").value = "";
    renderNumberDuel();
    if (ndState.phase === "playing") {
      showPrivacyCurtain(`Pass to ${getPlayerName(nextTurn)}`, `${getPlayerName(nextTurn)}'s turn to guess in Secret Number Duel.`);
    }
  }

  const ndRangeSelect = document.getElementById("ndRangeSelect");
  if (ndRangeSelect) ndRangeSelect.addEventListener("change", resetNumberDuel);

  const ndRestartBtn = document.getElementById("ndRestartBtn");
  if (ndRestartBtn) ndRestartBtn.addEventListener("click", resetNumberDuel);

  const ndPlayAgainBtn = document.getElementById("ndPlayAgainBtn");
  if (ndPlayAgainBtn) ndPlayAgainBtn.addEventListener("click", resetNumberDuel);

  const ndPeekBtn = document.getElementById("ndPeekBtn");
  const ndSecretInput = document.getElementById("ndSecretInput");
  if (ndPeekBtn && ndSecretInput) {
    const showSecret = () => { ndSecretInput.type = "number"; };
    const hideSecret = () => { ndSecretInput.type = "password"; };
    ndPeekBtn.addEventListener("mousedown", showSecret);
    ndPeekBtn.addEventListener("mouseup", hideSecret);
    ndPeekBtn.addEventListener("mouseleave", hideSecret);
    ndPeekBtn.addEventListener("touchstart", (e) => { e.preventDefault(); showSecret(); });
    ndPeekBtn.addEventListener("touchend", hideSecret);
  }

  const ndRandomBtn = document.getElementById("ndRandomBtn");
  if (ndRandomBtn) {
    ndRandomBtn.addEventListener("click", () => {
      const rnd = Math.floor(Math.random() * ndState.maxRange) + 1;
      ndSecretInput.type = "number";
      ndSecretInput.value = String(rnd);
      playTone(540, 0.07, "sine", 0.06);
    });
  }

  const ndLockBtn = document.getElementById("ndLockBtn");
  if (ndLockBtn) {
    ndLockBtn.addEventListener("click", () => {
      const val = parseInt(ndSecretInput.value, 10);
      const errEl = document.getElementById("ndSetupError");
      if (isNaN(val) || val < 1 || val > ndState.maxRange) {
        errEl.textContent = `Enter a valid secret number between 1 and ${ndState.maxRange.toLocaleString()}.`;
        errEl.classList.remove("hidden");
        return;
      }
      errEl.classList.add("hidden");
      playTone(660, 0.1, "triangle", 0.08);
      ndSecretInput.value = "";
      ndSecretInput.type = "password";

      if (ndState.phase === "setup-p1") {
        ndState.secrets.p1 = val;
        ndState.phase = "setup-p2";
        renderNumberDuel();
        showPrivacyCurtain(`Pass to ${getPlayerName("p2")}`, `${getPlayerName("p2")} must now lock in a secret number while ${getPlayerName("p1")} looks away.`);
      } else if (ndState.phase === "setup-p2") {
        ndState.secrets.p2 = val;
        ndState.phase = "playing";
        ndState.turn = "p1";
        renderNumberDuel();
        showPrivacyCurtain(`Pass to ${getPlayerName("p1")}`, `Both secrets are locked! ${getPlayerName("p1")} makes the first guess.`);
      }
    });
  }

  const ndGuessBtn = document.getElementById("ndGuessBtn");
  if (ndGuessBtn) {
    ndGuessBtn.addEventListener("click", () => {
      if (ndState.phase !== "playing") return;
      const guessInput = document.getElementById("ndGuessInput");
      const errEl = document.getElementById("ndPlayError");
      const guess = parseInt(guessInput.value, 10);

      if (isNaN(guess) || guess < 1 || guess > ndState.maxRange) {
        errEl.textContent = `Please enter a guess between 1 and ${ndState.maxRange.toLocaleString()}.`;
        errEl.classList.remove("hidden");
        return;
      }
      errEl.classList.add("hidden");

      const guesserKey = ndState.turn;
      const defenderKey = guesserKey === "p1" ? "p2" : "p1";
      const guesserName = getPlayerName(guesserKey);
      const secretVal = ndState.secrets[defenderKey];
      const b = ndState.bounds[guesserKey];

      if (ndState.pendingShieldDisclosure[guesserKey]) {
        ndState.pendingShieldDisclosure[guesserKey] = false;
      }

      if (guess === secretVal) {
        ndState.phase = "finished";
        ndState.winner = guesserKey;
        ndState.rows.push({
          guesser: guesserName,
          actionText: `Guess: ${guess.toLocaleString()}`,
          clueText: "🎯 EXACT HIT — WINS!",
          tempText: "🔥 Exact",
          rangeText: `${guess.toLocaleString()} – ${guess.toLocaleString()}`
        });
        recordSeriesWin(guesserKey);
        renderNumberDuel();
        return;
      }

      let trueClue = guess < secretVal ? "HIGHER" : "LOWER";
      let reportedClue = trueClue;
      let bluffNote = "";

      if (ndState.shieldArmed[defenderKey]) {
        ndState.shieldArmed[defenderKey] = false;
        ndState.shieldUsed[defenderKey] = true;
        ndState.pendingShieldDisclosure[guesserKey] = true;
        reportedClue = trueClue === "HIGHER" ? "LOWER" : "HIGHER";
        bluffNote = " (Bluff Shield active)";
      }

      if (reportedClue === "HIGHER") {
        b.min = Math.max(b.min, guess + 1);
      } else {
        b.max = Math.min(b.max, guess - 1);
      }

      const diff = Math.abs(secretVal - guess);
      const tempText = getTemperatureBadge(diff);
      const clueText = reportedClue === "HIGHER" ? `⬆️ Higher${bluffNote}` : `⬇️ Lower${bluffNote}`;

      playTone(reportedClue === "HIGHER" ? 520 : 410, 0.1, "sine", 0.08);
      ndState.rows.push({
        guesser: guesserName,
        actionText: `Guess: ${guess.toLocaleString()}`,
        clueText,
        tempText,
        rangeText: `${b.min.toLocaleString()} – ${b.max.toLocaleString()}`
      });

      advanceNumberDuelTurn();
    });
  }

  const ndRadarBtn = document.getElementById("ndRadarBtn");
  if (ndRadarBtn) {
    ndRadarBtn.addEventListener("click", () => {
      if (ndState.phase !== "playing" || ndState.radarUsed[ndState.turn]) return;
      ndState.radarOpen = !ndState.radarOpen;
      document.getElementById("ndRadarPanel").classList.toggle("hidden", !ndState.radarOpen);
    });
  }

  const ndAskRadarBtn = document.getElementById("ndAskRadarBtn");
  if (ndAskRadarBtn) {
    ndAskRadarBtn.addEventListener("click", () => {
      if (ndState.phase !== "playing" || ndState.radarUsed[ndState.turn]) return;
      const guesserKey = ndState.turn;
      const defenderKey = guesserKey === "p1" ? "p2" : "p1";
      const qKey = document.getElementById("ndRadarQuestionSelect").value;
      const res = evaluateRadarQuestion(ndState.secrets[defenderKey], qKey);
      const b = ndState.bounds[guesserKey];

      ndState.radarUsed[guesserKey] = true;
      playTone(740, 0.12, "sine", 0.08);
      ndState.rows.push({
        guesser: getPlayerName(guesserKey),
        actionText: `📡 Radar: ${res.q}`,
        clueText: `Answer: ${res.ans}`,
        tempText: "Radar Scan",
        rangeText: `${b.min.toLocaleString()} – ${b.max.toLocaleString()}`
      });
      advanceNumberDuelTurn();
    });
  }

  const ndShieldBtn = document.getElementById("ndShieldBtn");
  if (ndShieldBtn) {
    ndShieldBtn.addEventListener("click", () => {
      if (ndState.phase !== "playing") return;
      const activeKey = ndState.turn;
      if (ndState.shieldUsed[activeKey] || ndState.shieldArmed[activeKey]) return;
      ndState.shieldArmed[activeKey] = true;
      playTone(620, 0.09, "triangle", 0.07);
      renderNumberDuel();
    });
  }

  /* =======================================================
     MODE 3: BOMB CHIP (3x3 GRID)
     ======================================================= */
  const bcState = {
    phase: "setup-p1", // "setup-p1" | "setup-p2" | "playing" | "finished"
    setupSelection: [],
    bombs: { p1: [], p2: [] }, // bomb indices on each player's own 3x3 board
    flipped: { p1: [], p2: [] }, // indices on p1's board flipped by p2; indices on p2's board flipped by p1
    hitsTaken: { p1: 0, p2: 0 }, // how many bombs p1 has blown on p2's board
    safeFlipped: { p1: 0, p2: 0 }, // how many safe chips p1 has flipped on p2's board
    turn: "p1", // whose turn it is to flip on opponent's grid
    radarPingActive: false,
    radarPingUsed: { p1: false, p2: false },
    radarScanIndex: null,
    radarScanIsBomb: null,
    swapTrapOpen: false,
    swapTrapUsed: { p1: false, p2: false },
    swapPickA: null,
    swapPickB: null,
    winner: null,
    logs: []
  };

  function pushBcLog(msg) {
    bcState.logs.unshift(msg);
  }

  function resetBombChip() {
    bcState.phase = "setup-p1";
    bcState.setupSelection = [];
    bcState.bombs = { p1: [], p2: [] };
    bcState.flipped = { p1: [], p2: [] };
    bcState.hitsTaken = { p1: 0, p2: 0 };
    bcState.safeFlipped = { p1: 0, p2: 0 };
    bcState.turn = "p1";
    bcState.radarPingActive = false;
    bcState.radarPingUsed = { p1: false, p2: false };
    bcState.radarScanIndex = null;
    bcState.radarScanIsBomb = null;
    bcState.swapTrapOpen = false;
    bcState.swapTrapUsed = { p1: false, p2: false };
    bcState.swapPickA = null;
    bcState.swapPickB = null;
    bcState.winner = null;
    bcState.logs = [];

    document.getElementById("bcSetupError").classList.add("hidden");
    document.getElementById("bcWinnerBox").classList.add("hidden");
    document.getElementById("bcSwapPanel").classList.add("hidden");
    renderBombChip();
  }

  function renderBombChip() {
    const p1 = getPlayerName("p1");
    const p2 = getPlayerName("p2");
    const setupBox = document.getElementById("bcSetupBox");
    const playBox = document.getElementById("bcPlayBox");
    const banner = document.getElementById("bcBanner");

    if (bcState.phase === "setup-p1" || bcState.phase === "setup-p2") {
      setupBox.classList.remove("hidden");
      playBox.classList.add("hidden");
      const setterKey = bcState.phase === "setup-p1" ? "p1" : "p2";
      const setterName = setterKey === "p1" ? p1 : p2;
      const otherName = setterKey === "p1" ? p2 : p1;

      document.getElementById("bcSetupTitle").textContent = `${setterName}: Choose 3 Bombs on Your 3×3 Grid`;
      document.getElementById("bcSelectedCount").textContent = String(bcState.setupSelection.length);
      document.getElementById("bcLockBombsBtn").disabled = bcState.setupSelection.length !== 3;
      banner.textContent = `Secret Bomb Setup: ${setterName} is choosing 3 hidden bombs while ${otherName} looks away.`;

      const setupGrid = document.getElementById("bcSetupGrid");
      setupGrid.innerHTML = "";
      for (let i = 0; i < 9; i++) {
        const isArmed = bcState.setupSelection.includes(i);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `chip-tile ${isArmed ? "armed-setup" : ""}`;
        btn.innerHTML = `<span>#${i + 1}</span><span>${isArmed ? "💣 BOMB" : "CHIP"}</span>`;
        btn.addEventListener("click", () => {
          const idx = bcState.setupSelection.indexOf(i);
          if (idx >= 0) {
            bcState.setupSelection.splice(idx, 1);
          } else if (bcState.setupSelection.length < 3) {
            bcState.setupSelection.push(i);
          }
          playTone(440, 0.05, "sine", 0.06);
          renderBombChip();
        });
        setupGrid.appendChild(btn);
      }
    } else {
      setupBox.classList.add("hidden");
      playBox.classList.remove("hidden");

      document.getElementById("bcP1Label").textContent = p1;
      document.getElementById("bcP2Label").textContent = p2;
      document.getElementById("bcP1Hits").textContent = String(bcState.hitsTaken.p1);
      document.getElementById("bcP2Hits").textContent = String(bcState.hitsTaken.p2);
      document.getElementById("bcP1Safe").textContent = String(bcState.safeFlipped.p1);
      document.getElementById("bcP2Safe").textContent = String(bcState.safeFlipped.p2);

      const attackerKey = bcState.turn;
      const defenderKey = attackerKey === "p1" ? "p2" : "p1";
      const attackerName = attackerKey === "p1" ? p1 : p2;
      const defenderName = defenderKey === "p1" ? p1 : p2;

      document.getElementById("bcTurnHeading").textContent =
        bcState.phase === "finished"
          ? "Match Complete — Boards Revealed"
          : `${attackerName}'s Turn — Flip a Chip on ${defenderName}'s Grid`;

      document.getElementById("bcRadarPingBtn").disabled = bcState.radarPingUsed[attackerKey] || bcState.phase === "finished";
      document.getElementById("bcSwapTrapBtn").disabled = bcState.swapTrapUsed[attackerKey] || bcState.phase === "finished";

      const hintEl = document.getElementById("bcActionHint");
      if (bcState.radarPingActive) {
        hintEl.textContent = "📡 Radar Ping active: Tap an unflipped chip to scan whether it is Safe or a Bomb!";
      } else {
        hintEl.textContent = "Tap an unflipped chip on your opponent's 3×3 grid to flip it.";
      }

      if (bcState.phase === "finished") {
        const winName = bcState.winner === "p1" ? p1 : p2;
        banner.textContent = `💥 ${winName} wins Bomb Chip!`;
        document.getElementById("bcWinnerBox").classList.remove("hidden");
        document.getElementById("bcWinnerText").textContent = `🏆 Winner: ${winName}!`;
        const p1BombsStr = bcState.bombs.p1.map((x) => `#${x + 1}`).join(", ");
        const p2BombsStr = bcState.bombs.p2.map((x) => `#${x + 1}`).join(", ");
        document.getElementById("bcRevealBoardText").textContent =
          `Bomb Locations — ${p1}'s Bombs: [${p1BombsStr}] | ${p2}'s Bombs: [${p2BombsStr}]`;
      } else {
        banner.textContent = `${attackerName} is flipping chips on ${defenderName}'s 3×3 grid (3 bombs = lose, 6 safe = Clean Sweep win).`;
      }

      const playGrid = document.getElementById("bcPlayGrid");
      playGrid.innerHTML = "";
      const targetBombs = bcState.bombs[defenderKey];
      const targetFlipped = bcState.flipped[attackerKey];

      for (let i = 0; i < 9; i++) {
        const isFlipped = targetFlipped.includes(i);
        const isBomb = targetBombs.includes(i);
        let cls = "chip-tile";
        let label = "CHIP";
        let disabled = bcState.phase === "finished" || isFlipped;

        if (isFlipped) {
          if (isBomb) {
            cls += " bomb-blown";
            label = "💥 BOOM";
          } else {
            cls += " safe-flipped";
            label = "✅ SAFE";
          }
        } else if (bcState.radarScanIndex === i) {
          if (bcState.radarScanIsBomb) {
            cls += " radar-bomb";
            label = "💣 PING";
          } else {
            cls += " radar-safe";
            label = "🛡️ PING";
          }
        }

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = cls;
        btn.disabled = disabled;
        btn.innerHTML = `<span>#${i + 1}</span><span>${label}</span>`;

        btn.addEventListener("click", () => {
          if (bcState.phase !== "playing" || isFlipped) return;

          if (bcState.radarPingActive) {
            bcState.radarPingActive = false;
            bcState.radarPingUsed[attackerKey] = true;
            bcState.radarScanIndex = i;
            bcState.radarScanIsBomb = isBomb;
            playTone(760, 0.12, "sine", 0.08);
            pushBcLog(`📡 ${attackerName} scanned Chip #${i + 1} on ${defenderName}'s grid: ${isBomb ? "BOMB DETECTED (not detonated)" : "SAFE"}.`);
            renderBombChip();
            return;
          }

          bcState.radarScanIndex = null;
          bcState.radarScanIsBomb = null;
          targetFlipped.push(i);

          if (isBomb) {
            bcState.hitsTaken[attackerKey] += 1;
            playBoom();
            pushBcLog(`💥 ${attackerName} flipped Chip #${i + 1} and blew a BOMB! (${bcState.hitsTaken[attackerKey]}/3 bombs)`);

            if (bcState.hitsTaken[attackerKey] >= 3) {
              bcState.phase = "finished";
              bcState.winner = defenderKey;
              pushBcLog(`🏆 ${defenderName} wins because ${attackerName} triggered all 3 bombs!`);
              recordSeriesWin(defenderKey);
              renderBombChip();
              return;
            }
          } else {
            bcState.safeFlipped[attackerKey] += 1;
            playTone(580, 0.09, "triangle", 0.08);
            pushBcLog(`✅ ${attackerName} flipped Chip #${i + 1} safely! (${bcState.safeFlipped[attackerKey]}/6 safe)`);

            if (bcState.safeFlipped[attackerKey] >= 6) {
              bcState.phase = "finished";
              bcState.winner = attackerKey;
              pushBcLog(`✨ CLEAN SWEEP! ${attackerName} flipped all 6 safe chips and won!`);
              recordSeriesWin(attackerKey);
              renderBombChip();
              return;
            }
          }

          const nextTurn = attackerKey === "p1" ? "p2" : "p1";
          bcState.turn = nextTurn;
          renderBombChip();
          showPrivacyCurtain(`Pass to ${getPlayerName(nextTurn)}`, `${getPlayerName(nextTurn)}'s turn in Bomb Chip.`);
        });

        playGrid.appendChild(btn);
      }
    }

    const logEl = document.getElementById("bcLog");
    if (logEl) {
      logEl.innerHTML = bcState.logs.length
        ? bcState.logs.map((l) => `<div>${l}</div>`).join("")
        : `<div class="cap-help">No chips flipped yet.</div>`;
    }
  }

  const bcRandomBombsBtn = document.getElementById("bcRandomBombsBtn");
  if (bcRandomBombsBtn) {
    bcRandomBombsBtn.addEventListener("click", () => {
      const indices = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      bcState.setupSelection = indices.slice(0, 3);
      playTone(520, 0.07, "sine", 0.06);
      renderBombChip();
    });
  }

  const bcLockBombsBtn = document.getElementById("bcLockBombsBtn");
  if (bcLockBombsBtn) {
    bcLockBombsBtn.addEventListener("click", () => {
      const errEl = document.getElementById("bcSetupError");
      if (bcState.setupSelection.length !== 3) {
        errEl.textContent = "Please choose exactly 3 bombs before locking.";
        errEl.classList.remove("hidden");
        return;
      }
      errEl.classList.add("hidden");
      playTone(660, 0.1, "triangle", 0.08);

      if (bcState.phase === "setup-p1") {
        bcState.bombs.p1 = [...bcState.setupSelection];
        bcState.setupSelection = [];
        bcState.phase = "setup-p2";
        renderBombChip();
        showPrivacyCurtain(`Pass to ${getPlayerName("p2")}`, `${getPlayerName("p2")} must now secretly plant 3 bombs while ${getPlayerName("p1")} looks away.`);
      } else if (bcState.phase === "setup-p2") {
        bcState.bombs.p2 = [...bcState.setupSelection];
        bcState.setupSelection = [];
        bcState.phase = "playing";
        bcState.turn = "p1";
        renderBombChip();
        showPrivacyCurtain(`Pass to ${getPlayerName("p1")}`, `Both 3×3 bomb grids are locked! ${getPlayerName("p1")} flips first.`);
      }
    });
  }

  const bcRestartBtn = document.getElementById("bcRestartBtn");
  if (bcRestartBtn) bcRestartBtn.addEventListener("click", resetBombChip);

  const bcPlayAgainBtn = document.getElementById("bcPlayAgainBtn");
  if (bcPlayAgainBtn) bcPlayAgainBtn.addEventListener("click", resetBombChip);

  const bcRadarPingBtn = document.getElementById("bcRadarPingBtn");
  if (bcRadarPingBtn) {
    bcRadarPingBtn.addEventListener("click", () => {
      if (bcState.phase !== "playing" || bcState.radarPingUsed[bcState.turn]) return;
      bcState.radarPingActive = !bcState.radarPingActive;
      renderBombChip();
    });
  }

  const bcSwapTrapBtn = document.getElementById("bcSwapTrapBtn");
  const bcSwapPanel = document.getElementById("bcSwapPanel");
  const bcSwapGrid = document.getElementById("bcSwapGrid");
  const bcConfirmSwapBtn = document.getElementById("bcConfirmSwapBtn");
  const bcCancelSwapBtn = document.getElementById("bcCancelSwapBtn");

  function renderSwapGrid() {
    const ownerKey = bcState.turn;
    const opponentKey = ownerKey === "p1" ? "p2" : "p1";
    const myBombs = bcState.bombs[ownerKey];
    const alreadyFlippedByOpp = bcState.flipped[opponentKey];

    bcSwapGrid.innerHTML = "";
    for (let i = 0; i < 9; i++) {
      const isFlipped = alreadyFlippedByOpp.includes(i);
      const isBomb = myBombs.includes(i);
      const isPicked = bcState.swapPickA === i || bcState.swapPickB === i;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chip-tile ${isPicked ? "swap-picked" : ""}`;
      btn.disabled = isFlipped;
      btn.innerHTML = `<span>#${i + 1}</span><span>${isFlipped ? "USED" : (isBomb ? "💣" : "SAFE")}</span>`;
      btn.addEventListener("click", () => {
        if (isFlipped) return;
        if (bcState.swapPickA === i) {
          bcState.swapPickA = null;
        } else if (bcState.swapPickB === i) {
          bcState.swapPickB = null;
        } else if (bcState.swapPickA === null) {
          bcState.swapPickA = i;
        } else if (bcState.swapPickB === null) {
          bcState.swapPickB = i;
        } else {
          bcState.swapPickB = i;
        }

        const validPair =
          bcState.swapPickA !== null &&
          bcState.swapPickB !== null &&
          bcState.swapPickA !== bcState.swapPickB &&
          (myBombs.includes(bcState.swapPickA) !== myBombs.includes(bcState.swapPickB));

        bcConfirmSwapBtn.disabled = !validPair;
        renderSwapGrid();
      });
      bcSwapGrid.appendChild(btn);
    }
  }

  if (bcSwapTrapBtn) {
    bcSwapTrapBtn.addEventListener("click", () => {
      if (bcState.phase !== "playing" || bcState.swapTrapUsed[bcState.turn]) return;
      bcState.swapTrapOpen = !bcState.swapTrapOpen;
      bcState.swapPickA = null;
      bcState.swapPickB = null;
      bcConfirmSwapBtn.disabled = true;
      bcSwapPanel.classList.toggle("hidden", !bcState.swapTrapOpen);
      if (bcState.swapTrapOpen) renderSwapGrid();
    });
  }

  if (bcConfirmSwapBtn) {
    bcConfirmSwapBtn.addEventListener("click", () => {
      const ownerKey = bcState.turn;
      const a = bcState.swapPickA;
      const b = bcState.swapPickB;
      if (a === null || b === null) return;
      const bombsArr = bcState.bombs[ownerKey];
      const aBomb = bombsArr.includes(a);
      const bBomb = bombsArr.includes(b);
      if (aBomb === bBomb) return;

      if (aBomb) {
        bcState.bombs[ownerKey] = bombsArr.filter((x) => x !== a).concat(b);
      } else {
        bcState.bombs[ownerKey] = bombsArr.filter((x) => x !== b).concat(a);
      }

      bcState.swapTrapUsed[ownerKey] = true;
      bcState.swapTrapOpen = false;
      bcSwapPanel.classList.add("hidden");
      playTone(640, 0.1, "triangle", 0.08);
      pushBcLog(`🔄 ${getPlayerName(ownerKey)} activated Swap Trap on their own grid!`);
      renderBombChip();
    });
  }

  if (bcCancelSwapBtn) {
    bcCancelSwapBtn.addEventListener("click", () => {
      bcState.swapTrapOpen = false;
      bcState.swapPickA = null;
      bcState.swapPickB = null;
      bcSwapPanel.classList.add("hidden");
    });
  }

  /* =======================================================
     MODE 4: CODE BREAKER (4-DIGIT MASTERMIND)
     ======================================================= */
  const cbState = {
    phase: "setup-p1", // "setup-p1" | "setup-p2" | "playing" | "finished"
    codes: { p1: "", p2: "" },
    turn: "p1",
    radarUsed: { p1: false, p2: false },
    shieldArmed: { p1: false, p2: false },
    shieldUsed: { p1: false, p2: false },
    pendingShieldDisclosure: { p1: false, p2: false },
    radarOpen: false,
    rows: [],
    winner: null
  };

  function resetCodeBreaker() {
    cbState.phase = "setup-p1";
    cbState.codes = { p1: "", p2: "" };
    cbState.turn = "p1";
    cbState.radarUsed = { p1: false, p2: false };
    cbState.shieldArmed = { p1: false, p2: false };
    cbState.shieldUsed = { p1: false, p2: false };
    cbState.pendingShieldDisclosure = { p1: false, p2: false };
    cbState.radarOpen = false;
    cbState.rows = [];
    cbState.winner = null;

    const sInput = document.getElementById("cbSecretInput");
    const gInput = document.getElementById("cbGuessInput");
    if (sInput) { sInput.value = ""; sInput.type = "password"; }
    if (gInput) gInput.value = "";
    document.getElementById("cbSetupError").classList.add("hidden");
    document.getElementById("cbPlayError").classList.add("hidden");
    document.getElementById("cbRadarPanel").classList.add("hidden");
    document.getElementById("cbWinnerBox").classList.add("hidden");
    renderCodeBreaker();
  }

  function scoreMastermind(secret, guess) {
    let exact = 0;
    const sRem = [];
    const gRem = [];
    for (let i = 0; i < 4; i++) {
      if (secret[i] === guess[i]) {
        exact += 1;
      } else {
        sRem.push(secret[i]);
        gRem.push(guess[i]);
      }
    }
    let close = 0;
    const counts = {};
    for (const ch of sRem) counts[ch] = (counts[ch] || 0) + 1;
    for (const ch of gRem) {
      if (counts[ch] > 0) {
        close += 1;
        counts[ch] -= 1;
      }
    }
    return { exact, close };
  }

  function renderCodeBreaker() {
    const p1 = getPlayerName("p1");
    const p2 = getPlayerName("p2");
    const setupBox = document.getElementById("cbSetupBox");
    const playBox = document.getElementById("cbPlayBox");
    const banner = document.getElementById("cbBanner");

    if (cbState.phase === "setup-p1" || cbState.phase === "setup-p2") {
      setupBox.classList.remove("hidden");
      playBox.classList.add("hidden");
      const setterKey = cbState.phase === "setup-p1" ? "p1" : "p2";
      const setterName = setterKey === "p1" ? p1 : p2;
      const otherName = setterKey === "p1" ? p2 : p1;
      document.getElementById("cbSetupTitle").textContent = `${setterName}: Lock In 4-Digit Secret Code`;
      banner.textContent = `Secret Setup: ${setterName} is setting a 4-digit PIN while ${otherName} looks away.`;
    } else {
      setupBox.classList.add("hidden");
      playBox.classList.remove("hidden");
      const activeKey = cbState.turn;
      const targetKey = activeKey === "p1" ? "p2" : "p1";
      const activeName = activeKey === "p1" ? p1 : p2;
      const targetName = targetKey === "p1" ? p1 : p2;

      document.getElementById("cbTurnHeading").textContent = `${activeName}'s Turn to Crack ${targetName}'s 4-Digit Code`;
      document.getElementById("cbRadarBtn").disabled = cbState.radarUsed[activeKey] || cbState.phase === "finished";
      document.getElementById("cbShieldBtn").disabled = cbState.shieldUsed[activeKey] || cbState.shieldArmed[activeKey] || cbState.phase === "finished";

      document.getElementById("cbRadarStatusP1").textContent = `${p1}: ${cbState.radarUsed.p1 ? "Used" : "Ready"}`;
      document.getElementById("cbRadarStatusP2").textContent = `${p2}: ${cbState.radarUsed.p2 ? "Used" : "Ready"}`;
      document.getElementById("cbShieldStatusP1").textContent = `${p1}: ${cbState.shieldArmed.p1 ? "ARMED" : cbState.shieldUsed.p1 ? "Used" : "Ready"}`;
      document.getElementById("cbShieldStatusP2").textContent = `${p2}: ${cbState.shieldArmed.p2 ? "ARMED" : cbState.shieldUsed.p2 ? "Used" : "Ready"}`;

      if (cbState.phase === "finished") {
        const winName = cbState.winner === "p1" ? p1 : p2;
        banner.textContent = `🔓 ${winName} cracked the 4-digit code and won!`;
        document.getElementById("cbWinnerBox").classList.remove("hidden");
        document.getElementById("cbWinnerText").textContent = `🏆 Winner: ${winName}!`;
        document.getElementById("cbRevealCodesText").textContent = `Revealed Codes — ${p1}: ${cbState.codes.p1} | ${p2}: ${cbState.codes.p2}`;
      } else {
        const disc = cbState.pendingShieldDisclosure[activeKey]
          ? " ⚠️ BLUFF SHIELD DISCLOSURE: Your opponent scrambled one feedback badge on your previous guess!"
          : "";
        banner.textContent = `${activeName} is guessing ${targetName}'s 4-digit code.${disc}`;
      }
    }

    const tbody = document.getElementById("cbGridBody");
    if (cbState.rows.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">No guesses yet. Enter a 4-digit code!</td></tr>`;
    } else {
      tbody.innerHTML = [...cbState.rows].reverse().map((r, idx) => `
        <tr>
          <td>${cbState.rows.length - idx}</td>
          <td><strong>${r.guesser}</strong></td>
          <td>${r.guessText}</td>
          <td>${r.feedbackText}</td>
          <td>${r.notesText}</td>
        </tr>
      `).join("");
    }
  }

  function advanceCodeBreakerTurn() {
    const nextTurn = cbState.turn === "p1" ? "p2" : "p1";
    cbState.turn = nextTurn;
    cbState.radarOpen = false;
    document.getElementById("cbRadarPanel").classList.add("hidden");
    document.getElementById("cbGuessInput").value = "";
    renderCodeBreaker();
    if (cbState.phase === "playing") {
      showPrivacyCurtain(`Pass to ${getPlayerName(nextTurn)}`, `${getPlayerName(nextTurn)}'s turn in Code Breaker.`);
    }
  }

  const cbPeekBtn = document.getElementById("cbPeekBtn");
  const cbSecretInput = document.getElementById("cbSecretInput");
  if (cbPeekBtn && cbSecretInput) {
    const showCbSecret = () => { cbSecretInput.type = "text"; };
    const hideCbSecret = () => { cbSecretInput.type = "password"; };
    cbPeekBtn.addEventListener("mousedown", showCbSecret);
    cbPeekBtn.addEventListener("mouseup", hideCbSecret);
    cbPeekBtn.addEventListener("mouseleave", hideCbSecret);
    cbPeekBtn.addEventListener("touchstart", (e) => { e.preventDefault(); showCbSecret(); });
    cbPeekBtn.addEventListener("touchend", hideCbSecret);
  }

  const cbRandomBtn = document.getElementById("cbRandomBtn");
  if (cbRandomBtn) {
    cbRandomBtn.addEventListener("click", () => {
      let code = "";
      for (let i = 0; i < 4; i++) code += String(Math.floor(Math.random() * 10));
      cbSecretInput.type = "text";
      cbSecretInput.value = code;
      playTone(540, 0.07, "sine", 0.06);
    });
  }

  const cbLockBtn = document.getElementById("cbLockBtn");
  if (cbLockBtn) {
    cbLockBtn.addEventListener("click", () => {
      const val = (cbSecretInput.value || "").trim();
      const errEl = document.getElementById("cbSetupError");
      if (!/^\d{4}$/.test(val)) {
        errEl.textContent = "Enter exactly 4 digits (0–9).";
        errEl.classList.remove("hidden");
        return;
      }
      errEl.classList.add("hidden");
      playTone(660, 0.1, "triangle", 0.08);
      cbSecretInput.value = "";
      cbSecretInput.type = "password";

      if (cbState.phase === "setup-p1") {
        cbState.codes.p1 = val;
        cbState.phase = "setup-p2";
        renderCodeBreaker();
        showPrivacyCurtain(`Pass to ${getPlayerName("p2")}`, `${getPlayerName("p2")} must now lock in a 4-digit secret code while ${getPlayerName("p1")} looks away.`);
      } else if (cbState.phase === "setup-p2") {
        cbState.codes.p2 = val;
        cbState.phase = "playing";
        cbState.turn = "p1";
        renderCodeBreaker();
        showPrivacyCurtain(`Pass to ${getPlayerName("p1")}`, `Both 4-digit codes are locked! ${getPlayerName("p1")} guesses first.`);
      }
    });
  }

  const cbKeypad = document.getElementById("cbKeypad");
  const cbGuessInput = document.getElementById("cbGuessInput");
  if (cbKeypad && cbGuessInput) {
    cbKeypad.addEventListener("click", (e) => {
      const btn = e.target.closest(".kp-btn");
      if (!btn || cbState.phase !== "playing") return;
      const d = btn.dataset.d;
      playTone(460, 0.05, "sine", 0.05);
      if (d === "clear") {
        cbGuessInput.value = "";
      } else if (d === "back") {
        cbGuessInput.value = cbGuessInput.value.slice(0, -1);
      } else if (cbGuessInput.value.length < 4) {
        cbGuessInput.value += d;
      }
    });
  }

  const cbGuessBtn = document.getElementById("cbGuessBtn");
  if (cbGuessBtn) {
    cbGuessBtn.addEventListener("click", () => {
      if (cbState.phase !== "playing") return;
      const guess = (cbGuessInput.value || "").trim();
      const errEl = document.getElementById("cbPlayError");
      if (!/^\d{4}$/.test(guess)) {
        errEl.textContent = "Enter a 4-digit guess (0000–9999).";
        errEl.classList.remove("hidden");
        return;
      }
      errEl.classList.add("hidden");

      const guesserKey = cbState.turn;
      const defenderKey = guesserKey === "p1" ? "p2" : "p1";
      const guesserName = getPlayerName(guesserKey);
      const secretCode = cbState.codes[defenderKey];

      if (cbState.pendingShieldDisclosure[guesserKey]) {
        cbState.pendingShieldDisclosure[guesserKey] = false;
      }

      if (guess === secretCode) {
        cbState.phase = "finished";
        cbState.winner = guesserKey;
        cbState.rows.push({
          guesser: guesserName,
          guessText: guess,
          feedbackText: "🎯 4 Exact • 🔄 0 Close",
          notesText: "🔓 CODE CRACKED — WINS!"
        });
        recordSeriesWin(guesserKey);
        renderCodeBreaker();
        return;
      }

      const score = scoreMastermind(secretCode, guess);
      let shownExact = score.exact;
      let shownClose = score.close;
      let note = "Standard feedback";

      if (cbState.shieldArmed[defenderKey]) {
        cbState.shieldArmed[defenderKey] = false;
        cbState.shieldUsed[defenderKey] = true;
        cbState.pendingShieldDisclosure[guesserKey] = true;
        if (shownClose > 0) {
          shownClose -= 1;
        } else if (shownExact > 0) {
          shownExact -= 1;
        } else {
          shownClose += 1;
        }
        note = "🛡️ Bluff Shield scrambled feedback";
      }

      playTone(500, 0.09, "sine", 0.08);
      cbState.rows.push({
        guesser: guesserName,
        guessText: guess,
        feedbackText: `🎯 ${shownExact} Exact • 🔄 ${shownClose} Close`,
        notesText: note
      });

      advanceCodeBreakerTurn();
    });
  }

  const cbRadarBtn = document.getElementById("cbRadarBtn");
  if (cbRadarBtn) {
    cbRadarBtn.addEventListener("click", () => {
      if (cbState.phase !== "playing" || cbState.radarUsed[cbState.turn]) return;
      cbState.radarOpen = !cbState.radarOpen;
      document.getElementById("cbRadarPanel").classList.toggle("hidden", !cbState.radarOpen);
    });
  }

  const cbRunRadarBtn = document.getElementById("cbRunRadarBtn");
  if (cbRunRadarBtn) {
    cbRunRadarBtn.addEventListener("click", () => {
      if (cbState.phase !== "playing" || cbState.radarUsed[cbState.turn]) return;
      const guesserKey = cbState.turn;
      const defenderKey = guesserKey === "p1" ? "p2" : "p1";
      const digit = document.getElementById("cbRadarDigitSelect").value;
      const present = cbState.codes[defenderKey].includes(digit);

      cbState.radarUsed[guesserKey] = true;
      playTone(740, 0.12, "sine", 0.08);
      cbState.rows.push({
        guesser: getPlayerName(guesserKey),
        guessText: `📡 Digit "${digit}"`,
        feedbackText: present ? "YES (In Code)" : "NO (Not in Code)",
        notesText: "Digit Radar Scan"
      });
      advanceCodeBreakerTurn();
    });
  }

  const cbShieldBtn = document.getElementById("cbShieldBtn");
  if (cbShieldBtn) {
    cbShieldBtn.addEventListener("click", () => {
      if (cbState.phase !== "playing") return;
      const activeKey = cbState.turn;
      if (cbState.shieldUsed[activeKey] || cbState.shieldArmed[activeKey]) return;
      cbState.shieldArmed[activeKey] = true;
      playTone(620, 0.09, "triangle", 0.07);
      renderCodeBreaker();
    });
  }

  const cbRestartBtn = document.getElementById("cbRestartBtn");
  if (cbRestartBtn) cbRestartBtn.addEventListener("click", resetCodeBreaker);

  const cbPlayAgainBtn = document.getElementById("cbPlayAgainBtn");
  if (cbPlayAgainBtn) cbPlayAgainBtn.addEventListener("click", resetCodeBreaker);

  // Inject hub controls right after topbar
  const topbarEl = document.querySelector(".topbar");
  if (topbarEl) {
    topbarEl.insertAdjacentHTML("afterend", hub_switcher_html);
  }
  const styleTag = document.createElement("style");
  styleTag.textContent = hub_css;
  document.head.appendChild(styleTag);

  // Re-bind event listeners now that hub_switcher_html is in the DOM
  document.querySelectorAll(".mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchMode(btn.dataset.mode));
  });
  const sSel = document.getElementById("seriesFormatSelect");
  if (sSel) sSel.addEventListener("change", () => { hubState.seriesFormat = sSel.value; renderHubScoreboard(); });
  const rSer = document.getElementById("resetSeriesBtn");
  if (rSer) rSer.addEventListener("click", () => { hubState.seriesWins = { p1: 0, p2: 0 }; renderHubScoreboard(); });
  const pTog = document.getElementById("privacyToggleBtn");
  if (pTog) pTog.addEventListener("click", () => {
    hubState.privacyEnabled = !hubState.privacyEnabled;
    pTog.textContent = `Privacy Curtain: ${hubState.privacyEnabled ? "ON" : "OFF"}`;
    pTog.classList.toggle("active-toggle", hubState.privacyEnabled);
  });
  const sTog = document.getElementById("soundToggleBtn");
  if (sTog) sTog.addEventListener("click", () => {
    hubState.sfxEnabled = !hubState.sfxEnabled;
    sTog.textContent = `SFX: ${hubState.sfxEnabled ? "ON" : "OFF"}`;
    sTog.classList.toggle("active-toggle", hubState.sfxEnabled);
  });
  const revBtn = document.getElementById("revealCurtainBtn");
  if (revBtn) revBtn.addEventListener("click", () => {
    document.getElementById("privacyCurtain").classList.add("hidden");
  });

  // Wire up mode-specific buttons inside newly injected DOM
  const wireModeButtons = () => {
    const rSel = document.getElementById("ndRangeSelect");
    if (rSel) rSel.addEventListener("change", resetNumberDuel);
    const nRes = document.getElementById("ndRestartBtn");
    if (nRes) nRes.addEventListener("click", resetNumberDuel);
    const nPa = document.getElementById("ndPlayAgainBtn");
    if (nPa) nPa.addEventListener("click", resetNumberDuel);

    const nSec = document.getElementById("ndSecretInput");
    const nPeek = document.getElementById("ndPeekBtn");
    if (nSec && nPeek) {
      nPeek.addEventListener("mousedown", () => { nSec.type = "number"; });
      nPeek.addEventListener("mouseup", () => { nSec.type = "password"; });
      nPeek.addEventListener("mouseleave", () => { nSec.type = "password"; });
      nPeek.addEventListener("touchstart", (e) => { e.preventDefault(); nSec.type = "number"; });
      nPeek.addEventListener("touchend", () => { nSec.type = "password"; });
    }

    const nRnd = document.getElementById("ndRandomBtn");
    if (nRnd && nSec) {
      nRnd.addEventListener("click", () => {
        nSec.type = "number";
        nSec.value = String(Math.floor(Math.random() * ndState.maxRange) + 1);
      });
    }

    const nLock = document.getElementById("ndLockBtn");
    if (nLock && nSec) {
      nLock.addEventListener("click", () => {
        const val = parseInt(nSec.value, 10);
        const errEl = document.getElementById("ndSetupError");
        if (isNaN(val) || val < 1 || val > ndState.maxRange) {
          errEl.textContent = `Enter a number from 1 to ${ndState.maxRange.toLocaleString()}.`;
          errEl.classList.remove("hidden");
          return;
        }
        errEl.classList.add("hidden");
        nSec.value = "";
        nSec.type = "password";
        if (ndState.phase === "setup-p1") {
          ndState.secrets.p1 = val;
          ndState.phase = "setup-p2";
          renderNumberDuel();
          showPrivacyCurtain(`Pass to ${getPlayerName("p2")}`, `${getPlayerName("p2")} locks a secret number while ${getPlayerName("p1")} looks away.`);
        } else if (ndState.phase === "setup-p2") {
          ndState.secrets.p2 = val;
          ndState.phase = "playing";
          ndState.turn = "p1";
          renderNumberDuel();
          showPrivacyCurtain(`Pass to ${getPlayerName("p1")}`, `Secrets locked! ${getPlayerName("p1")} guesses first.`);
        }
      });
    }

    const nGuessBtn = document.getElementById("ndGuessBtn");
    if (nGuessBtn) {
      nGuessBtn.addEventListener("click", () => {
        if (ndState.phase !== "playing") return;
        const gInput = document.getElementById("ndGuessInput");
        const errEl = document.getElementById("ndPlayError");
        const guess = parseInt(gInput.value, 10);
        if (isNaN(guess) || guess < 1 || guess > ndState.maxRange) {
          errEl.textContent = `Enter a guess from 1 to ${ndState.maxRange.toLocaleString()}.`;
          errEl.classList.remove("hidden");
          return;
        }
        errEl.classList.add("hidden");
        const guesserKey = ndState.turn;
        const defenderKey = guesserKey === "p1" ? "p2" : "p1";
        const guesserName = getPlayerName(guesserKey);
        const secretVal = ndState.secrets[defenderKey];
        const b = ndState.bounds[guesserKey];
        if (ndState.pendingShieldDisclosure[guesserKey]) ndState.pendingShieldDisclosure[guesserKey] = false;

        if (guess === secretVal) {
          ndState.phase = "finished";
          ndState.winner = guesserKey;
          ndState.rows.push({
            guesser: guesserName,
            actionText: `Guess: ${guess.toLocaleString()}`,
            clueText: "🎯 EXACT HIT — WINS!",
            tempText: "🔥 Exact",
            rangeText: `${guess.toLocaleString()} – ${guess.toLocaleString()}`
          });
          recordSeriesWin(guesserKey);
          renderNumberDuel();
          return;
        }

        let trueClue = guess < secretVal ? "HIGHER" : "LOWER";
        let reportedClue = trueClue;
        let bluffNote = "";
        if (ndState.shieldArmed[defenderKey]) {
          ndState.shieldArmed[defenderKey] = false;
          ndState.shieldUsed[defenderKey] = true;
          ndState.pendingShieldDisclosure[guesserKey] = true;
          reportedClue = trueClue === "HIGHER" ? "LOWER" : "HIGHER";
          bluffNote = " (Bluff Shield)";
        }
        if (reportedClue === "HIGHER") b.min = Math.max(b.min, guess + 1);
        else b.max = Math.min(b.max, guess - 1);

        ndState.rows.push({
          guesser: guesserName,
          actionText: `Guess: ${guess.toLocaleString()}`,
          clueText: (reportedClue === "HIGHER" ? "⬆️ Higher" : "⬇️ Lower") + bluffNote,
          tempText: getTemperatureBadge(Math.abs(secretVal - guess)),
          rangeText: `${b.min.toLocaleString()} – ${b.max.toLocaleString()}`
        });
        advanceNumberDuelTurn();
      });
    }

    const nRad = document.getElementById("ndRadarBtn");
    if (nRad) nRad.addEventListener("click", () => {
      if (ndState.phase !== "playing" || ndState.radarUsed[ndState.turn]) return;
      ndState.radarOpen = !ndState.radarOpen;
      document.getElementById("ndRadarPanel").classList.toggle("hidden", !ndState.radarOpen);
    });

    const nAskRad = document.getElementById("ndAskRadarBtn");
    if (nAskRad) nAskRad.addEventListener("click", () => {
      if (ndState.phase !== "playing" || ndState.radarUsed[ndState.turn]) return;
      const guesserKey = ndState.turn;
      const defenderKey = guesserKey === "p1" ? "p2" : "p1";
      const qKey = document.getElementById("ndRadarQuestionSelect").value;
      const res = evaluateRadarQuestion(ndState.secrets[defenderKey], qKey);
      const b = ndState.bounds[guesserKey];
      ndState.radarUsed[guesserKey] = true;
      ndState.rows.push({
        guesser: getPlayerName(guesserKey),
        actionText: `📡 Radar: ${res.q}`,
        clueText: `Answer: ${res.ans}`,
        tempText: "Radar Scan",
        rangeText: `${b.min.toLocaleString()} – ${b.max.toLocaleString()}`
      });
      advanceNumberDuelTurn();
    });

    const nSh = document.getElementById("ndShieldBtn");
    if (nSh) nSh.addEventListener("click", () => {
      if (ndState.phase !== "playing") return;
      const k = ndState.turn;
      if (ndState.shieldUsed[k] || ndState.shieldArmed[k]) return;
      ndState.shieldArmed[k] = true;
      renderNumberDuel();
    });

    // Bomb Chip buttons
    const bRnd = document.getElementById("bcRandomBombsBtn");
    if (bRnd) bRnd.addEventListener("click", () => {
      const idx = [0,1,2,3,4,5,6,7,8].sort(() => Math.random() - 0.5);
      bcState.setupSelection = idx.slice(0, 3);
      renderBombChip();
    });

    const bLock = document.getElementById("bcLockBombsBtn");
    if (bLock) bLock.addEventListener("click", () => {
      const errEl = document.getElementById("bcSetupError");
      if (bcState.setupSelection.length !== 3) {
        errEl.textContent = "Pick exactly 3 bombs.";
        errEl.classList.remove("hidden");
        return;
      }
      errEl.classList.add("hidden");
      if (bcState.phase === "setup-p1") {
        bcState.bombs.p1 = [...bcState.setupSelection];
        bcState.setupSelection = [];
        bcState.phase = "setup-p2";
        renderBombChip();
        showPrivacyCurtain(`Pass to ${getPlayerName("p2")}`, `${getPlayerName("p2")} plants 3 bombs while ${getPlayerName("p1")} looks away.`);
      } else if (bcState.phase === "setup-p2") {
        bcState.bombs.p2 = [...bcState.setupSelection];
        bcState.setupSelection = [];
        bcState.phase = "playing";
        bcState.turn = "p1";
        renderBombChip();
        showPrivacyCurtain(`Pass to ${getPlayerName("p1")}`, `Both bomb grids locked! ${getPlayerName("p1")} flips first.`);
      }
    });

    const bRes = document.getElementById("bcRestartBtn");
    if (bRes) bRes.addEventListener("click", resetBombChip);
    const bPa = document.getElementById("bcPlayAgainBtn");
    if (bPa) bPa.addEventListener("click", resetBombChip);
    const bPing = document.getElementById("bcRadarPingBtn");
    if (bPing) bPing.addEventListener("click", () => {
      if (bcState.phase !== "playing" || bcState.radarPingUsed[bcState.turn]) return;
      bcState.radarPingActive = !bcState.radarPingActive;
      renderBombChip();
    });
    const bSwap = document.getElementById("bcSwapTrapBtn");
    if (bSwap) bSwap.addEventListener("click", () => {
      if (bcState.phase !== "playing" || bcState.swapTrapUsed[bcState.turn]) return;
      bcState.swapTrapOpen = !bcState.swapTrapOpen;
      bcState.swapPickA = null;
      bcState.swapPickB = null;
      document.getElementById("bcConfirmSwapBtn").disabled = true;
      document.getElementById("bcSwapPanel").classList.toggle("hidden", !bcState.swapTrapOpen);
      if (bcState.swapTrapOpen) renderSwapGrid();
    });
    const bConfSwap = document.getElementById("bcConfirmSwapBtn");
    if (bConfSwap) bConfSwap.addEventListener("click", () => {
      const ownerKey = bcState.turn;
      const a = bcState.swapPickA;
      const b = bcState.swapPickB;
      if (a === null || b === null) return;
      const bombsArr = bcState.bombs[ownerKey];
      const aBomb = bombsArr.includes(a);
      const bBomb = bombsArr.includes(b);
      if (aBomb === bBomb) return;
      bcState.bombs[ownerKey] = aBomb ? bombsArr.filter((x) => x !== a).concat(b) : bombsArr.filter((x) => x !== b).concat(a);
      bcState.swapTrapUsed[ownerKey] = true;
      bcState.swapTrapOpen = false;
      document.getElementById("bcSwapPanel").classList.add("hidden");
      pushBcLog(`🔄 ${getPlayerName(ownerKey)} used Swap Trap on their own grid!`);
      renderBombChip();
    });
    const bCancSwap = document.getElementById("bcCancelSwapBtn");
    if (bCancSwap) bCancSwap.addEventListener("click", () => {
      bcState.swapTrapOpen = false;
      document.getElementById("bcSwapPanel").classList.add("hidden");
    });

    // Code Breaker buttons
    const cSec = document.getElementById("cbSecretInput");
    const cPeek = document.getElementById("cbPeekBtn");
    if (cSec && cPeek) {
      cPeek.addEventListener("mousedown", () => { cSec.type = "text"; });
      cPeek.addEventListener("mouseup", () => { cSec.type = "password"; });
      cPeek.addEventListener("mouseleave", () => { cSec.type = "password"; });
      cPeek.addEventListener("touchstart", (e) => { e.preventDefault(); cSec.type = "text"; });
      cPeek.addEventListener("touchend", () => { cSec.type = "password"; });
    }
    const cRnd = document.getElementById("cbRandomBtn");
    if (cRnd && cSec) {
      cRnd.addEventListener("click", () => {
        cSec.type = "text";
        cSec.value = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
      });
    }
    const cLock = document.getElementById("cbLockBtn");
    if (cLock && cSec) {
      cLock.addEventListener("click", () => {
        const val = (cSec.value || "").trim();
        const errEl = document.getElementById("cbSetupError");
        if (!/^\d{4}$/.test(val)) {
          errEl.textContent = "Enter exactly 4 digits (0–9).";
          errEl.classList.remove("hidden");
          return;
        }
        errEl.classList.add("hidden");
        cSec.value = "";
        cSec.type = "password";
        if (cbState.phase === "setup-p1") {
          cbState.codes.p1 = val;
          cbState.phase = "setup-p2";
          renderCodeBreaker();
          showPrivacyCurtain(`Pass to ${getPlayerName("p2")}`, `${getPlayerName("p2")} locks a 4-digit code while ${getPlayerName("p1")} looks away.`);
        } else if (cbState.phase === "setup-p2") {
          cbState.codes.p2 = val;
          cbState.phase = "playing";
          cbState.turn = "p1";
          renderCodeBreaker();
          showPrivacyCurtain(`Pass to ${getPlayerName("p1")}`, `Both 4-digit codes locked! ${getPlayerName("p1")} guesses first.`);
        }
      });
    }
    const cKp = document.getElementById("cbKeypad");
    const cGIn = document.getElementById("cbGuessInput");
    if (cKp && cGIn) {
      cKp.addEventListener("click", (e) => {
        const btn = e.target.closest(".kp-btn");
        if (!btn || cbState.phase !== "playing") return;
        const d = btn.dataset.d;
        if (d === "clear") cGIn.value = "";
        else if (d === "back") cGIn.value = cGIn.value.slice(0, -1);
        else if (cGIn.value.length < 4) cGIn.value += d;
      });
    }
    const cGBtn = document.getElementById("cbGuessBtn");
    if (cGBtn && cGIn) {
      cGBtn.addEventListener("click", () => {
        if (cbState.phase !== "playing") return;
        const guess = (cGIn.value || "").trim();
        const errEl = document.getElementById("cbPlayError");
        if (!/^\d{4}$/.test(guess)) {
          errEl.textContent = "Enter 4 digits (0000–9999).";
          errEl.classList.remove("hidden");
          return;
        }
        errEl.classList.add("hidden");
        const guesserKey = cbState.turn;
        const defenderKey = guesserKey === "p1" ? "p2" : "p1";
        const guesserName = getPlayerName(guesserKey);
        const secretCode = cbState.codes[defenderKey];
        if (cbState.pendingShieldDisclosure[guesserKey]) cbState.pendingShieldDisclosure[guesserKey] = false;

        if (guess === secretCode) {
          cbState.phase = "finished";
          cbState.winner = guesserKey;
          cbState.rows.push({
            guesser: guesserName,
            guessText: guess,
            feedbackText: "🎯 4 Exact • 🔄 0 Close",
            notesText: "🔓 CODE CRACKED — WINS!"
          });
          recordSeriesWin(guesserKey);
          renderCodeBreaker();
          return;
        }
        const score = scoreMastermind(secretCode, guess);
        let sEx = score.exact;
        let sCl = score.close;
        let note = "Standard feedback";
        if (cbState.shieldArmed[defenderKey]) {
          cbState.shieldArmed[defenderKey] = false;
          cbState.shieldUsed[defenderKey] = true;
          cbState.pendingShieldDisclosure[guesserKey] = true;
          if (sCl > 0) sCl -= 1;
          else if (sEx > 0) sEx -= 1;
          else sCl += 1;
          note = "🛡️ Bluff Shield scrambled feedback";
        }
        cbState.rows.push({
          guesser: guesserName,
          guessText: guess,
          feedbackText: `🎯 ${sEx} Exact • 🔄 ${sCl} Close`,
          notesText: note
        });
        advanceCodeBreakerTurn();
      });
    }
    const cRad = document.getElementById("cbRadarBtn");
    if (cRad) cRad.addEventListener("click", () => {
      if (cbState.phase !== "playing" || cbState.radarUsed[cbState.turn]) return;
      cbState.radarOpen = !cbState.radarOpen;
      document.getElementById("cbRadarPanel").classList.toggle("hidden", !cbState.radarOpen);
    });
    const cRunRad = document.getElementById("cbRunRadarBtn");
    if (cRunRad) cRunRad.addEventListener("click", () => {
      if (cbState.phase !== "playing" || cbState.radarUsed[cbState.turn]) return;
      const guesserKey = cbState.turn;
      const defenderKey = guesserKey === "p1" ? "p2" : "p1";
      const digit = document.getElementById("cbRadarDigitSelect").value;
      const present = cbState.codes[defenderKey].includes(digit);
      cbState.radarUsed[guesserKey] = true;
      cbState.rows.push({
        guesser: getPlayerName(guesserKey),
        guessText: `📡 Digit "${digit}"`,
        feedbackText: present ? "YES (In Code)" : "NO (Not in Code)",
        notesText: "Digit Radar Scan"
      });
      advanceCodeBreakerTurn();
    });
    const cSh = document.getElementById("cbShieldBtn");
    if (cSh) cSh.addEventListener("click", () => {
      if (cbState.phase !== "playing") return;
      const k = cbState.turn;
      if (cbState.shieldUsed[k] || cbState.shieldArmed[k]) return;
      cbState.shieldArmed[k] = true;
      renderCodeBreaker();
    });
    const cRes = document.getElementById("cbRestartBtn");
    if (cRes) cRes.addEventListener("click", resetCodeBreaker);
    const cPa = document.getElementById("cbPlayAgainBtn");
    if (cPa) cPa.addEventListener("click", resetCodeBreaker);
  };

  wireModeButtons();
  renderHubScoreboard();
})();
