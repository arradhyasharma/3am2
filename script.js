(function () {
  "use strict";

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

  // Safe Web Audio API Sound FX engine
  const SoundFX = (() => {
    let ctx = null;
    let enabled = true;

    function ensure() {
      if (!enabled) return null;
      try {
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) ctx = new AC();
        }
        if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
        return ctx;
      } catch (_err) {
        return null;
      }
    }

    function play(freq, dur = 0.1, type = "sine", vol = 0.09, delay = 0) {
      const audio = ensure();
      if (!audio) return;
      try {
        const t = audio.currentTime + delay;
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(vol, t + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      } catch (_err) {}
    }

    return {
      setEnabled(v) { enabled = Boolean(v); if (enabled) ensure(); },
      tick() { play(540, 0.06, "triangle", 0.07); },
      lock() { play(440, 0.08, "triangle", 0.09, 0); play(660, 0.11, "sine", 0.09, 0.06); },
      scan() { play(390, 0.07, "sawtooth", 0.06, 0); play(585, 0.07, "sawtooth", 0.06, 0.06); play(780, 0.1, "sine", 0.08, 0.12); },
      boom() { play(180, 0.2, "sawtooth", 0.14, 0); play(115, 0.25, "square", 0.12, 0.1); },
      win() { play(523.25, 0.1, "triangle", 0.1, 0); play(659.25, 0.1, "triangle", 0.1, 0.09); play(783.99, 0.1, "triangle", 0.1, 0.18); play(1046.5, 0.22, "sine", 0.12, 0.27); }
    };
  })();

  const state = {
    activeMode: "auction",
    seriesFormat: "free",
    seriesScores: { p1: 0, p2: 0 },
    seriesRound: 1,
    seriesWinner: null,
    privacyCurtainEnabled: true,
    curtainAction: null,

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
    history: [],

    duel: {
      rangeMax: 1000,
      phase: "setup",
      setupPlayer: "p1",
      secrets: { p1: null, p2: null },
      turn: "p1",
      bounds: { p1: { min: 1, max: 1000 }, p2: { min: 1, max: 1000 } },
      lastNote: "Lock secret numbers to start the duel.",
      radarUsed: { p1: false, p2: false },
      bluffUsed: { p1: false, p2: false },
      pendingBluff: null,
      winner: null,
      scored: false
    },

    bomb: {
      phase: "setup",
      setupPlayer: "p1",
      bombs: { p1: [], p2: [] },
      flippedOn: { p1: [], p2: [] },
      turn: "p1",
      radarUsed: { p1: false, p2: false },
      swapUsed: { p1: false, p2: false },
      lastEvent: "Each player hides 3 bomb chips on their 3×3 grid.",
      winner: null,
      scored: false
    },

    code: {
      phase: "setup",
      setupPlayer: "p1",
      pins: { p1: "", p2: "" },
      turn: "p1",
      buffer: "",
      logs: { p1: [], p2: [] },
      radarUsed: { p1: false, p2: false },
      bluffUsed: { p1: false, p2: false },
      pendingBluff: null,
      winner: null,
      scored: false
    }
  };

  CHALLENGE_SCHEMES.forEach((s) => {
    state.quotas[s.id] = s.id === "worst-pizza" ? 6 : 0;
  });

  const els = {
    curtain: document.getElementById("privacyCurtain"),
    curtainTargetName: document.getElementById("curtainTargetName"),
    curtainReason: document.getElementById("curtainReason"),
    liftCurtainBtn: document.getElementById("liftCurtainBtn"),
    turnOffCurtainBtn: document.getElementById("turnOffCurtainBtn"),
    privacyToggle: document.getElementById("privacyToggle"),
    soundToggle: document.getElementById("soundToggle"),

    hubP1NameLabel: document.getElementById("hubP1NameLabel"),
    hubP2NameLabel: document.getElementById("hubP2NameLabel"),
    hubP1Score: document.getElementById("hubP1Score"),
    hubP2Score: document.getElementById("hubP2Score"),
    hubRoundTag: document.getElementById("hubRoundTag"),
    hubLeaderLabel: document.getElementById("hubLeaderLabel"),
    resetSeriesBtn: document.getElementById("resetSeriesBtn"),

    setupPanel: document.getElementById("setupPanel"),
    arenaMain: document.getElementById("arenaMain"),
    duelSection: document.getElementById("duelSection"),
    bombSection: document.getElementById("bombSection"),
    codeSection: document.getElementById("codeSection"),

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
    playAgainBtn: document.getElementById("playAgainBtn"),

    duelRangeSelect: document.getElementById("duelRangeSelect"),
    duelResetBtn: document.getElementById("duelResetBtn"),
    duelBody: document.getElementById("duelBody"),

    bombResetBtn: document.getElementById("bombResetBtn"),
    bombBody: document.getElementById("bombBody"),

    codeResetBtn: document.getElementById("codeResetBtn"),
    codeBody: document.getElementById("codeBody")
  };

  function getPlayerName(key) {
    return key === "p1" ? state.p1Name : state.p2Name;
  }

  function otherKey(key) {
    return key === "p1" ? "p2" : "p1";
  }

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

  function syncPlayerNamesFromInputs() {
    if (els.p1NameInput) state.p1Name = els.p1NameInput.value.trim() || "Player 1";
    if (els.p2NameInput) state.p2Name = els.p2NameInput.value.trim() || "Player 2";
  }

  function triggerCurtain(targetPlayerKey, reason, afterLift) {
    if (!state.privacyCurtainEnabled || !els.curtain) {
      if (typeof afterLift === "function") afterLift();
      return;
    }
    state.curtainAction = afterLift || null;
    if (els.curtainTargetName) els.curtainTargetName.textContent = getPlayerName(targetPlayerKey);
    if (els.curtainReason) els.curtainReason.textContent = reason;
    els.curtain.classList.remove("hidden");
  }

  els.liftCurtainBtn?.addEventListener("click", () => {
    SoundFX.tick();
    els.curtain?.classList.add("hidden");
    const fn = state.curtainAction;
    state.curtainAction = null;
    if (typeof fn === "function") fn();
  });

  els.turnOffCurtainBtn?.addEventListener("click", () => {
    SoundFX.tick();
    state.privacyCurtainEnabled = false;
    if (els.privacyToggle) els.privacyToggle.checked = false;
    els.curtain?.classList.add("hidden");
    const fn = state.curtainAction;
    state.curtainAction = null;
    if (typeof fn === "function") fn();
  });

  els.privacyToggle?.addEventListener("change", (e) => {
    SoundFX.tick();
    state.privacyCurtainEnabled = e.target.checked;
  });

  els.soundToggle?.addEventListener("change", (e) => {
    SoundFX.setEnabled(e.target.checked);
    if (e.target.checked) SoundFX.tick();
  });

  function awardSeriesPoint(winnerKey) {
    if (state.seriesWinner) return;
    state.seriesScores[winnerKey] += 1;
    const targetWins = state.seriesFormat === "bo3" ? 2 : state.seriesFormat === "bo5" ? 3 : Infinity;
    if (state.seriesScores[winnerKey] >= targetWins) {
      state.seriesWinner = winnerKey;
      SoundFX.win();
    } else {
      state.seriesRound += 1;
      SoundFX.lock();
    }
    renderHubScoreboard();
  }

  function renderHubScoreboard() {
    syncPlayerNamesFromInputs();
    if (els.hubP1NameLabel) els.hubP1NameLabel.textContent = state.p1Name;
    if (els.hubP2NameLabel) els.hubP2NameLabel.textContent = state.p2Name;
    if (els.hubP1Score) els.hubP1Score.textContent = state.seriesScores.p1;
    if (els.hubP2Score) els.hubP2Score.textContent = state.seriesScores.p2;

    const fmtLabel = state.seriesFormat === "free" ? "Free Play" : state.seriesFormat === "bo3" ? "Best of 3" : "Best of 5";
    if (state.seriesWinner) {
      if (els.hubRoundTag) els.hubRoundTag.textContent = `${fmtLabel} • Final`;
      if (els.hubLeaderLabel) els.hubLeaderLabel.textContent = `${getPlayerName(state.seriesWinner)} Wins Series!`;
    } else {
      if (els.hubRoundTag) els.hubRoundTag.textContent = `Round ${state.seriesRound} • ${fmtLabel}`;
      if (els.hubLeaderLabel) {
        if (state.seriesScores.p1 === state.seriesScores.p2) {
          els.hubLeaderLabel.textContent = "Even Series";
        } else if (state.seriesScores.p1 > state.seriesScores.p2) {
          els.hubLeaderLabel.textContent = `${state.p1Name} leads ${state.seriesScores.p1}–${state.seriesScores.p2}`;
        } else {
          els.hubLeaderLabel.textContent = `${state.p2Name} leads ${state.seriesScores.p2}–${state.seriesScores.p1}`;
        }
      }
    }
  }

  document.querySelectorAll(".series-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      SoundFX.tick();
      state.seriesFormat = btn.dataset.series;
      state.seriesScores = { p1: 0, p2: 0 };
      state.seriesRound = 1;
      state.seriesWinner = null;
      document.querySelectorAll(".series-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderHubScoreboard();
    });
  });

  els.resetSeriesBtn?.addEventListener("click", () => {
    SoundFX.tick();
    state.seriesScores = { p1: 0, p2: 0 };
    state.seriesRound = 1;
    state.seriesWinner = null;
    renderHubScoreboard();
  });

  function switchHubMode(modeName) {
    syncPlayerNamesFromInputs();
    state.activeMode = modeName;
    document.querySelectorAll(".hub-mode-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === modeName);
    });

    const isAuction = modeName === "auction";
    const inSetup = Boolean(els.setupPanel && !els.setupPanel.classList.contains("hidden"));
    els.setupPanel?.classList.toggle("hidden", !(isAuction && inSetup));
    els.arenaMain?.classList.toggle("hidden", !(isAuction && !inSetup));
    els.duelSection?.classList.toggle("hidden", modeName !== "duel");
    els.bombSection?.classList.toggle("hidden", modeName !== "bombchip");
    els.codeSection?.classList.toggle("hidden", modeName !== "codebreaker");

    renderHubScoreboard();
    if (modeName === "duel") renderDuel();
    if (modeName === "bombchip") renderBombChip();
    if (modeName === "codebreaker") renderCodeBreaker();
  }

  document.querySelectorAll(".hub-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      SoundFX.tick();
      switchHubMode(btn.dataset.mode);
    });
  });

  function renderSchemeCards() {
    if (!els.challengeCards) return;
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
    const cap = Math.max(1, parseInt(els.maxRoundItemsInput?.value, 10) || 1);
    const effectiveCount = Math.min(sum, cap);

    if (els.activeQuotaSummary) els.activeQuotaSummary.textContent = `Theme sum: ${sum} | Round cap: ${cap}`;
    if (els.startDeckCountLabel) els.startDeckCountLabel.textContent = effectiveCount;

    document.querySelectorAll(".mini-preset").forEach((btn) => {
      btn.classList.toggle("active", parseInt(btn.dataset.cap, 10) === cap);
    });

    document.querySelectorAll(".scheme-row").forEach((row) => {
      const id = row.dataset.id;
      row.classList.toggle("active-scheme", (state.quotas[id] || 0) > 0);
    });
  }

  function createBlindUniquePool() {
    const cap = Math.max(1, parseInt(els.maxRoundItemsInput?.value, 10) || 1);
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
    return { pool: uniqueList, totalSlots: uniqueList.length };
  }

  function drawNextBlindUniqueItem() {
    if (state.revealedDeck.length >= state.totalRoundSlots) return null;
    state.pool = state.pool.filter((item) => !state.seenKeys.has(item.uniqueKey));
    if (state.pool.length === 0) return null;
    const randomIdx = Math.floor(Math.random() * state.pool.length);
    const [drawn] = state.pool.splice(randomIdx, 1);
    state.seenKeys.add(drawn.uniqueKey);
    state.revealedDeck.push(drawn);
    return drawn;
  }

  document.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      SoundFX.tick();
      document.querySelectorAll(".theme-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.body.className = btn.dataset.theme;
    });
  });

  document.querySelectorAll("#budgetPresets .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      SoundFX.tick();
      document.querySelectorAll("#budgetPresets .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      if (els.customBudgetInput) els.customBudgetInput.value = chip.dataset.budget;
    });
  });

  els.customBudgetInput?.addEventListener("input", () => {
    document.querySelectorAll("#budgetPresets .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.budget === els.customBudgetInput.value);
    });
  });

  document.querySelectorAll(".mini-preset").forEach((btn) => {
    btn.addEventListener("click", () => {
      SoundFX.tick();
      if (els.maxRoundItemsInput) els.maxRoundItemsInput.value = btn.dataset.cap;
      updateSetupSummary();
    });
  });

  els.maxRoundItemsInput?.addEventListener("input", updateSetupSummary);
  els.p1NameInput?.addEventListener("input", renderHubScoreboard);
  els.p2NameInput?.addEventListener("input", renderHubScoreboard);

  els.challengeCards?.addEventListener("click", (e) => {
    const btn = e.target.closest(".step-btn");
    if (!btn) return;
    SoundFX.tick();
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

  els.challengeCards?.addEventListener("input", (e) => {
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

  els.clearQuotasBtn?.addEventListener("click", () => {
    SoundFX.tick();
    CHALLENGE_SCHEMES.forEach((s) => { state.quotas[s.id] = 0; });
    renderSchemeCards();
  });

  els.quick20MixBtn?.addEventListener("click", () => {
    SoundFX.tick();
    CHALLENGE_SCHEMES.forEach((s) => { state.quotas[s.id] = 0; });
    CHALLENGE_SCHEMES.slice(0, 5).forEach((s) => { state.quotas[s.id] = 4; });
    if (els.maxRoundItemsInput) els.maxRoundItemsInput.value = 20;
    renderSchemeCards();
  });

  els.startAuctionBtn?.addEventListener("click", () => {
    const { pool, totalSlots } = createBlindUniquePool();
    if (totalSlots === 0) {
      if (els.setupValidationMsg) {
        els.setupValidationMsg.textContent = "Please set at least 1 item on one or more challenge schemes before starting!";
        els.setupValidationMsg.classList.remove("hidden");
      }
      return;
    }
    els.setupValidationMsg?.classList.add("hidden");
    SoundFX.lock();

    syncPlayerNamesFromInputs();
    const budget = Math.max(5, parseInt(els.customBudgetInput?.value, 10) || 50);

    state.startingBudget = budget;
    state.p1Balance = budget;
    state.p2Balance = budget;
    state.maxRoundItems = Math.max(1, parseInt(els.maxRoundItemsInput?.value, 10) || totalSlots);
    state.totalRoundSlots = totalSlots;
    state.pool = pool;
    state.seenKeys = new Set();
    state.revealedDeck = [];
    state.currentIndex = 0;
    state.history = [];
    state.leadingPlayer = "p1";
    state.currentBid = getDefaultStartingBid(budget);

    drawNextBlindUniqueItem();

    els.setupPanel?.classList.add("hidden");
    els.arenaMain?.classList.remove("hidden");
    els.summaryModal?.classList.add("hidden");

    renderHubScoreboard();
    renderAll();
  });

  els.resetMatchBtn?.addEventListener("click", () => {
    SoundFX.tick();
    syncPlayerNamesFromInputs();
    els.arenaMain?.classList.add("hidden");
    els.summaryModal?.classList.add("hidden");
    if (state.activeMode === "auction") {
      els.setupPanel?.classList.remove("hidden");
      renderSchemeCards();
    }
    renderHubScoreboard();
  });

  els.playAgainBtn?.addEventListener("click", () => {
    SoundFX.tick();
    els.summaryModal?.classList.add("hidden");
    els.arenaMain?.classList.add("hidden");
    els.setupPanel?.classList.remove("hidden");
    renderSchemeCards();
  });

  els.closeSummaryBtn?.addEventListener("click", () => {
    els.summaryModal?.classList.add("hidden");
  });

  function getDefaultStartingBid(budget) {
    if (budget <= 50) return 2;
    if (budget <= 200) return 5;
    return 10;
  }

  document.querySelectorAll(".leader-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      SoundFX.tick();
      state.leadingPlayer = btn.dataset.leader;
      updateBidUI();
    });
  });

  document.querySelectorAll(".inc-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      SoundFX.tick();
      state.currentBid += parseInt(btn.dataset.add, 10);
      if (els.exactBidInput) els.exactBidInput.value = state.currentBid;
      updateBidUI();
    });
  });

  els.exactBidInput?.addEventListener("input", () => {
    const val = parseInt(els.exactBidInput.value, 10);
    if (!isNaN(val) && val >= 0) {
      state.currentBid = val;
      updateBidUI();
    }
  });

  els.sellToP1Btn?.addEventListener("click", () => handleSale("p1"));
  els.sellToP2Btn?.addEventListener("click", () => handleSale("p2"));

  els.skipItemBtn?.addEventListener("click", () => {
    if (state.currentIndex >= state.revealedDeck.length) return;
    SoundFX.tick();
    state.history.push({
      index: state.currentIndex,
      item: state.revealedDeck[state.currentIndex],
      status: "skip",
      price: 0
    });
    advanceLot();
  });

  els.undoLastBtn?.addEventListener("click", () => {
    if (state.history.length === 0) return;
    SoundFX.tick();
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
    if (els.exactBidInput) els.exactBidInput.value = state.currentBid;
    els.summaryModal?.classList.add("hidden");
    renderAll();
  });

  document.querySelectorAll(".tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => {
      SoundFX.tick();
      document.querySelectorAll(".tab-btn").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.dataset.tab;
      document.getElementById("ledgerTab")?.classList.toggle("hidden", target !== "ledgerTab");
      document.getElementById("queueTab")?.classList.toggle("hidden", target !== "queueTab");
    });
  });

  function handleSale(playerKey) {
    if (state.currentIndex >= state.revealedDeck.length) return;
    const price = state.currentBid;
    const avail = playerKey === "p1" ? state.p1Balance : state.p2Balance;
    if (price > avail) return;

    SoundFX.lock();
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
    if (els.exactBidInput) els.exactBidInput.value = "";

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
    if (!els.p1NameDisplay) return;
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
    if (!els.itemTitle) return;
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
    if (!els.currentBidDisplay) return;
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
    if (!els.ledgerList) return;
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
    if (!els.queueList) return;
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
    if (!els.summaryModal) return;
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

  // MODE 02: SECRET NUMBER DUEL
  function resetDuel(nextMax) {
    const maxVal = nextMax || state.duel.rangeMax;
    state.duel = {
      rangeMax: maxVal,
      phase: "setup",
      setupPlayer: "p1",
      secrets: { p1: null, p2: null },
      turn: "p1",
      bounds: { p1: { min: 1, max: maxVal }, p2: { min: 1, max: maxVal } },
      lastNote: "Lock secret numbers to start the duel.",
      radarUsed: { p1: false, p2: false },
      bluffUsed: { p1: false, p2: false },
      pendingBluff: null,
      winner: null,
      scored: false
    };
  }

  function getTempTag(guess, secret, maxVal) {
    const ratio = Math.abs(guess - secret) / maxVal;
    if (ratio <= 0.02) return "Blazing Hot 🔥";
    if (ratio <= 0.08) return "Warm ☀️";
    if (ratio <= 0.22) return "Cool 🌤️";
    return "Ice Cold ❄️";
  }

  els.duelRangeSelect?.addEventListener("change", (e) => {
    SoundFX.tick();
    resetDuel(Number(e.target.value));
    renderDuel();
  });

  els.duelResetBtn?.addEventListener("click", () => {
    SoundFX.tick();
    resetDuel(state.duel.rangeMax);
    renderDuel();
  });

  function renderDuel() {
    if (!els.duelBody) return;
    syncPlayerNamesFromInputs();
    const d = state.duel;
    if (els.duelRangeSelect) els.duelRangeSelect.value = String(d.rangeMax);

    if (d.phase === "setup") {
      const p = d.setupPlayer;
      els.duelBody.innerHTML = `
        <div class="sub-panel">
          <span class="pill-tag">LOCK-IN • ${getPlayerName(p).toUpperCase()}</span>
          <h3>Set Secret Number (1 – ${d.rangeMax.toLocaleString()})</h3>
          <div class="action-row">
            <input type="number" id="duelSecretInput" min="1" max="${d.rangeMax}" placeholder="1..${d.rangeMax}" value="${d.secrets[p] ?? ""}" />
            <button type="button" id="duelRandBtn" class="btn btn-ghost">Random Number</button>
            <button type="button" id="duelLockBtn" class="btn btn-primary">Lock Secret</button>
          </div>
          <div class="peek-pill" id="duelSetupPeek">
            <span class="quota-tip">Hold to Peek:</span>
            <span class="peek-val" id="duelSetupPeekVal">••••••</span>
          </div>
          <div class="notice-box">
            ${state.p1Name}: ${d.secrets.p1 !== null ? "Locked ✓" : "Waiting"} • ${state.p2Name}: ${d.secrets.p2 !== null ? "Locked ✓" : "Waiting"}
          </div>
        </div>
      `;

      const inp = document.getElementById("duelSecretInput");
      const peekEl = document.getElementById("duelSetupPeek");
      const peekVal = document.getElementById("duelSetupPeekVal");

      document.getElementById("duelRandBtn")?.addEventListener("click", () => {
        SoundFX.tick();
        const val = Math.floor(Math.random() * d.rangeMax) + 1;
        if (inp) inp.value = String(val);
        d.secrets[p] = val;
      });

      const reveal = () => { if (peekVal) peekVal.textContent = String(d.secrets[p] ?? (Number(inp?.value) || "None")); };
      const hide = () => { if (peekVal) peekVal.textContent = "••••••"; };
      peekEl?.addEventListener("pointerdown", reveal);
      peekEl?.addEventListener("pointerup", hide);
      peekEl?.addEventListener("pointerleave", hide);

      document.getElementById("duelLockBtn")?.addEventListener("click", () => {
        const n = Number(inp?.value);
        if (!Number.isInteger(n) || n < 1 || n > d.rangeMax) {
          SoundFX.boom();
          alert(`Enter a whole number between 1 and ${d.rangeMax}.`);
          return;
        }
        SoundFX.lock();
        d.secrets[p] = n;
        if (p === "p1") {
          d.setupPlayer = "p2";
          triggerCurtain("p2", `Pass the device to ${state.p2Name} to lock their secret number.`, renderDuel);
        } else {
          d.phase = "play";
          d.turn = "p1";
          triggerCurtain("p1", `Both secrets are locked! Pass the device to ${state.p1Name} to guess.`, renderDuel);
        }
      });
      return;
    }

    const guesser = d.turn;
    const defender = otherKey(guesser);
    const b = d.bounds[defender];

    let bluffDisclosure = "";
    if (d.pendingBluff && d.pendingBluff.target === guesser && !d.pendingBluff.shown) {
      bluffDisclosure = `<div class="notice-box warn">Bluff Shield Disclosure: ${getPlayerName(d.pendingBluff.by)} ${d.pendingBluff.text}!</div>`;
      d.pendingBluff.shown = true;
    }

    els.duelBody.innerHTML = `
      <div class="two-col-mode">
        <div class="sub-panel">
          <span class="pill-tag">TURN • ${getPlayerName(guesser).toUpperCase()}</span>
          <h3>Guess ${getPlayerName(defender)}'s Secret</h3>
          <p class="cap-help">Narrowed range: <strong>${b.min.toLocaleString()} – ${b.max.toLocaleString()}</strong></p>

          <div class="action-row">
            <input type="number" id="duelGuessInput" min="${b.min}" max="${b.max}" placeholder="${b.min}..${b.max}" ${d.winner ? "disabled" : ""} />
            <button type="button" id="duelGuessBtn" class="btn btn-primary" ${d.winner ? "disabled" : ""}>Submit Guess</button>
          </div>

          <div class="action-row">
            <button type="button" id="duelRadarBtn" class="btn btn-xs" ${d.winner || d.radarUsed[guesser] ? "disabled" : ""}>
              Radar Scan (${d.radarUsed[guesser] ? "Used" : "1/game"})
            </button>
            <button type="button" id="duelBluffBtn" class="btn btn-xs" ${d.winner || d.bluffUsed[guesser] ? "disabled" : ""}>
              Bluff Shield (${d.bluffUsed[guesser] ? "Used" : "1/game"})
            </button>
          </div>

          ${bluffDisclosure}
          <div class="notice-box ${d.winner ? "win" : ""}">${d.lastNote}</div>
        </div>

        <div class="sub-panel">
          <h3>Your Secret &amp; Opponent Bounds</h3>
          <div class="peek-pill" id="duelPlayPeek">
            <span class="quota-tip">Hold Your Secret (${getPlayerName(guesser)}):</span>
            <span class="peek-val" id="duelPlayPeekVal">••••••</span>
          </div>
          <div class="notice-box">
            <strong>${getPlayerName(defender)}'s range on your secret:</strong><br/>
            ${d.bounds[guesser].min.toLocaleString()} – ${d.bounds[guesser].max.toLocaleString()}
          </div>
          <div class="notice-box">
            • <strong>Radar Scan (1/game):</strong> Shows whether target secret is in lower or upper half of current range.<br/>
            • <strong>Bluff Shield (1/game):</strong> Projects a decoy temperature cue, disclosed at start of opponent's next turn.
          </div>
        </div>
      </div>
    `;

    const pPeek = document.getElementById("duelPlayPeek");
    const pPeekVal = document.getElementById("duelPlayPeekVal");
    if (pPeek && pPeekVal) {
      pPeek.addEventListener("pointerdown", () => { pPeekVal.textContent = String(d.secrets[guesser]); });
      pPeek.addEventListener("pointerup", () => { pPeekVal.textContent = "••••••"; });
      pPeek.addEventListener("pointerleave", () => { pPeekVal.textContent = "••••••"; });
    }

    document.getElementById("duelGuessBtn")?.addEventListener("click", () => {
      if (d.winner) return;
      const g = Number(document.getElementById("duelGuessInput")?.value);
      if (!Number.isInteger(g) || g < 1 || g > d.rangeMax) {
        alert(`Enter an integer between 1 and ${d.rangeMax}.`);
        return;
      }
      const targetSecret = d.secrets[defender];
      if (g === targetSecret) {
        d.winner = guesser;
        d.lastNote = `🎯 ${getPlayerName(guesser)} guessed ${g} and won the duel! (P1: ${d.secrets.p1}, P2: ${d.secrets.p2})`;
        if (!d.scored) {
          d.scored = true;
          awardSeriesPoint(guesser);
        }
        renderDuel();
        return;
      }

      SoundFX.tick();
      if (g < targetSecret) b.min = Math.max(b.min, g + 1);
      else b.max = Math.min(b.max, g - 1);

      const temp = getTempTag(g, targetSecret, d.rangeMax);
      d.lastNote = `${getPlayerName(guesser)} guessed ${g} → ${g < targetSecret ? "Higher" : "Lower"} (${temp}). Range: ${b.min}–${b.max}.`;
      d.turn = defender;
      triggerCurtain(defender, `Pass the device to ${getPlayerName(defender)} for their guess.`, renderDuel);
    });

    document.getElementById("duelRadarBtn")?.addEventListener("click", () => {
      if (d.winner || d.radarUsed[guesser]) return;
      SoundFX.scan();
      d.radarUsed[guesser] = true;
      const mid = Math.floor((b.min + b.max) / 2);
      const halfText = d.secrets[defender] <= mid ? `Lower half (${b.min}–${mid})` : `Upper half (${mid + 1}–${b.max})`;
      d.lastNote = `📡 Radar Scan: ${getPlayerName(defender)}'s secret is in ${halfText}.`;
      renderDuel();
    });

    document.getElementById("duelBluffBtn")?.addEventListener("click", () => {
      if (d.winner || d.bluffUsed[guesser]) return;
      SoundFX.scan();
      d.bluffUsed[guesser] = true;
      const decoy = d.secrets[defender] > d.rangeMax / 2 ? "Ice Cold ❄️" : "Blazing Hot 🔥";
      d.pendingBluff = {
        by: guesser,
        target: defender,
        text: `projected a decoy ${decoy} signal`,
        shown: false
      };
      d.lastNote = `🛡️ Bluff Shield deployed by ${getPlayerName(guesser)} (${decoy} decoy). Disclosed next turn!`;
      d.turn = defender;
      triggerCurtain(defender, `Pass the device to ${getPlayerName(defender)}—Bluff Shield used.`, renderDuel);
    });
  }

  // MODE 03: BOMB CHIP (3x3)
  function resetBomb() {
    state.bomb = {
      phase: "setup",
      setupPlayer: "p1",
      bombs: { p1: [], p2: [] },
      flippedOn: { p1: [], p2: [] },
      turn: "p1",
      radarUsed: { p1: false, p2: false },
      swapUsed: { p1: false, p2: false },
      lastEvent: "Each player hides 3 bomb chips on their 3×3 grid.",
      winner: null,
      scored: false
    };
  }

  els.bombResetBtn?.addEventListener("click", () => {
    SoundFX.tick();
    resetBomb();
    renderBombChip();
  });

  function gridCounts(ownerKey) {
    const flipped = state.bomb.flippedOn[ownerKey];
    const bombs = state.bomb.bombs[ownerKey];
    const bombsHit = flipped.filter((idx) => bombs.includes(idx)).length;
    const safeFlipped = flipped.filter((idx) => !bombs.includes(idx)).length;
    return { bombsHit, safeFlipped };
  }

  function renderBombChip() {
    if (!els.bombBody) return;
    syncPlayerNamesFromInputs();
    const b = state.bomb;

    if (b.phase === "setup") {
      const p = b.setupPlayer;
      const chosen = b.bombs[p];

      els.bombBody.innerHTML = `
        <div class="sub-panel">
          <span class="pill-tag">ARM BOMBS • ${getPlayerName(p).toUpperCase()}</span>
          <h3>Pick 3 Secret Bomb Chips (${chosen.length}/3)</h3>
          <div class="bomb-board">
            ${Array.from({ length: 9 }, (_, i) => {
              const armed = chosen.includes(i);
              return `<button type="button" class="bomb-tile ${armed ? "armed" : ""}" data-setup-cell="${i}">
                <span>#${i + 1}</span>
                <small>${armed ? "💣 BOMB" : "SAFE"}</small>
              </button>`;
            }).join("")}
          </div>
          <button type="button" id="bombLockBtn" class="btn btn-primary" ${chosen.length !== 3 ? "disabled" : ""}>
            Lock 3 Bombs for ${getPlayerName(p)}
          </button>
        </div>
      `;

      els.bombBody.querySelectorAll("[data-setup-cell]").forEach((tile) => {
        tile.addEventListener("click", () => {
          SoundFX.tick();
          const idx = Number(tile.dataset.setupCell);
          if (b.bombs[p].includes(idx)) {
            b.bombs[p] = b.bombs[p].filter((x) => x !== idx);
          } else if (b.bombs[p].length < 3) {
            b.bombs[p] = [...b.bombs[p], idx];
          }
          renderBombChip();
        });
      });

      document.getElementById("bombLockBtn")?.addEventListener("click", () => {
        if (b.bombs[p].length !== 3) return;
        SoundFX.lock();
        if (p === "p1") {
          b.setupPlayer = "p2";
          triggerCurtain("p2", `Pass the device to ${state.p2Name} to place 3 secret bombs.`, renderBombChip);
        } else {
          b.phase = "play";
          b.turn = "p1";
          b.lastEvent = `Match live! ${state.p1Name} flips a chip on ${state.p2Name}'s 3×3 grid.`;
          triggerCurtain("p1", `Both grids armed! Pass the device to ${state.p1Name}.`, renderBombChip);
        }
      });
      return;
    }

    const attacker = b.turn;
    const targetOwner = otherKey(attacker);
    const p1c = gridCounts("p1");
    const p2c = gridCounts("p2");

    els.bombBody.innerHTML = `
      <div class="two-col-mode">
        <div class="sub-panel">
          <span class="pill-tag">TURN • ${getPlayerName(attacker).toUpperCase()}</span>
          <h3>Flip a Chip on ${getPlayerName(targetOwner)}'s Grid</h3>

          <div class="action-row">
            <button type="button" id="bombRadarBtn" class="btn btn-xs" ${b.winner || b.radarUsed[attacker] ? "disabled" : ""}>
              Radar Ping (${b.radarUsed[attacker] ? "Used" : "1/match"})
            </button>
            <button type="button" id="bombSwapBtn" class="btn btn-xs" ${b.winner || b.swapUsed[attacker] ? "disabled" : ""}>
              Swap Trap (${b.swapUsed[attacker] ? "Used" : "1/match"})
            </button>
          </div>

          <div class="bomb-board">
            ${Array.from({ length: 9 }, (_, i) => {
              const isFlipped = b.flippedOn[targetOwner].includes(i);
              const isBomb = b.bombs[targetOwner].includes(i);
              let cls = "bomb-tile";
              let txt = "?";
              if (isFlipped) {
                cls += isBomb ? " boom" : " safe";
                txt = isBomb ? "💥 BOMB" : "✓ SAFE";
              }
              return `<button type="button" class="${cls}" data-flip-cell="${i}" ${b.winner || isFlipped ? "disabled" : ""}>
                <span>#${i + 1}</span>
                <small>${txt}</small>
              </button>`;
            }).join("")}
          </div>

          <div class="notice-box ${b.winner ? "win" : ""}">${b.lastEvent}</div>
        </div>

        <div class="sub-panel">
          <h3>Grid Status &amp; Win Rules</h3>
          <div class="notice-box">
            <strong>${state.p1Name}'s Grid:</strong> ${p1c.bombsHit}/3 Bombs Hit • ${p1c.safeFlipped}/6 Safe Flipped<br/>
            <strong>${state.p2Name}'s Grid:</strong> ${p2c.bombsHit}/3 Bombs Hit • ${p2c.safeFlipped}/6 Safe Flipped
          </div>
          <div class="notice-box">
            • <strong>3-Bomb Loss:</strong> Hitting 3 bombs on opponent's grid loses the match (opponent wins).<br/>
            • <strong>6-Safe Clean Sweep:</strong> Flipping all 6 safe chips wins immediately.<br/>
            • <strong>Radar Ping (1/match):</strong> Counts unflipped bombs in Top (#1–#3) &amp; Bottom (#7–#9) rows.<br/>
            • <strong>Swap Trap (1/match):</strong> Swaps one unflipped bomb with one unflipped safe chip on your own grid.
          </div>
        </div>
      </div>
    `;

    els.bombBody.querySelectorAll("[data-flip-cell]").forEach((tile) => {
      tile.addEventListener("click", () => {
        if (b.winner) return;
        const idx = Number(tile.dataset.flipCell);
        if (b.flippedOn[targetOwner].includes(idx)) return;

        b.flippedOn[targetOwner].push(idx);
        const hitBomb = b.bombs[targetOwner].includes(idx);
        if (hitBomb) {
          SoundFX.boom();
          b.lastEvent = `💥 ${getPlayerName(attacker)} hit a BOMB on #${idx + 1}!`;
        } else {
          SoundFX.tick();
          b.lastEvent = `✓ ${getPlayerName(attacker)} flipped #${idx + 1} — Safe!`;
        }

        let ended = false;
        for (const owner of ["p1", "p2"]) {
          const stCount = gridCounts(owner);
          const flipper = otherKey(owner);
          if (stCount.bombsHit >= 3) {
            b.winner = owner;
            b.lastEvent = `3rd bomb hit on ${getPlayerName(owner)}'s grid! ${getPlayerName(owner)} wins!`;
            ended = true;
            break;
          }
          if (stCount.safeFlipped >= 6) {
            b.winner = flipper;
            b.lastEvent = `🌟 Clean Sweep! ${getPlayerName(flipper)} cleared 6 safe chips and wins!`;
            ended = true;
            break;
          }
        }

        if (ended) {
          if (!b.scored) {
            b.scored = true;
            awardSeriesPoint(b.winner);
          }
          renderBombChip();
        } else {
          b.turn = targetOwner;
          triggerCurtain(targetOwner, `Pass the device to ${getPlayerName(targetOwner)} for their flip.`, renderBombChip);
        }
      });
    });

    document.getElementById("bombRadarBtn")?.addEventListener("click", () => {
      if (b.winner || b.radarUsed[attacker]) return;
      SoundFX.scan();
      b.radarUsed[attacker] = true;
      const unflipped = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => !b.flippedOn[targetOwner].includes(i));
      const topB = unflipped.filter((i) => i < 3 && b.bombs[targetOwner].includes(i)).length;
      const botB = unflipped.filter((i) => i >= 6 && b.bombs[targetOwner].includes(i)).length;
      b.lastEvent = `📡 Radar Ping: ${topB} unflipped bomb(s) in Top Row (#1–#3), ${botB} in Bottom Row (#7–#9).`;
      renderBombChip();
    });

    document.getElementById("bombSwapBtn")?.addEventListener("click", () => {
      if (b.winner || b.swapUsed[attacker]) return;
      const myBombs = b.bombs[attacker].filter((i) => !b.flippedOn[attacker].includes(i));
      const mySafe = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(
        (i) => !b.bombs[attacker].includes(i) && !b.flippedOn[attacker].includes(i)
      );
      if (!myBombs.length || !mySafe.length) {
        alert("Need an unflipped bomb and an unflipped safe chip on your own grid to swap.");
        return;
      }
      SoundFX.lock();
      b.swapUsed[attacker] = true;
      const moveBomb = myBombs[0];
      const moveSafe = mySafe[0];
      b.bombs[attacker] = b.bombs[attacker].filter((x) => x !== moveBomb).concat(moveSafe);
      b.lastEvent = `🔄 ${getPlayerName(attacker)} used Swap Trap on their own grid!`;
      renderBombChip();
    });
  }

  // MODE 04: CODE BREAKER (0000 - 9999)
  function resetCode() {
    state.code = {
      phase: "setup",
      setupPlayer: "p1",
      pins: { p1: "", p2: "" },
      turn: "p1",
      buffer: "",
      logs: { p1: [], p2: [] },
      radarUsed: { p1: false, p2: false },
      bluffUsed: { p1: false, p2: false },
      pendingBluff: null,
      winner: null,
      scored: false
    };
  }

  els.codeResetBtn?.addEventListener("click", () => {
    SoundFX.tick();
    resetCode();
    renderCodeBreaker();
  });

  function scorePin(guess, secret) {
    let exact = 0;
    const sMap = {};
    const gMap = {};
    for (let i = 0; i < 4; i++) {
      if (guess[i] === secret[i]) exact += 1;
      else {
        sMap[secret[i]] = (sMap[secret[i]] || 0) + 1;
        gMap[guess[i]] = (gMap[guess[i]] || 0) + 1;
      }
    }
    let close = 0;
    Object.keys(gMap).forEach((d) => {
      if (sMap[d]) close += Math.min(sMap[d], gMap[d]);
    });
    return { exact, close };
  }

  function renderCodeBreaker() {
    if (!els.codeBody) return;
    syncPlayerNamesFromInputs();
    const c = state.code;

    if (c.phase === "setup") {
      const p = c.setupPlayer;
      els.codeBody.innerHTML = `
        <div class="sub-panel">
          <span class="pill-tag">LOCK PIN • ${getPlayerName(p).toUpperCase()}</span>
          <h3>Set Secret 4-Digit PIN (0000–9999)</h3>
          <div class="action-row">
            <input type="password" id="codeSecretInput" maxlength="4" inputmode="numeric" placeholder="0000" value="${c.pins[p]}" style="width:120px;letter-spacing:0.22em;font-family:var(--font-mono);" />
            <button type="button" id="codeRandBtn" class="btn btn-ghost">Random PIN</button>
            <button type="button" id="codeLockBtn" class="btn btn-primary">Lock PIN</button>
          </div>
          <div class="notice-box">
            ${state.p1Name}: ${c.pins.p1.length === 4 ? "Locked ✓" : "Waiting"} • ${state.p2Name}: ${c.pins.p2.length === 4 ? "Locked ✓" : "Waiting"}
          </div>
        </div>
      `;

      const pinInp = document.getElementById("codeSecretInput");
      document.getElementById("codeRandBtn")?.addEventListener("click", () => {
        SoundFX.tick();
        const rand = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
        if (pinInp) pinInp.value = rand;
        c.pins[p] = rand;
      });

      document.getElementById("codeLockBtn")?.addEventListener("click", () => {
        const val = (pinInp?.value || "").trim();
        if (!/^\d{4}$/.test(val)) {
          SoundFX.boom();
          alert("Enter 4 digits (0000–9999).");
          return;
        }
        SoundFX.lock();
        c.pins[p] = val;
        if (p === "p1") {
          c.setupPlayer = "p2";
          triggerCurtain("p2", `Pass the device to ${state.p2Name} to lock their 4-digit PIN.`, renderCodeBreaker);
        } else {
          c.phase = "play";
          c.turn = "p1";
          c.buffer = "";
          triggerCurtain("p1", `Both PINs locked! Pass the device to ${state.p1Name} to guess.`, renderCodeBreaker);
        }
      });
      return;
    }

    const guesser = c.turn;
    const defender = otherKey(guesser);
    const myLogs = c.logs[guesser];

    let bluffAlert = "";
    if (c.pendingBluff && c.pendingBluff.target === guesser && !c.pendingBluff.shown) {
      bluffAlert = `<div class="notice-box warn">Bluff Shield Disclosure: ${getPlayerName(c.pendingBluff.by)} faked ${c.pendingBluff.exact} Exact / ${c.pendingBluff.close} Close on their last turn!</div>`;
      c.pendingBluff.shown = true;
    }

    els.codeBody.innerHTML = `
      <div class="two-col-mode">
        <div class="sub-panel">
          <span class="pill-tag">TURN • ${getPlayerName(guesser).toUpperCase()}</span>
          <h3>Crack ${getPlayerName(defender)}'s 4-Digit PIN</h3>

          <div class="action-row">
            <div class="pin-box">${c.buffer.padEnd(4, "•")}</div>
            <input type="text" id="codeTextGuess" maxlength="4" inputmode="numeric" placeholder="Type 4 digits" value="${c.buffer}" style="width:125px;font-family:var(--font-mono);" ${c.winner ? "disabled" : ""} />
          </div>

          <div class="numpad">
            ${["1","2","3","4","5","6","7","8","9","CLR","0","DEL"]
              .map((k) => `<button type="button" class="num-key" data-numkey="${k}" ${c.winner ? "disabled" : ""}>${k}</button>`)
              .join("")}
          </div>

          <div class="action-row">
            <button type="button" id="codeSubmitBtn" class="btn btn-primary" ${c.winner ? "disabled" : ""}>Submit PIN</button>
            <button type="button" id="codeRadarBtn" class="btn btn-xs" ${c.winner || c.radarUsed[guesser] ? "disabled" : ""}>
              Digit Radar (${c.radarUsed[guesser] ? "Used" : "1/match"})
            </button>
            <button type="button" id="codeBluffBtn" class="btn btn-xs" ${c.winner || c.bluffUsed[guesser] ? "disabled" : ""}>
              Bluff Shield (${c.bluffUsed[guesser] ? "Used" : "1/match"})
            </button>
          </div>

          ${bluffAlert}
          ${c.winner ? `<div class="notice-box win">🔓 ${getPlayerName(c.winner)} cracked PIN ${c.pins[defender]}!</div>` : ""}
        </div>

        <div class="sub-panel">
          <h3>${getPlayerName(guesser)}'s Hit Log</h3>
          <p class="cap-help"><strong>Exact</strong> = right digit &amp; spot • <strong>Close</strong> = right digit, wrong spot.</p>
          <div class="guess-log">
            ${
              myLogs.length
                ? [...myLogs].reverse().map((row) => `
                  <div class="guess-row">
                    <strong style="font-family:var(--font-mono);letter-spacing:0.14em;">${row.guess}</strong>
                    <div style="display:flex;gap:6px;">
                      <span class="hit-badge hit-exact">${row.exact} Exact</span>
                      <span class="hit-badge hit-close">${row.close} Close</span>
                    </div>
                  </div>
                `).join("")
                : `<div class="notice-box">No guesses yet.</div>`
            }
          </div>
        </div>
      </div>
    `;

    const textInp = document.getElementById("codeTextGuess");
    textInp?.addEventListener("input", (e) => {
      c.buffer = e.target.value.replace(/\D/g, "").slice(0, 4);
      const box = els.codeBody.querySelector(".pin-box");
      if (box) box.textContent = c.buffer.padEnd(4, "•");
    });

    els.codeBody.querySelectorAll("[data-numkey]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (c.winner) return;
        SoundFX.tick();
        const k = btn.dataset.numkey;
        if (k === "CLR") c.buffer = "";
        else if (k === "DEL") c.buffer = c.buffer.slice(0, -1);
        else if (c.buffer.length < 4) c.buffer += k;
        renderCodeBreaker();
      });
    });

    document.getElementById("codeSubmitBtn")?.addEventListener("click", () => {
      if (c.winner) return;
      const guess = (textInp?.value || c.buffer || "").trim();
      if (!/^\d{4}$/.test(guess)) {
        SoundFX.boom();
        alert("Enter a 4-digit PIN (0000–9999).");
        return;
      }

      const { exact, close } = scorePin(guess, c.pins[defender]);
      c.logs[guesser].push({ guess, exact, close });
      c.buffer = "";

      if (exact === 4) {
        c.winner = guesser;
        if (!c.scored) {
          c.scored = true;
          awardSeriesPoint(guesser);
        }
        renderCodeBreaker();
        return;
      }

      SoundFX.tick();
      c.turn = defender;
      triggerCurtain(defender, `Pass the device to ${getPlayerName(defender)} for their turn.`, renderCodeBreaker);
    });

    document.getElementById("codeRadarBtn")?.addEventListener("click", () => {
      if (c.winner || c.radarUsed[guesser]) return;
      SoundFX.scan();
      c.radarUsed[guesser] = true;
      const targetPin = c.pins[defender];
      const sum = targetPin.split("").reduce((acc, ch) => acc + Number(ch), 0);
      alert(`📡 Digit Radar on ${getPlayerName(defender)}'s PIN:
• First digit: ${targetPin[0]}
• Digit sum: ${sum} (${sum % 2 === 0 ? "Even" : "Odd"})`);
      renderCodeBreaker();
    });

    document.getElementById("codeBluffBtn")?.addEventListener("click", () => {
      if (c.winner || c.bluffUsed[guesser]) return;
      SoundFX.scan();
      c.bluffUsed[guesser] = true;
      const fakeExact = Math.floor(Math.random() * 3) + 1;
      const fakeClose = Math.max(0, 4 - fakeExact);
      c.pendingBluff = {
        by: guesser,
        target: defender,
        exact: fakeExact,
        close: fakeClose,
        shown: false
      };
      c.logs[guesser].push({ guess: "BLUFF", exact: fakeExact, close: fakeClose });
      c.turn = defender;
      triggerCurtain(defender, `Pass the device to ${getPlayerName(defender)}—Bluff Shield triggered!`, renderCodeBreaker);
    });
  }

  function init() {
    renderSchemeCards();
    renderHubScoreboard();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
