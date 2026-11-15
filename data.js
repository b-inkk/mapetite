/* Sample dishes for the prototype.
   Each dish has ordered hints (region -> common -> distinctive -> note + name),
   an origin with its own win radius, a short recipe and an image credit.
   Origins and stories are first-draft research: verify each before launch. */
(function () {
  const W = "https://thumb.wikimedia.org/wikipedia/commons/thumb/";
  const C = "https://commons.wikimedia.org/wiki/File:";

  window.DISHES = [
    {
      id: "pastel-de-nata",
      name: "Pastel de nata",
      nameHint: "Pastel de nata",
      course: "Pastry · Baked",
      blurb: "A palm-sized custard tart with a blistered, caramelised top and a shatteringly crisp laminated shell. Best eaten warm.",
      region: "Southern Europe",
      continent: "Europe",
      common: ["Flour", "Butter", "Sugar", "Milk", "Egg yolks"],
      distinctive: ["Cinnamon stick", "Lemon peel"],
      note: "First made by monks, who had yolks to spare after using the egg whites to starch their habits.",
      origin: { place: "Belém, Lisbon", country: "Portugal", iso: "620", lat: 38.6975, lng: -9.2032, radiusKm: 40 },
      disputed: null,
      story: "Monks at the Jerónimos Monastery in Belém are credited with the tart. When the monastery closed in 1834 the recipe was sold to a nearby sugar refinery, whose owners opened the Fábrica de Pastéis de Belém in 1837. It still bakes them today.",
      recipe: {
        serves: "Makes 12", time: "1 hr",
        ingredients: ["1 sheet all-butter puff pastry", "250 ml whole milk", "30 g plain flour", "200 g sugar", "120 ml water", "1 cinnamon stick", "Strip of lemon peel", "6 egg yolks"],
        steps: [
          "Roll the pastry into a tight log, slice into 12 discs and press each into a muffin tin, thinner at the base than the rim.",
          "Boil sugar, water, cinnamon and lemon peel to a thin syrup (about 105°C). Whisk the flour into the milk and cook until thick.",
          "Whisk the syrup into the milk mixture, cool slightly, then whisk in the yolks and strain.",
          "Fill the shells three-quarters full and bake at the hottest setting your oven has (250°C+) for 12–15 minutes, until the tops blister and scorch."
        ]
      },
      image: { url: W + "0/0c/Pasteis_de_Belem.jpg/960px-Pasteis_de_Belem.jpg", author: "Mon Œil", license: "CC BY 2.0", page: C + "Pasteis_de_Belem.jpg" }
    },
    {
      id: "tarte-tatin",
      name: "Tarte Tatin",
      nameHint: "Tarte Tatin",
      course: "Dessert · Baked upside-down",
      blurb: "Fruit cooked in butter and sugar until deeply caramelised, baked under a pastry lid, then flipped out of the pan to serve.",
      region: "Western Europe",
      continent: "Europe",
      common: ["Flour", "Butter", "Sugar", "Salt"],
      distinctive: ["Firm, tart apples", "Crème fraîche, to serve"],
      note: "Legend says it began as a mistake by one of two sisters who ran a small-town hotel beside a railway station in the 1880s.",
      origin: { place: "Lamotte-Beuvron", country: "France", iso: "250", lat: 47.602, lng: 2.027, radiusKm: 60 },
      disputed: null,
      story: "Stéphanie and Caroline Tatin ran the Hôtel Tatin in Lamotte-Beuvron, a small town in the Sologne south of Orléans. The story goes that Stéphanie, rushed during hunting season, put the apples in the pan without the pastry, then covered them and baked it anyway. The hotel still stands opposite the station.",
      recipe: {
        serves: "Serves 6", time: "1 hr 15 min",
        ingredients: ["8 firm apples, peeled, cored and quartered", "100 g butter", "150 g sugar", "Pinch of salt", "250 g shortcrust or puff pastry", "Crème fraîche, to serve"],
        steps: [
          "Melt the butter and sugar in a 24 cm ovenproof pan and cook to a golden caramel.",
          "Pack the apples in tightly, rounded side down. Cook on a medium heat for 20 minutes until the juices are thick and amber.",
          "Lay the pastry over the apples, tuck in the edges and prick the top. Bake at 190°C for 30 minutes.",
          "Rest for 10 minutes, then flip onto a plate in one confident movement. Serve warm with crème fraîche."
        ]
      },
      image: { url: W + "1/16/Franse_tarte_tatin.jpg/960px-Franse_tarte_tatin.jpg", author: "Djenghisz", license: "CC BY-SA 3.0", page: C + "Franse_tarte_tatin.jpg" }
    },
    {
      id: "takoyaki",
      name: "Takoyaki",
      nameHint: "Takoyaki",
      course: "Street food · Griddled",
      blurb: "Golf-ball-sized batter dumplings, crisp outside and molten inside, turned with picks in a dimpled iron pan and eaten scalding hot.",
      region: "East Asia",
      continent: "Asia",
      common: ["Wheat flour", "Eggs", "Spring onion", "Savoury stock"],
      distinctive: ["Octopus", "Pickled red ginger", "Dried bonito flakes", "A sweet, dark brown sauce"],
      note: "First sold by a street vendor in 1935, in a merchant city nicknamed “the nation's kitchen”.",
      origin: { place: "Osaka", country: "Japan", iso: "392", lat: 34.6937, lng: 135.5023, radiusKm: 40 },
      disputed: null,
      story: "Street vendor Tomekichi Endo is credited with creating takoyaki at his Osaka stall, Aizuya, in 1935, adapting an earlier beef-filled dumpling by swapping in octopus. It became the signature snack of Osaka.",
      recipe: {
        serves: "Makes about 24", time: "40 min",
        ingredients: ["200 g plain flour", "2 eggs", "600 ml cold dashi", "150 g cooked octopus, diced", "2 spring onions, sliced", "2 tbsp pickled red ginger", "Takoyaki sauce, mayonnaise, bonito flakes and aonori, to serve"],
        steps: [
          "Whisk flour, eggs and dashi into a thin batter.",
          "Heat and oil a takoyaki pan. Fill each well to overflowing, then drop in octopus, spring onion and ginger.",
          "When the edges set, use a pick to turn each ball a quarter-turn, tucking in the overflow. Keep turning until round and golden, about 8 minutes.",
          "Brush with sauce, add mayonnaise and scatter with bonito flakes and aonori."
        ]
      },
      image: { url: W + "4/45/Takoyaki_dish.jpg/960px-Takoyaki_dish.jpg", author: "sayo ts", license: "CC0", page: C + "Takoyaki_dish.jpg" }
    },
    {
      id: "caesar-salad",
      name: "Caesar salad",
      nameHint: "Caesar salad",
      course: "Salad · Tossed tableside",
      blurb: "Crisp whole lettuce leaves tossed in a rich, garlicky emulsion and finished with croutons and shaved hard cheese.",
      region: "North America",
      continent: "North America",
      common: ["Romaine lettuce", "Croutons", "Olive oil", "Egg", "Garlic"],
      distinctive: ["Aged hard cheese", "Worcestershire sauce", "Citrus juice"],
      note: "Invented in the 1920s by an Italian restaurateur whose border-town dining room drew visitors escaping Prohibition.",
      origin: { place: "Tijuana", country: "Mexico", iso: "484", lat: 32.5333, lng: -117.0367, radiusKm: 40 },
      disputed: null,
      story: "Caesar Cardini, an Italian immigrant, ran a restaurant in Tijuana, just across the border from San Diego. His family says he improvised the salad on a busy 4 July weekend in 1924 when the kitchen ran short of supplies. Caesar's still serves it on Avenida Revolución.",
      recipe: {
        serves: "Serves 4", time: "20 min",
        ingredients: ["2 romaine hearts, leaves separated", "1 garlic clove, crushed", "1 egg, coddled for 1 minute", "Juice of 1 lime or lemon", "1 tsp Worcestershire sauce", "80 ml olive oil", "50 g Parmesan, grated", "2 handfuls of croutons"],
        steps: [
          "Rub a large wooden bowl with the garlic.",
          "Whisk the coddled egg, citrus juice and Worcestershire sauce, then whisk in the oil in a thin stream.",
          "Add the leaves and toss until coated. Add the cheese and croutons and toss again.",
          "Season with black pepper and serve immediately."
        ]
      },
      image: { url: W + "2/23/Caesar_salad_%282%29.jpg/960px-Caesar_salad_%282%29.jpg", author: "Geoff Peters", license: "CC BY 2.0", page: C + "Caesar_salad_(2).jpg" }
    },
    {
      id: "bunny-chow",
      name: "Bunny chow",
      nameHint: "Bunny chow",
      course: "Street food · Stewed",
      blurb: "A hollowed-out quarter loaf of white bread filled to the brim with curry, eaten by hand using the scooped-out bread as a spoon.",
      region: "Southern Africa",
      continent: "Africa",
      common: ["White bread loaf", "Onion", "Tomato", "Potatoes"],
      distinctive: ["Mutton or sugar beans", "Curry leaves", "Hot masala"],
      note: "Created in the 1940s by an Indian community in a port city, as a lunch that workers could carry without a container.",
      origin: { place: "Durban", country: "South Africa", iso: "710", lat: -29.8587, lng: 31.0218, radiusKm: 40 },
      disputed: null,
      story: "Bunny chow came out of Durban's Indian community in the 1940s. Under segregation, many workers could not sit down in restaurants, so curry was handed over in a hollowed loaf that served as both plate and meal. No rabbits are involved; the name is usually traced to the “bania” merchant caste.",
      recipe: {
        serves: "Serves 4", time: "1 hr 30 min",
        ingredients: ["600 g mutton or lamb, cubed", "2 onions, chopped", "3 tomatoes, chopped", "3 potatoes, cubed", "3 tbsp Durban masala", "1 sprig curry leaves", "Ginger and garlic paste", "1 unsliced white loaf, cut into quarters"],
        steps: [
          "Fry the onions with curry leaves until golden. Add ginger, garlic and masala and cook for a minute.",
          "Brown the meat, add the tomatoes and a cup of water, and simmer for 45 minutes.",
          "Add the potatoes and cook until soft and the gravy is thick.",
          "Hollow out each bread quarter, ladle in the curry and put the scooped-out bread on top."
        ]
      },
      image: { url: W + "8/83/Durban%27s_Famous_Mutton_Bunny_Chow.jpg/960px-Durban%27s_Famous_Mutton_Bunny_Chow.jpg", author: "Djreddy1985", license: "CC BY-SA 4.0", page: C + "Durban%27s_Famous_Mutton_Bunny_Chow.jpg" }
    },
    {
      id: "pizza-margherita",
      name: "Pizza Margherita",
      nameHint: "Pizza Margherita",
      course: "Flatbread · Wood-fired",
      blurb: "A thin, soft-centred flatbread with a puffed, leopard-spotted rim, baked in about ninety seconds in a blazing oven.",
      region: "Southern Europe",
      continent: "Europe",
      common: ["Flour", "Water", "Yeast", "Salt", "Olive oil"],
      distinctive: ["Plum tomatoes", "Fresh stretched-curd cheese", "Basil leaves"],
      note: "Said to be named for a queen in 1889. Its three toppings match the colours of the national flag.",
      origin: { place: "Naples", country: "Italy", iso: "380", lat: 40.8518, lng: 14.2681, radiusKm: 40 },
      disputed: null,
      story: "The popular story is that Raffaele Esposito of Pizzeria Brandi made it in 1889 for Queen Margherita of Savoy. Historians note that pizzas with tomato, mozzarella and basil were already sold in Naples before then, but the city's claim is not in doubt.",
      recipe: {
        serves: "Makes 4", time: "30 min, plus 8 hr proving",
        ingredients: ["500 g “00” flour", "325 ml water", "10 g salt", "1 g fresh yeast", "400 g San Marzano tomatoes, crushed", "250 g mozzarella, torn", "Basil leaves", "Olive oil"],
        steps: [
          "Mix flour, water, salt and yeast. Knead for 10 minutes, then prove at room temperature for 8 hours. Divide into 4 balls.",
          "Stretch each ball by hand from the centre outwards, leaving a thicker rim.",
          "Top with tomato, mozzarella, basil and a thread of olive oil.",
          "Bake as hot as you can (ideally 450°C for 90 seconds; at home, a preheated steel under a hot grill)."
        ]
      },
      image: { url: W + "5/57/Neapolitan_pizza_at_Trappica_%2848701940197%29.jpg/960px-Neapolitan_pizza_at_Trappica_%2848701940197%29.jpg", author: "Bex Walton", license: "CC BY 2.0", page: C + "Neapolitan_pizza_at_Trappica_(48701940197).jpg" }
    },
    {
      id: "butter-chicken",
      name: "Butter chicken",
      nameHint: "Butter chicken",
      course: "Curry · Roasted, then simmered",
      blurb: "Charred, yoghurt-marinated chicken simmered in a silky, mildly spiced tomato gravy enriched with butter and cream.",
      region: "South Asia",
      continent: "Asia",
      common: ["Chicken", "Tomatoes", "Yoghurt", "Butter", "Cream", "Ginger and garlic"],
      distinctive: ["Dried fenugreek leaves", "Garam masala", "Mild red chilli powder"],
      note: "Created around 1950 by restaurateurs who had fled across a newly drawn border, as a way to rescue leftover clay-oven chicken.",
      origin: { place: "Daryaganj, Delhi", country: "India", iso: "356", lat: 28.6448, lng: 77.24, radiusKm: 40 },
      disputed: "Two families descended from the Moti Mahal founders each claim the invention. Both claims place it in Delhi.",
      story: "After Partition in 1947, a group of Punjabi restaurateurs from Peshawar opened Moti Mahal in Daryaganj, Delhi. Butter chicken is credited to its kitchen, where leftover tandoori chicken was simmered in a tomato, butter and cream gravy to keep it from drying out.",
      recipe: {
        serves: "Serves 4", time: "1 hr, plus marinating",
        ingredients: ["700 g chicken thighs", "150 g yoghurt", "1 tbsp ginger-garlic paste", "2 tsp Kashmiri chilli powder", "500 g tomatoes, puréed", "60 g butter", "100 ml cream", "1 tsp garam masala", "1 tbsp kasuri methi (dried fenugreek leaves)"],
        steps: [
          "Marinate the chicken in yoghurt, ginger-garlic paste, chilli and salt for at least 2 hours.",
          "Grill or roast at high heat until charred at the edges.",
          "Simmer the tomato purée with half the butter for 15 minutes. Add garam masala, the chicken and the cream, and simmer for 10 minutes more.",
          "Finish with the rest of the butter and crushed kasuri methi."
        ]
      },
      image: { url: W + "4/41/Butter_Chicken_%26_Butter_Naan_-_Home_-_Chandigarh_-_India_-_0006.jpg/960px-Butter_Chicken_%26_Butter_Naan_-_Home_-_Chandigarh_-_India_-_0006.jpg", author: "Yuvraj Singh 97", license: "CC BY-SA 4.0", page: C + "Butter_Chicken_%26_Butter_Naan_-_Home_-_Chandigarh_-_India_-_0006.jpg" }
    },
    {
      id: "poutine",
      name: "Poutine",
      nameHint: "Poutine",
      course: "Snack · Fried",
      blurb: "Hot fries topped with fresh cheese curds that squeak, then drowned in brown gravy until the curds just start to melt.",
      region: "North America",
      continent: "North America",
      common: ["Potatoes", "Frying oil", "Salt"],
      distinctive: ["Fresh cheese curds", "Brown gravy"],
      note: "Born in rural dairy country in the late 1950s. One cook is said to have warned it would make “a damn mess”.",
      origin: { place: "Centre-du-Québec", country: "Canada", iso: "124", lat: 45.92, lng: -72.2, radiusKm: 70 },
      disputed: "Warwick and Drummondville both claim the first poutine. Any pin in the Centre-du-Québec region counts.",
      story: "In Warwick, Fernand Lachance of Le Lutin qui rit is said to have mixed fries and curds for a customer in 1957. In Drummondville, Jean-Paul Roy of Le Roy Jucep says he was first to serve fries, curds and gravy together in 1964. Both towns sit in Quebec's cheese-making heartland.",
      recipe: {
        serves: "Serves 4", time: "45 min",
        ingredients: ["1 kg floury potatoes, cut into thick fries", "Oil for deep-frying", "300 g fresh cheese curds, at room temperature", "500 ml beef and chicken stock", "2 tbsp butter", "2 tbsp flour", "Black pepper"],
        steps: [
          "Soak the fries in cold water for 30 minutes, then dry well.",
          "Make the gravy: cook butter and flour to a brown roux, whisk in the stock and simmer until glossy. Season with pepper.",
          "Fry the potatoes at 150°C until soft, rest, then again at 190°C until crisp.",
          "Pile the fries in a bowl, scatter with curds and pour over very hot gravy."
        ]
      },
      image: { url: W + "c/cc/Food_at_WIkimanian_2017_02.jpg/960px-Food_at_WIkimanian_2017_02.jpg", author: "Camelia.boban", license: "CC BY-SA 4.0", page: C + "Food_at_WIkimanian_2017_02.jpg" }
    },
    {
      id: "paella",
      name: "Paella",
      nameHint: "Paella",
      course: "Rice · Cooked over open fire",
      blurb: "Short-grain rice cooked uncovered in a wide, shallow pan until the bottom layer toasts into a prized crust.",
      region: "Western Mediterranean",
      continent: "Europe",
      common: ["Short-grain rice", "Olive oil", "Tomato", "Chicken", "Green beans"],
      distinctive: ["Saffron", "Rabbit", "Large white butter beans", "Smoked paprika"],
      note: "A farm labourers' lunch, cooked over orange-wood fires beside rice fields and a freshwater lagoon. The dish is named after its pan.",
      origin: { place: "Valencia", country: "Spain", iso: "724", lat: 39.4699, lng: -0.3763, radiusKm: 40 },
      disputed: null,
      story: "Paella grew up around the Albufera lagoon just south of Valencia, where rice has been farmed for centuries. Field workers cooked rice with whatever was to hand: rabbit, chicken, beans and snails. Seafood versions came later along the coast.",
      recipe: {
        serves: "Serves 6", time: "1 hr 15 min",
        ingredients: ["500 g bomba rice", "600 g chicken, in pieces", "400 g rabbit, in pieces", "200 g flat green beans", "150 g garrofó (butter beans)", "1 ripe tomato, grated", "1 tsp smoked paprika", "Pinch of saffron", "1.5 l water or stock", "Olive oil"],
        steps: [
          "Brown the chicken and rabbit in olive oil in a wide paella pan.",
          "Add the beans and fry, then the tomato and paprika. Pour in the water with the saffron and simmer for 20 minutes.",
          "Scatter in the rice evenly. Cook for 10 minutes on high and 8 on low, without stirring.",
          "Turn up the heat for the last minute to toast the bottom, then rest for 5 minutes."
        ]
      },
      image: { url: W + "e/ed/01_Paella_Valenciana_original.jpg/960px-01_Paella_Valenciana_original.jpg", author: "Jan Harenburg", license: "CC BY-SA 4.0", page: C + "01_Paella_Valenciana_original.jpg" }
    },
    {
      id: "rendang",
      name: "Rendang",
      nameHint: "Rendang",
      course: "Braise · Slow-cooked dry",
      blurb: "Beef simmered for hours in spiced coconut milk until the liquid disappears and the meat turns dark, dry and intensely caramelised.",
      region: "Southeast Asia",
      continent: "Asia",
      common: ["Beef", "Coconut milk", "Shallots", "Garlic", "Chillies"],
      distinctive: ["Galangal", "Lemongrass", "Turmeric leaf", "Toasted grated coconut"],
      note: "A dish of a highland people known for travelling far from home. Cooked dry, it kept for weeks on the journey.",
      origin: { place: "West Sumatra", country: "Indonesia", iso: "360", lat: -0.6, lng: 100.5, radiusKm: 160 },
      disputed: null,
      story: "Rendang belongs to the Minangkabau people of the West Sumatran highlands. It is ceremonial food, and because it is cooked until dry it travelled well with Minangkabau migrants, which is how it spread across Indonesia and Malaysia. This one has a home region, not a single town.",
      recipe: {
        serves: "Serves 6", time: "4 hr",
        ingredients: ["1 kg beef chuck, in large cubes", "1 l coconut milk", "10 shallots, 6 garlic cloves and 10 red chillies, blended", "4 cm galangal and 4 cm ginger, bruised", "2 lemongrass stalks", "4 kaffir lime leaves and 1 turmeric leaf", "4 tbsp toasted grated coconut (kerisik)"],
        steps: [
          "Bring the coconut milk, spice paste and aromatics to a simmer in a wide pot.",
          "Add the beef and cook uncovered on a low heat for 2 to 3 hours, stirring now and then.",
          "When the sauce thickens and the oil separates, add the toasted coconut.",
          "Keep cooking and stirring until the meat is dark brown and almost dry."
        ]
      },
      image: { url: W + "7/70/Rendang_daging_sapi_asli_Padang.JPG/960px-Rendang_daging_sapi_asli_Padang.JPG", author: "Midori", license: "CC BY 3.0", page: C + "Rendang_daging_sapi_asli_Padang.JPG" }
    },
    {
      id: "chivito",
      name: "Chivito",
      nameHint: "Chivito",
      course: "Sandwich · Griddled",
      blurb: "A towering sandwich of thin-sliced beef steak stacked with ham, bacon, melted cheese, a fried egg, lettuce and tomato.",
      region: "South America",
      continent: "South America",
      common: ["Beef steak", "Bread roll", "Ham", "Bacon", "Egg", "Lettuce and tomato"],
      distinctive: ["Mozzarella", "Green olives", "Mayonnaise"],
      note: "Improvised in the 1940s at a seaside resort bar, when a visitor asked for roast kid goat and the kitchen had none.",
      origin: { place: "Punta del Este", country: "Uruguay", iso: "858", lat: -34.9667, lng: -54.95, radiusKm: 40 },
      disputed: null,
      story: "The chivito is credited to Antonio Carbonaro of the bar El Mejillón in Punta del Este in the mid-1940s. A customer from Argentina asked for chivito, roast kid goat. He got a steak sandwich instead, and the name stuck.",
      recipe: {
        serves: "Makes 2", time: "20 min",
        ingredients: ["2 thin beef steaks (churrasco)", "2 soft bread rolls", "2 slices ham", "4 rashers bacon", "100 g mozzarella, sliced", "2 eggs", "Lettuce, tomato and green olives", "Mayonnaise"],
        steps: [
          "Sear the steaks on a very hot griddle for a minute a side. Fry the bacon and eggs.",
          "Lay the ham and mozzarella on the steaks and cover until the cheese melts.",
          "Toast the rolls and spread with mayonnaise.",
          "Stack lettuce, tomato, steak, bacon, egg and olives. Serve with fries."
        ]
      },
      image: { url: "https://upload.wikimedia.org/wikipedia/commons/4/48/Chivito1.jpg", author: "Carlinosin", license: "CC BY-SA 3.0", page: C + "Chivito1.jpg" }
    },
    {
      id: "buffalo-wings",
      name: "Buffalo wings",
      nameHint: "_______ wings",
      course: "Bar snack · Deep-fried",
      blurb: "Unbreaded chicken pieces fried until crisp, then tossed in a tangy, buttery hot sauce. Served with celery and a cool cheese dip.",
      region: "North America",
      continent: "North America",
      common: ["Chicken wings", "Butter", "Frying oil", "Celery"],
      distinctive: ["Cayenne pepper sauce", "Blue cheese dressing"],
      note: "First served late one night in 1964 at a family-run bar in a lakeside city near a famous waterfall.",
      origin: { place: "Buffalo, New York", country: "United States", iso: "840", lat: 42.8864, lng: -78.8784, radiusKm: 40 },
      disputed: null,
      story: "Teressa Bellissimo of the Anchor Bar in Buffalo is credited with frying wings and tossing them in hot sauce and butter in 1964. At the time wings were usually used for stock. Locals just call them “wings”.",
      recipe: {
        serves: "Serves 4", time: "40 min",
        ingredients: ["1 kg chicken wings, split", "Oil for deep-frying", "120 ml cayenne pepper hot sauce", "80 g butter, melted", "Celery sticks", "Blue cheese dressing"],
        steps: [
          "Pat the wings completely dry.",
          "Fry at 180°C for 10 to 12 minutes until deep golden and crisp.",
          "Whisk the hot sauce into the melted butter.",
          "Toss the wings in the sauce and serve at once with celery and blue cheese dressing."
        ]
      },
      image: { url: W + "5/51/Buffalo_wings-01.jpg/960px-Buffalo_wings-01.jpg", author: "Clotee Pridgen Allochuku", license: "CC BY 2.0", page: C + "Buffalo_wings-01.jpg" }
    }
  ];

  /* Hints 2 to 4 for each dish: how it's eaten, the cook's note, and the hometown hint
     (a nickname or fact about the town, never its name). */
  const HINTS = {
    "pastel-de-nata": {
      eaten: "Eaten warm at the counter, dusted with cinnamon, alongside a small, strong coffee.",
      note: "First made by monks, who had yolks to spare after using the egg whites to starch their habits.",
      cityHint: "A riverside district on the western edge of the capital, where explorers set sail in the Age of Discovery. A stone tower still guards the river mouth."
    },
    "tarte-tatin": {
      eaten: "Served warm for dessert with a spoonful of thick cream, often after a game lunch in hunting season.",
      note: "Legend says it began as a mistake by one of two sisters who ran a hotel in the 1880s.",
      cityHint: "A small town of about 5,000 people, in a region of forests and ponds famous for hunting. It sits on the railway line roughly 150 km south of the capital."
    },
    "takoyaki": {
      eaten: "Bought by the boat-shaped trayful from street stalls and eaten with a toothpick, especially at festivals.",
      note: "First sold by a street vendor in 1935, who swapped the beef in an older dumpling for something from the sea.",
      cityHint: "A merchant city nicknamed “the nation's kitchen”, known for a neon-lit canal district and the motto “eat until you drop”."
    },
    "caesar-salad": {
      eaten: "Tossed at the table from a rolling cart. The original leaves were left whole and eaten with the fingers.",
      note: "Invented in the 1920s by an Italian restaurateur whose dining room drew visitors escaping Prohibition.",
      cityHint: "A border city on the Pacific coast, home to one of the busiest land crossings in the world. A large foreign city sits just across the fence."
    },
    "bunny-chow": {
      eaten: "Ordered by loaf size, a quarter or a half, and eaten with the hands. Asking for cutlery marks you as a visitor.",
      note: "Created in the 1940s by an Indian community, as a lunch that workers could carry without a container.",
      cityHint: "The country's busiest port, on the Indian Ocean, with a beachfront called the Golden Mile and one of the largest Indian-origin communities outside India."
    },
    "pizza-margherita": {
      eaten: "Eaten with a knife and fork, or folded in four like a wallet and eaten in the street.",
      note: "Said to be named for a queen in 1889. Its three toppings match the colours of the national flag.",
      cityHint: "A crowded port city on a wide bay, in the shadow of a volcano. Its historic centre is a World Heritage site."
    },
    "butter-chicken": {
      eaten: "Shared at the table and scooped up with flatbread from a clay oven, at family dinners and celebrations.",
      note: "Created around 1950 by restaurateurs who had fled across a newly drawn border, as a way to rescue leftover clay-oven chicken.",
      cityHint: "The capital. The restaurant stood in a neighbourhood beside the walls of the old Mughal city, a short walk from a great red sandstone fort."
    },
    "poutine": {
      eaten: "A late-night staple after an evening out, bought from roadside snack shacks and diners.",
      note: "Born in the late 1950s. One cook is said to have warned it would make “a damn mess”.",
      cityHint: "Rural dairy country south of a great river, between the province's two largest cities. Two towns here both claim the dish."
    },
    "paella": {
      eaten: "Sunday lunch, never dinner. Cooked outdoors for a crowd and often eaten straight from the pan.",
      note: "A farm labourers' lunch cooked over orange-wood fires. The dish is named after its pan.",
      cityHint: "A Mediterranean port, the country's third-largest city, beside rice fields and a freshwater lagoon. Each March it burns giant sculptures in a festival of fire."
    },
    "rendang": {
      eaten: "Served at weddings and religious feasts with steamed rice. Restaurants of this cuisine cover your table in small plates and charge only for what you eat.",
      note: "A dish of a people known for travelling far from home. Cooked dry, it kept for weeks on the journey.",
      cityHint: "Highlands on the west coast of a large island crossed by the equator, home to a matrilineal people whose roofs curve upward like buffalo horns."
    },
    "chivito": {
      eaten: "Ordered at bars and beach kiosks with a heap of fries. Locals can ask for it “on the plate” to skip the bread.",
      note: "Improvised in the 1940s, when a visitor asked for roast kid goat and the kitchen had none.",
      cityHint: "A glamorous seaside resort on a peninsula where a wide estuary meets the Atlantic. A giant sculpture of a hand rises out of its beach."
    },
    "buffalo-wings": {
      eaten: "Shared by the dozen in bars while watching sport, with a stack of napkins.",
      note: "First served late one night in 1964 at a family-run bar, using a cut that was then mostly saved for stock.",
      cityHint: "A lakeside city nicknamed the “City of Good Neighbors”, a short drive from a famous waterfall on the border."
    }
  };
  window.DISHES.forEach((d) => Object.assign(d, HINTS[d.id]));

  /* Names shown on reveal: `name` is the common English name (or the usual name where English
     has none), `local` is the name in the dish's home country when that differs. */
  const NAMES = {
    "pastel-de-nata": { name: "Portuguese egg tart", local: "Pastel de nata" },
    "takoyaki": { name: "Takoyaki", local: "たこ焼き" },
    "caesar-salad": { name: "Caesar salad", local: "Ensalada César" },
    "butter-chicken": { name: "Butter chicken", local: "Murgh makhani · मुर्ग़ मक्खनी" },
    "paella": { name: "Paella", local: "Paella valenciana" },
    "rendang": { name: "Rendang", local: "Randang" }
  };
  window.DISHES.forEach((d) => Object.assign(d, NAMES[d.id]));

  /* Towns too small for the map's own labels. Add a tiny hometown along with several
     neighbours of similar size, so the answer is never the only extra name on the map. */
  window.EXTRA_TOWNS = [
    { name: "Lamotte-Beuvron", lat: 47.602, lng: 2.027 },
    { name: "Salbris", lat: 47.426, lng: 2.05 },
    { name: "La Ferté-Saint-Aubin", lat: 47.717, lng: 1.94 },
    { name: "Sully-sur-Loire", lat: 47.764, lng: 2.375 },
    { name: "Aubigny-sur-Nère", lat: 47.489, lng: 2.439 },
    { name: "Nouan-le-Fuzelier", lat: 47.535, lng: 2.036 },
    { name: "Neung-sur-Beuvron", lat: 47.535, lng: 1.805 },
    { name: "Cerdon", lat: 47.636, lng: 2.364 }
  ];
})();
