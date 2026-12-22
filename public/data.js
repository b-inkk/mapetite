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
      disputed: "Two families descended from the Moti Mahal founders each claim it, both in Delhi.",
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
      disputed: "Warwick and Drummondville both claim the first one. Any pin in Centre-du-Québec counts.",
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
    },

    /* ---------- Dishes 13 onward (added Nov 2026). Sources for each are listed in new-dishes.md. ---------- */
    {
      id: "mapo-tofu",
      name: "Mapo tofu",
      nameHint: "Mapo tofu",
      course: "Stir-fry · Braised",
      blurb: "Soft cubes of bean curd simmered in a glossy, bright red, oily sauce with minced meat. Fiery, salty and lip-numbing all at once.",
      region: "East Asia",
      continent: "Asia",
      common: ["Tofu", "Minced beef", "Garlic", "Spring onion", "Cornflour"],
      distinctive: ["Fermented broad-bean chilli paste", "Fermented black beans", "Sichuan peppercorns"],
      note: "Named after the woman who first served it in the 1860s or 70s: the pockmarked wife of an eatery owner near a busy bridge.",
      origin: { place: "Chengdu", country: "China", iso: "156", lat: 30.672, lng: 104.07, radiusKm: 40 },
      disputed: null,
      story: "The dish is tied to a small eatery opened in Chengdu in 1862 or 1874 by a couple named Chen, near the Wanfu bridge. Mrs Chen, nicknamed Chen Mapo (“pockmarked old woman Chen”), made a simple version with chilli, pork, tofu and Sichuan pepper. In the 1920s the restaurant's chef switched to beef and added fermented black beans. The Chen Mapo restaurant still trades in the city.",
      recipe: {
        serves: "Serves 3", time: "25 min",
        ingredients: ["400 g soft tofu, in 2 cm cubes", "120 g minced beef", "2 tbsp Pixian chilli bean paste (doubanjiang)", "1 tbsp fermented black beans, rinsed", "2 garlic cloves, chopped", "250 ml stock", "1 tbsp cornflour mixed with 2 tbsp water", "1 tsp ground roasted Sichuan peppercorns", "2 spring onions, sliced"],
        steps: [
          "Simmer the tofu cubes in lightly salted water for 2 minutes to firm them, then drain.",
          "Fry the beef in a little oil until crisp. Add the chilli bean paste and fry until the oil turns red, then the black beans and garlic.",
          "Pour in the stock, slide in the tofu and simmer gently for 5 minutes, nudging rather than stirring.",
          "Thicken with the cornflour mixture in two or three additions, then scatter with Sichuan pepper and spring onion. Serve with rice."
        ]
      },
      image: { url: W + "8/88/Chen_Mapo_Tofu.jpg/960px-Chen_Mapo_Tofu.jpg", author: "ZhengZhou", license: "CC BY-SA 4.0", page: C + "Chen_Mapo_Tofu.jpg" }
    },
    {
      id: "nachos",
      name: "Nachos",
      nameHint: "Nachos",
      course: "Snack · Baked",
      blurb: "Crisp wedges of fried corn tortilla, each topped with melted cheese and a slice of pickled chilli, served straight from the oven.",
      region: "North America",
      continent: "North America",
      common: ["Corn tortillas", "Frying oil", "Cheese"],
      distinctive: ["Pickled jalapeño slices"],
      note: "Improvised in 1943 by a maître d' who could not find the cook when a party of American officers' wives turned up hungry. It carries his nickname.",
      origin: { place: "Piedras Negras, Coahuila", country: "Mexico", iso: "484", lat: 28.7, lng: -100.5233, radiusKm: 40 },
      disputed: null,
      story: "In 1943 Ignacio “Nacho” Anaya was maître d' at the Victory Club in Piedras Negras, across the Rio Grande from Eagle Pass, Texas. When wives of officers from the nearby US Army post at Fort Duncan came in, he cut fried tortillas into triangles, added cheese and pickled jalapeños, and heated them. He called the plate “Nacho's Special”. His recipe was printed in a cookbook in 1954.",
      recipe: {
        serves: "Serves 4", time: "20 min",
        ingredients: ["8 corn tortillas, each cut into 4 wedges", "Oil for frying", "200 g Colby or mild cheddar, grated", "Pickled jalapeño slices", "Salt"],
        steps: [
          "Fry the tortilla wedges in hot oil until crisp and golden. Drain and salt lightly.",
          "Lay them in a single layer on a baking tray.",
          "Top each wedge with a little cheese and one jalapeño slice.",
          "Bake or grill at 200°C for 3 to 5 minutes, until the cheese melts. Serve at once."
        ]
      },
      image: { url: W + "8/87/Nachos-cheese.jpg/960px-Nachos-cheese.jpg", author: "chee.hong", license: "CC BY 2.0", page: C + "Nachos-cheese.jpg" }
    },
    {
      id: "sachertorte",
      name: "Sachertorte",
      nameHint: "Sachertorte",
      course: "Cake · Baked and glazed",
      blurb: "A dense, dark chocolate sponge with a thin layer of apricot jam under a hard, glossy chocolate glaze. Served with unsweetened whipped cream.",
      region: "Central Europe",
      continent: "Europe",
      common: ["Dark chocolate", "Butter", "Sugar", "Eggs", "Flour"],
      distinctive: ["Apricot jam", "Chocolate glaze", "Unsweetened whipped cream"],
      note: "The story goes that a 16-year-old kitchen apprentice created it in 1832, when a powerful prince demanded a new dessert for his guests.",
      origin: { place: "Vienna", country: "Austria", iso: "040", lat: 48.2039, lng: 16.3694, radiusKm: 40 },
      disputed: "Franz Sacher later dated it to the 1840s in Pressburg, now Bratislava. The 1832 Vienna date comes from his son.",
      story: "Franz Sacher was an apprentice in Prince Metternich's kitchen in Vienna. According to his son Eduard, who founded the Hotel Sacher, the cake was first made for the prince and his guests in 1832. No documents from the time confirm it, but the hotel still bakes it to a secret recipe.",
      recipe: {
        serves: "Serves 10", time: "2 hr, plus cooling",
        ingredients: ["130 g dark chocolate", "130 g butter, soft", "110 g icing sugar", "6 eggs, separated", "100 g caster sugar", "130 g plain flour", "200 g apricot jam, warmed and sieved", "For the glaze: 200 g sugar, 125 ml water, 150 g dark chocolate"],
        steps: [
          "Melt the chocolate. Beat the butter with the icing sugar, then beat in the yolks and the chocolate.",
          "Whisk the whites with the caster sugar to soft peaks. Fold into the chocolate mixture with the flour.",
          "Bake in a lined 24 cm tin at 170°C for about 55 minutes. Cool, slice in half and sandwich and coat with the apricot jam.",
          "Boil the sugar and water for 5 minutes, cool slightly, stir in the chocolate and pour over the cake in one go. Let it set and serve with whipped cream."
        ]
      },
      image: { url: W + "b/b8/Sachertorte_DSC03027.JPG/960px-Sachertorte_DSC03027.JPG", author: "David Monniaux", license: "CC BY-SA 3.0", page: C + "Sachertorte_DSC03027.JPG" }
    },
    {
      id: "thieboudienne",
      name: "Thieboudienne",
      nameHint: "Thieboudienne",
      course: "Rice · One-pot",
      blurb: "Broken rice cooked in a rich tomato and fish broth, crowned with stuffed fish steaks and whole vegetables. The crust at the bottom of the pot is the best bit.",
      region: "West Africa",
      continent: "Africa",
      common: ["Broken rice", "White fish", "Tomato paste", "Onion", "Carrot", "Cabbage"],
      distinctive: ["Cassava", "Dried fermented fish", "A stuffing of parsley, garlic and chilli", "Tamarind"],
      note: "Oral tradition credits a cook from a fishing quarter, whose rice and fish is said to have caught a colonial governor's attention.",
      origin: { place: "Saint-Louis", country: "Senegal", iso: "686", lat: 16.0326, lng: -16.4818, radiusKm: 40 },
      disputed: "Little is known about Penda Mbaye, the cook usually credited. Accounts place her anywhere from the 19th century to the 20th.",
      story: "The dish is traditionally attributed to Saint-Louis, the old colonial capital at the mouth of the Senegal River, in the 19th century. Local tradition names Penda Mbaye of the Guet Ndar fishing quarter as its creator. It is now the national dish of Senegal and was added to UNESCO's list of intangible cultural heritage in 2021.",
      recipe: {
        serves: "Serves 6", time: "2 hr",
        ingredients: ["1 kg firm white fish steaks (grouper if possible)", "500 g broken rice, rinsed", "Stuffing: a bunch of parsley, 4 garlic cloves, 1 chilli and 1 stock cube, pounded", "2 onions, chopped", "4 tbsp tomato paste", "1 piece dried fermented fish (guedj), optional", "2 carrots, 1 small cabbage, 1 cassava, 1 aubergine, in large pieces", "1 tbsp tamarind pulp", "150 ml groundnut oil"],
        steps: [
          "Cut slits in the fish and pack them with the stuffing. Brown the fish in the oil and set aside.",
          "Fry the onions in the same oil, add the tomato paste thinned with water and cook until dark. Add 2 litres of water, the dried fish and the vegetables, and simmer for 30 minutes.",
          "Return the fish for 15 minutes, then lift out the fish and vegetables and keep warm.",
          "Steam or cook the rice in the strained broth until it absorbs it, letting it catch on the bottom. Serve on one platter with the fish, vegetables, tamarind and the crust."
        ]
      },
      image: { url: W + "4/43/Ceebu_jen%2C_Senegalese_cuisine.JPG/960px-Ceebu_jen%2C_Senegalese_cuisine.JPG", author: "Alweaver2", license: "CC BY-SA 4.0", page: C + "Ceebu_jen,_Senegalese_cuisine.JPG" }
    },
    {
      id: "reina-pepiada",
      name: "Reina pepiada",
      nameHint: "Reina pepiada",
      course: "Street food · Griddled and stuffed",
      blurb: "A thick, griddled cornmeal pocket split open and stuffed with a creamy, pale green salad of shredded chicken and avocado.",
      region: "South America",
      continent: "South America",
      common: ["Pre-cooked corn flour", "Chicken", "Avocado", "Onion", "Lime"],
      distinctive: ["Mayonnaise", "Coriander"],
      note: "Created in 1955 by a family-run café to honour a local woman who had just been crowned the most beautiful in the world.",
      origin: { place: "Caracas", country: "Venezuela", iso: "862", lat: 10.496, lng: -66.88, radiusKm: 40 },
      disputed: "Accounts differ on which of the Álvarez family made it, but all place it in Caracas in 1955.",
      story: "In 1955 Susana Duijm became the first Venezuelan, and first Latin American, to win Miss World. The Álvarez family, who ran an arepa café near Sabana Grande in Caracas, created a new filling in her honour. “Reina” means queen and “pepiada” was slang of the day for a curvy beauty.",
      recipe: {
        serves: "Makes 6", time: "50 min",
        ingredients: ["2 chicken breasts, poached and shredded", "2 ripe avocados", "3 tbsp mayonnaise", "½ onion, finely chopped", "Juice of 1 lime", "A handful of coriander, chopped", "300 g pre-cooked white corn flour (harina P.A.N.)", "400 ml warm water", "1 tsp salt"],
        steps: [
          "Mash the avocados with the mayonnaise, lime, onion and coriander. Fold in the chicken and season.",
          "Mix the corn flour, water and salt into a soft dough. Rest for 5 minutes.",
          "Shape into six 1.5 cm thick discs. Cook on a dry griddle for 6 minutes a side, then bake at 180°C for 10 minutes until they sound hollow.",
          "Split each one open like a pitta and stuff generously."
        ]
      },
      image: { url: W + "b/bc/Arepa-reina-pepiada-arepasdelgringo.jpg/960px-Arepa-reina-pepiada-arepasdelgringo.jpg", author: "Mitdralla", license: "CC BY-SA 4.0", page: C + "Arepa-reina-pepiada-arepasdelgringo.jpg" }
    },
    {
      id: "lamington",
      name: "Lamington",
      nameHint: "Lamington",
      course: "Cake · Dipped and rolled",
      blurb: "Squares of light sponge cake dunked in thin chocolate icing and rolled in desiccated coconut until completely coated.",
      region: "Oceania",
      continent: "Oceania",
      common: ["Sponge or butter cake", "Icing sugar", "Cocoa powder", "Butter", "Milk"],
      distinctive: ["Desiccated coconut"],
      note: "Said to have been thrown together by a governor's French chef who had to feed unexpected guests with day-old sponge cake. It is named after his employer.",
      origin: { place: "Brisbane, Queensland", country: "Australia", iso: "036", lat: -27.4705, lng: 153.026, radiusKm: 40 },
      disputed: "Some say it was first served at Government House in Brisbane, others at Harlaxton House in Toowoomba, the governor's summer retreat.",
      alt: { place: "Toowoomba, Queensland", country: "Australia", iso: "036", lat: -27.5606, lng: 151.9539, radiusKm: 40 },
      story: "The cake is named after Lord Lamington, Governor of Queensland from 1896 to 1901, or possibly his wife. Most accounts credit his chef, Armand Galland, who cut up leftover sponge, dipped it in chocolate and rolled it in coconut. Galland's wife was from Tahiti, where coconut was common. The earliest known reference linking the cake to Lord Lamington dates from 1927.",
      recipe: {
        serves: "Makes 16", time: "1 hr, plus setting",
        ingredients: ["A 20 cm square sponge or butter cake, a day old", "400 g icing sugar", "40 g cocoa powder", "20 g butter, melted", "125 ml hot milk", "250 g desiccated coconut"],
        steps: [
          "Trim the cake and cut it into 16 squares. Chill for 30 minutes so it holds together.",
          "Sift the icing sugar and cocoa into a bowl and whisk in the butter and hot milk to a thin icing.",
          "Using two forks, dip each square in the icing, let the excess drip off, then roll it in coconut.",
          "Leave on a rack for an hour to set."
        ]
      },
      image: { url: W + "3/31/Lamingtons.jpg/960px-Lamingtons.jpg", author: "jules", license: "CC BY 2.0", page: C + "Lamingtons.jpg" }
    },
    {
      id: "vada-pav",
      name: "Vada pav",
      nameHint: "Vada pav",
      course: "Street food · Deep-fried",
      blurb: "A spiced potato dumpling fried in chickpea batter and squashed into a soft bread roll with fiery chutneys.",
      region: "South Asia",
      continent: "Asia",
      common: ["Potatoes", "Soft bread rolls", "Gram (chickpea) flour", "Green chillies", "Garlic"],
      distinctive: ["Mustard seeds", "Curry leaves", "Turmeric", "Dry garlic and coconut chutney"],
      note: "First sold outside a railway station in 1966, as cheap fuel for workers from the city's cotton mills.",
      origin: { place: "Dadar, Mumbai", country: "India", iso: "356", lat: 19.0178, lng: 72.8478, radiusKm: 40 },
      disputed: "Sudhakar Mhatre opened a similar stall around the same time, and Kalyan's Khidki Vada Pav also dates from the late 1960s. All are in the Mumbai area.",
      story: "Ashok Vaidya is often credited with opening the first vada pav stall outside Dadar station in 1966. The snack fed workers from the textile mills of central Mumbai: it was cheap, quick and, unlike curry and flatbread, easy to eat on a crowded train. It is now the city's signature snack.",
      recipe: {
        serves: "Makes 8", time: "45 min",
        ingredients: ["500 g potatoes, boiled and mashed", "4 garlic cloves, 3 green chillies and 2 cm ginger, crushed", "1 tsp mustard seeds", "10 curry leaves", "½ tsp turmeric", "150 g gram flour", "Oil for frying", "8 soft bread rolls (pav)", "Green chutney and dry garlic chutney"],
        steps: [
          "Fry the mustard seeds and curry leaves, add the garlic, chilli, ginger and turmeric, then stir into the potatoes with salt. Shape into 8 balls.",
          "Whisk the gram flour with a pinch of turmeric, salt and water to a thick batter.",
          "Dip the balls in the batter and deep-fry at 180°C until golden.",
          "Split the rolls, spread with both chutneys and press a hot vada into each. Serve with a fried green chilli."
        ]
      },
      image: { url: W + "4/4e/Vada_Pav-Indian_street_food.JPG/960px-Vada_Pav-Indian_street_food.JPG", author: "Rutvi Mistry", license: "CC BY-SA 4.0", page: C + "Vada_Pav-Indian_street_food.JPG" }
    },
    {
      id: "currywurst",
      name: "Currywurst",
      nameHint: "Currywurst",
      course: "Street food · Grilled",
      blurb: "A grilled pork sausage chopped into chunks, smothered in a warm, spiced tomato sauce and dusted with more spice. Served with chips or a bread roll.",
      region: "Central Europe",
      continent: "Europe",
      common: ["Pork sausage", "Tomato ketchup", "Onion", "Sugar"],
      distinctive: ["Curry powder", "Paprika", "Worcestershire sauce"],
      note: "Created in 1949 by a snack-stand owner, using ingredients she got from British soldiers in a city still in ruins.",
      origin: { place: "Charlottenburg, Berlin", country: "Germany", iso: "276", lat: 52.5068, lng: 13.3033, radiusKm: 40 },
      disputed: null,
      story: "Herta Heuwer obtained ketchup (or possibly Worcestershire sauce) and curry powder from British soldiers in 1949. She mixed them with other spices, poured the sauce over grilled pork sausage and sold it from her stand in Charlottenburg, West Berlin, to builders rebuilding the city. She patented her sauce as “Chillup” in 1951.",
      recipe: {
        serves: "Serves 4", time: "30 min",
        ingredients: ["4 pork sausages (bratwurst)", "1 onion, finely chopped", "300 ml tomato ketchup", "2 tbsp curry powder, plus extra to dust", "1 tsp sweet paprika", "1 tbsp Worcestershire sauce", "1 tbsp sugar", "Chips or bread rolls, to serve"],
        steps: [
          "Soften the onion in a little oil. Add the curry powder and paprika and fry for 1 minute.",
          "Stir in the ketchup, Worcestershire sauce, sugar and a splash of water. Simmer for 10 minutes, then blend smooth.",
          "Grill or fry the sausages until browned all over, then slice into thick chunks.",
          "Pour the hot sauce over the sausage, dust with more curry powder and serve with chips or a roll."
        ]
      },
      image: { url: W + "4/4d/20220430_currywurst.jpg/960px-20220430_currywurst.jpg", author: "Ziko van Dijk", license: "CC BY-SA 4.0", page: C + "20220430_currywurst.jpg" }
    },
    {
      id: "hawaiian-pizza",
      name: "Hawaiian pizza",
      nameHint: "________ pizza",
      course: "Flatbread · Baked",
      blurb: "A pizza with tomato sauce and melted cheese, topped with ham and sweet, juicy fruit. Possibly the most argued-about topping in the world.",
      region: "North America",
      continent: "North America",
      common: ["Pizza dough", "Tomato sauce", "Mozzarella"],
      distinctive: ["Ham", "Pineapple"],
      note: "Created in 1962 by a Greek immigrant restaurateur, inspired by the sweet-and-sour dishes his diner also served. The name comes from a brand of tinned fruit.",
      origin: { place: "Chatham, Ontario", country: "Canada", iso: "124", lat: 42.4048, lng: -82.191, radiusKm: 40 },
      disputed: "A “Hawaiian” pizza with pineapple and papaya but no ham was sold in Portland, Oregon, in 1957.",
      alt: { place: "Portland, Oregon", country: "United States", iso: "840", lat: 45.5152, lng: -122.6784, radiusKm: 40 },
      story: "Sam Panopoulos, born in Greece, ran the Satellite Restaurant in Chatham, Ontario. In 1962 he tried tinned pineapple on a pizza, inspired by the sweet-and-sour flavours of the Canadian-Chinese dishes he also cooked. It was slow to catch on. He named it after the brand of the tinned pineapple, not the islands.",
      recipe: {
        serves: "Makes 2", time: "30 min, plus proving",
        ingredients: ["500 g pizza dough", "200 ml tomato sauce", "250 g mozzarella, grated", "150 g cooked ham, torn", "200 g pineapple chunks, well drained", "Dried oregano"],
        steps: [
          "Heat the oven to its highest setting with a tray or stone inside.",
          "Stretch the dough into two thin rounds and spread with tomato sauce.",
          "Top with cheese, ham and pineapple, and a pinch of oregano.",
          "Bake for 8 to 10 minutes until the crust is browned and the cheese bubbles."
        ]
      },
      image: { url: W + "e/ea/Pizza_with_pineapple.jpg/960px-Pizza_with_pineapple.jpg", author: "Janine from Mililani, Hawaii", license: "CC BY 2.0", page: C + "Pizza_with_pineapple.jpg" }
    },
    {
      id: "hawawshi",
      name: "Hawawshi",
      nameHint: "Hawawshi",
      course: "Street food · Baked",
      blurb: "Round flatbread stuffed with spiced minced meat, onion and peppers, then baked until the bread is crisp and the juices soak through.",
      region: "North Africa",
      continent: "Africa",
      common: ["Flatbread", "Minced beef", "Onion", "Green pepper", "Tomato"],
      distinctive: ["Hot chillies", "Parsley", "Seven-spice mix"],
      note: "Named after a butcher who began selling it from his shop in 1971.",
      origin: { place: "Cairo", country: "Egypt", iso: "818", lat: 30.053, lng: 31.243, radiusKm: 40 },
      disputed: "Some writers link it to a stuffed bread in a 13th-century cookbook, Kitab al-Wusla ila al-Habib.",
      story: "According to the usual story, a butcher named Ahmed al-Hawawshi invented it in 1971 at his shop in the Tawfikiya market in downtown Cairo. It spread across the city and then the rest of Egypt, and is now also made at home.",
      recipe: {
        serves: "Makes 4", time: "45 min",
        ingredients: ["4 round flatbreads (baladi or pitta)", "500 g minced beef, not too lean", "1 onion, grated", "1 green pepper and 1 tomato, finely chopped", "1–2 hot chillies, chopped", "A handful of parsley, chopped", "1 tsp seven-spice (baharat)", "Oil or butter, for brushing"],
        steps: [
          "Mix the meat with the onion, pepper, tomato, chilli, parsley, spice and salt.",
          "Slit each bread along one side and spread the filling inside in an even, thin layer.",
          "Press flat and brush the outsides with oil or melted butter.",
          "Bake at 200°C for 20 minutes, turning once, until crisp. Cut into wedges."
        ]
      },
      image: { url: W + "9/99/Egyptian_meatloaf.jpg/960px-Egyptian_meatloaf.jpg", author: "Mkevy", license: "CC BY-SA 4.0", page: C + "Egyptian_meatloaf.jpg" }
    },
    {
      id: "chorrillana",
      name: "Chorrillana",
      nameHint: "Chorrillana",
      course: "Sharing plate · Fried",
      blurb: "A mountain of chips buried under strips of beef, soft caramelised onion and eggs, made to be shared from one big platter.",
      region: "South America",
      continent: "South America",
      common: ["Potatoes", "Beef", "Onion", "Eggs"],
      distinctive: ["Sliced sausages", "Oregano"],
      note: "Popular belief says it was first served around 1970 at a bohemian bar at the end of an alley, as a cheap plate young customers could share.",
      origin: { place: "Valparaíso", country: "Chile", iso: "152", lat: -33.0472, lng: -71.6127, radiusKm: 40 },
      disputed: "Another story says Chilean soldiers improvised it near Chorrillos, Peru, during the War of the Pacific (1881).",
      alt: { place: "Chorrillos, Lima", country: "Peru", iso: "604", lat: -12.1686, lng: -77.0252, radiusKm: 30 },
      story: "In Chile the dish is usually traced to J. Cruz, a bar in Valparaíso that was popular with poets and late-night drinkers. Around 1970 the owner wanted a cheap starter young customers could share, and scaled up a steak with chips, onions and eggs to feed a table.",
      recipe: {
        serves: "Serves 3–4", time: "40 min",
        ingredients: ["1 kg potatoes, cut into chips", "Oil for frying", "400 g beef steak, in thin strips", "2 onions, sliced", "2 frankfurters or chorizo, sliced (optional)", "3 eggs", "Pinch of oregano"],
        steps: [
          "Fry the chips until crisp and pile them on a large platter.",
          "Cook the onions slowly in oil until soft and golden.",
          "In a hot pan, sear the beef and sausages, season with salt and oregano, then add the onions.",
          "Scramble or fry the eggs in the same pan and tip everything over the chips."
        ]
      },
      image: { url: W + "7/70/Chorrillana_del_J_Cruz.jpg/960px-Chorrillana_del_J_Cruz.jpg", author: "Osmar Valdebenito", license: "CC BY-SA 2.0", page: C + "Chorrillana_del_J_Cruz.jpg" }
    },
    {
      id: "xiaolongbao",
      name: "Xiaolongbao",
      nameHint: "Xiaolongbao",
      course: "Dumpling · Steamed",
      blurb: "Delicate pleated dumplings with a thin skin that hides a mouthful of hot broth and a pork filling. Steamed in bamboo baskets.",
      region: "East Asia",
      continent: "Asia",
      common: ["Wheat flour", "Minced pork", "Ginger", "Spring onion"],
      distinctive: ["Pork-skin jelly", "Black vinegar", "Rice wine"],
      note: "Born in a market town on the edge of a great port city in the 19th century. The soup inside starts out as a cold jelly.",
      origin: { place: "Nanxiang, Shanghai", country: "China", iso: "156", lat: 31.297, lng: 121.313, radiusKm: 40 },
      disputed: "Soup-filled buns go back to Kaifeng in the Song dynasty, and Suzhou, Wuxi and Nanjing have their own styles.",
      alt: { place: "Kaifeng", country: "China", iso: "156", lat: 34.7972, lng: 114.3076, radiusKm: 40 },
      story: "Shanghai-style xiaolongbao began in Nanxiang, a town next to Shanghai that is now part of its Jiading district. They developed from the soup buns of Kaifeng, the Northern Song capital, and spread from Nanxiang into downtown Shanghai and then the world.",
      recipe: {
        serves: "Makes about 30", time: "2 hr, plus chilling",
        ingredients: ["300 g pork skin, simmered for 2 hr in 1 l water, then chilled into jelly", "300 g minced pork", "1 tbsp soy sauce and 1 tbsp Shaoxing rice wine", "1 tsp grated ginger and 1 spring onion, chopped", "250 g plain flour", "130 ml water", "Black vinegar and ginger shreds, to serve"],
        steps: [
          "Dice 200 g of the set jelly and mix with the pork, soy, wine, ginger and spring onion. Chill.",
          "Knead the flour and water into a smooth dough. Rest for 30 minutes, then roll into 30 very thin rounds.",
          "Put a spoonful of filling in each and pleat the edges into a closed swirl at the top (aim for 18 pleats).",
          "Steam on lined bamboo baskets for 8 minutes. Serve with black vinegar and ginger."
        ]
      },
      image: { url: W + "3/3a/A_Xiaolongbao_from_The_Modern_Shanghai.jpg/960px-A_Xiaolongbao_from_The_Modern_Shanghai.jpg", author: "Peachyeung316", license: "CC BY-SA 4.0", page: C + "A_Xiaolongbao_from_The_Modern_Shanghai.jpg" }
    },
    {
      id: "tiramisu",
      name: "Tiramisu",
      nameHint: "Tiramisu",
      course: "Dessert · Layered, chilled",
      blurb: "Layers of coffee-soaked sponge biscuits and a rich whipped cream of egg and soft fresh cheese, finished with a dusting of bitter cocoa.",
      region: "Southern Europe",
      continent: "Europe",
      common: ["Eggs", "Sugar", "Strong coffee", "Cocoa powder"],
      distinctive: ["Mascarpone", "Ladyfinger biscuits"],
      note: "Made famous by a restaurant whose owner's wife and pastry chef created it on Christmas Eve 1969. Its name is a cheerful command.",
      origin: { place: "Treviso", country: "Italy", iso: "380", lat: 45.6669, lng: 12.243, radiusKm: 40 },
      disputed: "Mario Cosolo served a “Tirime su” in Pieris, Friuli, from the 1940s, made with cream, sponge and Marsala rather than mascarpone and coffee.",
      alt: { place: "Pieris, Friuli-Venezia Giulia", country: "Italy", iso: "380", lat: 45.8133, lng: 13.4453, radiusKm: 30 },
      story: "The modern recipe is credited to Le Beccherie restaurant in Treviso, where owner Ado Campeol's wife Alba di Pillo and pastry chef Roberto Linguanotto created it on 24 December 1969. It is not found in cookbooks before the 1960s, and spread worldwide in the 1980s.",
      recipe: {
        serves: "Serves 6", time: "30 min, plus 6 hr chilling",
        ingredients: ["4 very fresh egg yolks", "100 g sugar", "500 g mascarpone", "300 ml strong espresso, cooled", "About 24 ladyfinger biscuits (savoiardi)", "Unsweetened cocoa powder"],
        steps: [
          "Whisk the yolks and sugar until pale and thick, then beat in the mascarpone until smooth.",
          "Dip the biscuits briefly in the coffee, one at a time, and lay half of them in a dish.",
          "Spread with half the cream, then repeat the layers.",
          "Chill for at least 6 hours and dust generously with cocoa before serving."
        ]
      },
      image: { url: W + "5/58/Tiramisu_-_Raffaele_Diomede.jpg/960px-Tiramisu_-_Raffaele_Diomede.jpg", author: "Raffaele Diomede", license: "CC BY 2.0", page: C + "Tiramisu_-_Raffaele_Diomede.jpg" }
    },
    {
      id: "cheesesteak",
      name: "Philly cheesesteak",
      nameHint: "______ cheesesteak",
      course: "Sandwich · Griddled",
      blurb: "Thin-shaved beef chopped on a hot griddle with onions, folded into melted cheese and piled into a long, soft roll.",
      region: "North America",
      continent: "North America",
      common: ["Beef (thin-sliced ribeye)", "Long bread roll", "Onions", "Oil"],
      distinctive: ["Cheese sauce or provolone"],
      note: "Two brothers who ran a hot-dog stand tried a chopped-beef sandwich in the early 1930s. A passing taxi driver told them to sell that instead.",
      origin: { place: "South Philadelphia", country: "United States", iso: "840", lat: 39.9334, lng: -75.1592, radiusKm: 40 },
      disputed: "The cheese came later, credited to “Cocky Joe” Lorenza, a manager at the brothers' Ridge Avenue branch.",
      story: "Pat and Harry Olivieri are usually credited with the sandwich, which they began selling at their hot-dog stand near South Philadelphia's Italian Market in the early 1930s. It was so popular that Pat opened a restaurant, Pat's King of Steaks, which still trades at the same corner.",
      recipe: {
        serves: "Makes 2", time: "20 min",
        ingredients: ["400 g ribeye, frozen for 30 minutes then shaved thin", "1 onion, thinly sliced", "2 long, soft hoagie rolls", "4 slices provolone or 100 ml warm cheese sauce", "Oil, salt and pepper"],
        steps: [
          "Fry the onion on a hot griddle or pan until soft and browning. Push it aside.",
          "Add the beef in a thin layer, season, and chop it with two spatulas as it cooks, about 2 minutes.",
          "Mix in the onions, divide into two piles and lay the cheese on top to melt.",
          "Open the rolls over each pile and scoop everything in with a spatula."
        ]
      },
      image: { url: W + "f/f3/Philly_cheesesteak_sandwich%2C_Philadelphia%2C_Pennsylvania%2C_USA_-_20120502.jpg/960px-Philly_cheesesteak_sandwich%2C_Philadelphia%2C_Pennsylvania%2C_USA_-_20120502.jpg", author: "Smuconlaw", license: "CC BY-SA 4.0", page: C + "Philly_cheesesteak_sandwich,_Philadelphia,_Pennsylvania,_USA_-_20120502.jpg" }
    },
    {
      id: "dim-sim",
      name: "Dim sim",
      nameHint: "Dim sim",
      course: "Dumpling · Steamed or deep-fried",
      blurb: "A chunky, open-topped dumpling of pork and cabbage in a thick wrapper, steamed or deep-fried and doused in soy sauce.",
      region: "Oceania",
      continent: "Oceania",
      common: ["Minced pork", "Cabbage", "Onion", "Soy sauce", "Wheat wrappers"],
      distinctive: ["Prawns", "Water chestnuts"],
      note: "Credited to a Chinese-Australian restaurateur who in the 1940s made a dumpling bigger and sturdier, then sold it by the thousand to fish-and-chip shops.",
      origin: { place: "Melbourne", country: "Australia", iso: "036", lat: -37.811, lng: 144.968, radiusKm: 40 },
      disputed: "The name was in print by 1928, so similar dumplings came before him. His daughter credits him with the shape and mass production, not the invention.",
      story: "William Chen Wing Young, whose family came from Guangdong, is credited with developing the dim sim in Melbourne around 1945 and producing it commercially. His recipe used pork, prawns, water chestnuts, spring onion and soy. Melbourne's fish-and-chip shops took it up and it became an Australian takeaway staple.",
      recipe: {
        serves: "Makes 16", time: "1 hr",
        ingredients: ["400 g fatty minced pork", "100 g raw prawns, chopped", "150 g cabbage, finely chopped and squeezed dry", "4 water chestnuts, chopped", "2 spring onions, chopped", "2 tbsp soy sauce, plus extra to serve", "1 tsp sugar and 1 tsp cornflour", "16 round wonton or gow gee wrappers"],
        steps: [
          "Mix everything except the wrappers with salt and white pepper, beating until sticky.",
          "Put a heaped spoonful in the centre of each wrapper and gather the sides up around it, leaving the top open. Squeeze gently into a cylinder.",
          "Steam for 15 minutes.",
          "Eat as they are, or deep-fry the steamed dim sims at 180°C until golden. Serve with soy sauce."
        ]
      },
      image: { url: W + "e/e2/Fried_and_steamed_dim_sim_%28cropped%29.jpg/960px-Fried_and_steamed_dim_sim_%28cropped%29.jpg", author: "Finbar.concaig", license: "CC BY-SA 4.0", page: C + "Fried_and_steamed_dim_sim_(cropped).jpg" }
    },
    {
      id: "sisig",
      name: "Sisig",
      nameHint: "Sisig",
      course: "Pulutan · Boiled, grilled, then sizzled",
      blurb: "Chopped pork, boiled, grilled and then crisped, served crackling on a sizzling iron plate with onions, chilli and a sour dressing.",
      region: "Southeast Asia",
      continent: "Asia",
      common: ["Pork", "Onion", "Vinegar", "Chillies"],
      distinctive: ["Pig's ears and cheeks", "Calamansi (a small sour citrus)", "Chicken liver"],
      note: "Reinvented in 1974 by a woman later crowned its “queen”, who served grilled pig's-head trimmings on hot iron plates near a former US air base.",
      origin: { place: "Angeles City, Pampanga", country: "Philippines", iso: "608", lat: 15.145, lng: 120.5887, radiusKm: 40 },
      disputed: null,
      story: "The word is old: a 1732 dictionary of the Kapampangan language defines sisig as a sour salad of green papaya or guava. The sizzling pork version is credited to Lucia Cunanan, “Aling Lucing”, of Angeles City, who in 1974 began serving grilled, chopped pig's ears and cheeks with vinegar, calamansi, onion and chicken liver on hot plates. The city declared it a heritage dish in 2017.",
      recipe: {
        serves: "Serves 4", time: "2 hr",
        ingredients: ["1 kg pig's ears and cheeks (or pork belly)", "150 g chicken livers", "2 onions, finely chopped", "4 bird's-eye chillies, chopped", "4 tbsp cane vinegar", "Juice of 6 calamansi (or 2 limes)", "Soy sauce, salt and pepper"],
        steps: [
          "Simmer the pork in salted water for about 1 hour until tender. Drain and dry.",
          "Grill the pork and the livers over charcoal or under a hot grill until charred and crisp.",
          "Chop everything finely and mix with the onions, chillies, vinegar, calamansi and seasoning.",
          "Heat an iron plate or skillet until smoking, add a little oil, and serve the sisig sizzling on it."
        ]
      },
      image: { url: W + "d/d7/Authentic_Kapampangan_Sisig.jpg/960px-Authentic_Kapampangan_Sisig.jpg", author: "Joy L. Cruz", license: "CC BY-SA 4.0", page: C + "Authentic_Kapampangan_Sisig.jpg" }
    },
    {
      id: "tangia",
      name: "Tangia",
      nameHint: "Tangia",
      course: "Braise · Slow-cooked in embers",
      blurb: "Meat sealed in a tall clay urn with garlic, spices and preserved lemon, then left in hot embers for hours until it falls apart.",
      region: "North Africa",
      continent: "Africa",
      common: ["Beef or lamb", "Garlic", "Olive oil"],
      distinctive: ["Preserved lemon", "Saffron", "Whole cumin"],
      note: "Cooked not in a kitchen but in the ashes of a neighbourhood bathhouse furnace, overnight. It is named after its pot.",
      origin: { place: "Marrakesh", country: "Morocco", iso: "504", lat: 31.6295, lng: -7.9811, radiusKm: 40 },
      disputed: null,
      story: "Tangia comes from Marrakesh and takes its name from the narrow clay amphora it cooks in. Meat, preserved lemon, garlic, cumin and saffron go into the jar, the top is sealed with paper, and it is left for hours in hot embers: traditionally overnight in the ashes of a household hearth or the furnace that heats a hammam.",
      recipe: {
        serves: "Serves 4", time: "15 min, plus 6 hr",
        ingredients: ["1 kg lamb shank or beef shin, in large pieces", "1 preserved lemon, quartered", "1 head of garlic, cloves peeled", "1 tsp whole cumin seeds", "A pinch of saffron, steeped in 150 ml water", "2 tbsp olive oil", "1 tsp salt"],
        steps: [
          "Put everything into a clay pot or a deep casserole and mix well with your hands.",
          "Seal the top tightly with baking paper and foil (or the lid).",
          "Cook at 120°C for 6 hours, or in the embers of a fire, without opening.",
          "Tip out onto a plate and serve with bread to mop up the juices."
        ]
      },
      image: { url: W + "8/89/Tangia_in_Marrakech_01.jpg/960px-Tangia_in_Marrakech_01.jpg", author: "Adam Harangozó", license: "CC BY-SA 4.0", page: C + "Tangia_in_Marrakech_01.jpg" }
    },
    {
      id: "bauru",
      name: "Bauru sandwich",
      nameHint: "_____ sandwich",
      course: "Sandwich · Hot",
      blurb: "A crusty roll hollowed out and filled with thin roast beef, tomato, pickled cucumber and a pool of soft melted cheese.",
      region: "South America",
      continent: "South America",
      common: ["Crusty bread roll", "Roast beef", "Tomato", "Cheese"],
      distinctive: ["Pickled cucumber", "Cheese melted in a water bath"],
      note: "Ordered to his own specifications in 1934 by a law student. It is named after his nickname, which came from his hometown.",
      origin: { place: "São Paulo", country: "Brazil", iso: "076", lat: -23.543, lng: -46.638, radiusKm: 40 },
      disputed: "The town of Bauru, 330 km inland, made it its official sandwich, though it was first made in the state capital.",
      alt: { place: "Bauru", country: "Brazil", iso: "076", lat: -22.3147, lng: -49.0606, radiusKm: 40 },
      story: "In 1934 Casimiro Pinto Neto, a student at the São Paulo law school who was nicknamed “Bauru” after his hometown, walked into Ponto Chic, a student hangout, and asked the cook to make a sandwich to his own recipe. It became the bar's best seller. Ponto Chic still serves it.",
      recipe: {
        serves: "Makes 2", time: "15 min",
        ingredients: ["2 crusty French-style rolls", "150 g thin-sliced roast beef", "150 g mozzarella", "1 tomato, sliced", "1 pickled cucumber, sliced", "Oregano and salt"],
        steps: [
          "Split the rolls and pull out most of the soft crumb.",
          "Melt the cheese in a bowl set over simmering water, stirring, until soft and stretchy.",
          "Warm the roast beef in a pan and lay it in the rolls with the tomato and pickle. Season with oregano and salt.",
          "Spoon the melted cheese over the filling, close and serve hot."
        ]
      },
      image: { url: W + "5/5c/Sandu%C3%ADche_Bauru.jpg/960px-Sandu%C3%ADche_Bauru.jpg", author: "Rodrigoalves11", license: "CC BY-SA 4.0", page: C + "Sandu%C3%ADche_Bauru.jpg" }
    },
    {
      id: "cassoulet",
      name: "Cassoulet",
      nameHint: "Cassoulet",
      course: "Stew · Slow-baked",
      blurb: "White beans slow-baked in an earthenware dish with sausages, pork and preserved duck until a golden crust forms on top.",
      region: "Western Europe",
      continent: "Europe",
      common: ["Dried white beans", "Pork", "Sausages", "Garlic", "Onion"],
      distinctive: ["Duck or goose confit", "Pork rind"],
      note: "Tradition says it was first cooked in 1355 by townspeople under siege, who pooled their last provisions to feed the defenders.",
      origin: { place: "Castelnaudary", country: "France", iso: "250", lat: 43.3183, lng: 1.9539, radiusKm: 50 },
      disputed: "Carcassonne and Toulouse each call their own version the true one.",
      story: "According to tradition, the dish was invented in Castelnaudary in 1355, when the town was besieged by the English during the Hundred Years' War. It takes its name from the cassole, the clay pot it bakes in, once made in the nearby village of Issel. The beans themselves came later: medieval versions used broad beans.",
      recipe: {
        serves: "Serves 6", time: "4 hr, plus soaking",
        ingredients: ["600 g dried white beans (lingot or cannellini), soaked overnight", "200 g pork rind and 300 g pork belly", "4 confit duck legs", "6 Toulouse sausages", "1 onion, 1 carrot and 6 garlic cloves", "A bouquet garni"],
        steps: [
          "Simmer the beans with the pork rind, belly, onion, carrot, garlic and herbs in water for 1 hour.",
          "Brown the sausages and the duck legs in a little duck fat.",
          "Layer the beans, meats and rind in a deep earthenware dish and add cooking liquid to just cover.",
          "Bake at 150°C for about 3 hours. Each time a crust forms, break it and push it under; tradition says seven times."
        ]
      },
      image: { url: W + "a/a5/Bowl_of_cassoulet.JPG/960px-Bowl_of_cassoulet.JPG", author: "BrokenSphere", license: "CC BY-SA 3.0", page: C + "Bowl_of_cassoulet.JPG" }
    },
    {
      id: "doubles",
      name: "Doubles",
      nameHint: "Doubles",
      course: "Street food · Fried",
      blurb: "Two small, soft fried flatbreads around a scoop of curried chickpeas, finished with sweet, sour and fiery sauces.",
      region: "Caribbean",
      continent: "North America",
      common: ["Flour", "Chickpeas", "Turmeric", "Garlic", "Cumin"],
      distinctive: ["Fried turmeric flatbreads", "Tamarind sauce", "Cucumber chutney", "Scotch bonnet pepper sauce"],
      note: "First sold in 1936 by a husband and wife. The name came from what their customers kept asking for.",
      origin: { place: "Princes Town", country: "Trinidad and Tobago", iso: "780", lat: 10.269, lng: -61.379, radiusKm: 40 },
      disputed: null,
      story: "Emamool “Mamoodeen” Deen and his wife Raheeman Rasulan Deen began selling curried chickpeas on a fried flatbread in Princes Town, Trinidad, in 1936. Customers started asking for a second flatbread, and the snack became “doubles”. It may have been inspired by the north Indian dish chole bhature.",
      recipe: {
        serves: "Makes 12", time: "1 hr 30 min",
        ingredients: ["Bara: 300 g plain flour, 1 tsp each turmeric, yeast, sugar and salt, 200 ml warm water", "2 × 400 g tins chickpeas, drained", "1 onion and 4 garlic cloves, chopped", "2 tbsp curry powder and 1 tsp ground cumin", "Oil for frying", "Tamarind sauce, cucumber chutney and pepper sauce"],
        steps: [
          "Mix the bara ingredients into a soft, sticky dough and leave to rise for 1 hour.",
          "Fry the onion, garlic, curry powder and cumin, add the chickpeas and 400 ml water, and simmer until very soft and saucy.",
          "With oiled hands, flatten small balls of dough into 10 cm rounds and fry for 20 seconds a side until puffed.",
          "Lay two bara side by side, spoon chickpeas over one, add the sauces and fold the other on top."
        ]
      },
      image: { url: W + "3/3b/FOOD_Doubles_2.jpg/960px-FOOD_Doubles_2.jpg", author: "Grueslayer", license: "CC BY-SA 4.0", page: C + "FOOD_Doubles_2.jpg" }
    },
    {
      id: "budae-jjigae",
      name: "Army base stew",
      nameHint: "____ ____ stew",
      course: "Stew · Cooked at the table",
      blurb: "A bubbling red stew of fermented cabbage, chilli paste and instant noodles, packed with processed meats and topped with a slice of melting cheese.",
      region: "East Asia",
      continent: "Asia",
      common: ["Kimchi", "Instant noodles", "Tofu", "Spring onion", "Garlic"],
      distinctive: ["Spam", "Hot dogs", "Baked beans", "Processed cheese slice", "Chilli paste (gochujang)"],
      note: "Born in the hungry years after a war, using processed meat smuggled out of foreign military camps.",
      origin: { place: "Uijeongbu", country: "South Korea", iso: "410", lat: 37.7381, lng: 127.0337, radiusKm: 40 },
      disputed: "Pyeongtaek, Munsan and Dongducheon, all US base towns, also claim it.",
      alt: { place: "Pyeongtaek", country: "South Korea", iso: "410", lat: 36.9921, lng: 127.1129, radiusKm: 30 },
      story: "After the Korean War, food was scarce and American goods like Spam and sausages could only be had from US army bases, often through the black market. Cooks added them to spicy Korean stew. Uijeongbu, north of Seoul beside several US camps, claims to have first made it and has a street lined with restaurants serving it.",
      recipe: {
        serves: "Serves 3", time: "25 min",
        ingredients: ["200 g Spam, sliced", "3 hot dogs, sliced", "150 g kimchi", "150 g tofu, sliced", "3 tbsp baked beans", "1 tbsp gochujang, 1 tbsp chilli flakes, 2 garlic cloves and 1 tbsp soy sauce, mixed", "1 pack instant ramen noodles", "1 slice processed cheese", "700 ml anchovy stock or water", "2 spring onions"],
        steps: [
          "Arrange the Spam, hot dogs, kimchi, tofu, beans and spring onion in sections in a wide shallow pot.",
          "Put the chilli paste mixture in the middle and pour in the stock.",
          "Bring to the boil at the table on a portable burner, then add the noodles.",
          "When the noodles are nearly done, lay the cheese on top and eat straight from the pot."
        ]
      },
      image: { url: W + "8/82/Budae_jjigae_%2828587380901%29.jpg/960px-Budae_jjigae_%2828587380901%29.jpg", author: "T.Tseng", license: "CC BY 2.0", page: C + "Budae_jjigae_(28587380901).jpg" }
    },
    {
      id: "francesinha",
      name: "Francesinha",
      nameHint: "Francesinha",
      course: "Sandwich · Baked in sauce",
      blurb: "A towering sandwich of steak, ham and sausages, sealed under melted cheese and drowned in a hot, spiced beer and tomato sauce.",
      region: "Southern Europe",
      continent: "Europe",
      common: ["Sliced bread", "Steak", "Ham", "Sausage", "Cheese", "Tomato"],
      distinctive: ["Beer-based sauce", "Cured pork sausage (linguiça)", "Fried egg on top"],
      note: "Created in 1953 by a returning emigrant who wanted to adapt a toasted ham-and-cheese sandwich he had eaten abroad.",
      origin: { place: "Porto", country: "Portugal", iso: "620", lat: 41.149, lng: -8.607, radiusKm: 40 },
      disputed: null,
      story: "Daniel David da Silva came home from France and Belgium and set out to adapt the croque monsieur to Portuguese tastes. In 1953 he introduced it, with local meats and his own beer-and-tomato sauce, at A Regaleira, a restaurant on Rua do Bonjardim in Porto. It is now found throughout Portugal but remains the city's dish.",
      recipe: {
        serves: "Makes 2", time: "45 min",
        ingredients: ["4 thick slices of white bread", "2 thin beef steaks", "2 linguiça or chipolata sausages, split", "4 slices ham", "8 slices mild cheese", "Sauce: 330 ml lager, 200 ml beef stock, 2 tbsp tomato paste, 1 bay leaf, 1 tbsp port, chilli flakes, 1 tbsp cornflour", "2 eggs (optional)"],
        steps: [
          "Simmer the sauce ingredients, except the cornflour, for 15 minutes. Thicken with the cornflour mixed with a little water.",
          "Fry the steaks and sausages.",
          "Stack bread, ham, sausage, steak and bread again. Cover the top and sides with cheese slices.",
          "Bake at 200°C until the cheese melts, top with a fried egg if you like, and pour the hot sauce around. Serve with chips."
        ]
      },
      image: { url: W + "7/7c/Francesinha_at_O_Afonso_%2851706945083%29.jpg/960px-Francesinha_at_O_Afonso_%2851706945083%29.jpg", author: "Bex Walton", license: "CC BY 2.0", page: C + "Francesinha_at_O_Afonso_(51706945083).jpg" }
    },
    {
      id: "pollo-a-la-brasa",
      name: "Peruvian roast chicken",
      nameHint: "Peruvian roast chicken",
      course: "Roast · Spit-roasted over charcoal",
      blurb: "Whole chickens marinated in a dark, garlicky spice paste and spit-roasted over charcoal, served with thick chips and creamy chilli sauces.",
      region: "South America",
      continent: "South America",
      common: ["Whole chicken", "Garlic", "Cumin", "Soy sauce", "Potatoes"],
      distinctive: ["Red chilli paste (ají panca)", "Black mint (huacatay)", "Yellow chilli mayonnaise"],
      note: "Developed in 1950 by a Swiss immigrant who had stayed on after the Second World War. At first customers ate it with their hands.",
      origin: { place: "Lima", country: "Peru", iso: "604", lat: -12.01, lng: -76.88, radiusKm: 40 },
      disputed: null,
      story: "Roger Schuler, a Swiss national who settled in Lima after finding it hard to return home during the Second World War, developed the charcoal spit method in 1950 with his business partners. He opened La Granja Azul in Santa Clara, on the eastern edge of Lima, and a fellow Swiss, Franz Ulrich, built him a rotisserie oven. Spices were added over time; the first version used only salt.",
      recipe: {
        serves: "Serves 4", time: "1 hr 30 min, plus marinating",
        ingredients: ["1 whole chicken", "4 garlic cloves", "2 tbsp ají panca paste", "1 tbsp each ground cumin and paprika", "2 tbsp soy sauce", "Juice of 1 lime", "1 tbsp dried huacatay or oregano", "Chips and salad, to serve"],
        steps: [
          "Blend everything except the chicken into a paste.",
          "Rub it all over and under the skin of the chicken and marinate overnight.",
          "Roast on a spit over charcoal, or at 200°C on a rack, for about 1 hour 15 minutes, until dark and crisp.",
          "Rest for 10 minutes, cut into quarters and serve with chips, salad and chilli mayonnaise."
        ]
      },
      image: { url: W + "1/1e/Un_cuarto_de_Pollo_a_la_Brasa.JPG/960px-Un_cuarto_de_Pollo_a_la_Brasa.JPG", author: "Dtarazona", license: "CC BY-SA 3.0", page: C + "Un_cuarto_de_Pollo_a_la_Brasa.JPG" }
    },
    {
      id: "gatsby",
      name: "Gatsby",
      nameHint: "Gatsby",
      course: "Sandwich · Shared",
      blurb: "A giant bread roll stuffed with soft, vinegary chips, meat and pickle, cut into sections and shared among friends.",
      region: "Southern Africa",
      continent: "Africa",
      common: ["Long bread roll", "Chips", "Vinegar", "Lettuce"],
      distinctive: ["Polony sausage", "Mango pickle (achaar)", "Peri-peri or masala sauce"],
      note: "Improvised in 1976 to feed workers renovating a takeaway shop. One of them named it after a film showing at a nearby cinema.",
      origin: { place: "Athlone, Cape Town", country: "South Africa", iso: "710", lat: -33.96, lng: 18.505, radiusKm: 40 },
      disputed: null,
      story: "In 1976 Rashaad Pandy, who ran a food shop in Athlone on the Cape Flats, filled a large round loaf with slap chips, polony and achaar for the men helping renovate his shop. One of them, “Froggy”, called it a “Gatsby smash”, after The Great Gatsby, then showing at an Athlone cinema. Pandy put it on the menu and it later moved to a long roll.",
      recipe: {
        serves: "Serves 4", time: "40 min",
        ingredients: ["1 long French loaf (about 60 cm)", "800 g potatoes, cut into thick chips", "Oil for frying", "Malt vinegar and salt", "200 g polony or masala steak", "Shredded lettuce and sliced tomato", "4 tbsp mango achaar", "Peri-peri sauce"],
        steps: [
          "Fry the chips until soft and golden, then toss with plenty of vinegar and salt.",
          "Fry the polony slices (or steak) until browned.",
          "Split the loaf lengthways and fill with lettuce, tomato, meat, achaar and a thick layer of chips.",
          "Drizzle with sauce, press closed and cut into four pieces to share."
        ]
      },
      image: { url: W + "6/6e/Root44_3_cropped.jpg/960px-Root44_3_cropped.jpg", author: "HelenOnline", license: "CC BY-SA 3.0", page: C + "Root44_3_cropped.jpg" }
    },
    {
      id: "chilli-crab",
      name: "Chilli crab",
      nameHint: "Chilli crab",
      course: "Seafood · Stir-fried",
      blurb: "Whole mud crabs stir-fried in a thick, sweet, tangy and gently fiery red sauce, with fried buns to mop it up.",
      region: "Southeast Asia",
      continent: "Asia",
      common: ["Crab", "Tomato sauce", "Garlic", "Ginger", "Eggs"],
      distinctive: ["Chilli paste (sambal)", "Fried buns (mantou)"],
      note: "First sold from a pushcart beside a river in 1956 by a woman whose husband caught the crabs.",
      origin: { place: "Kallang, Singapore", country: "Singapore", iso: "702", lat: 1.307, lng: 103.87, radiusKm: 40 },
      disputed: "Malaysia also claims it, and spicy crab dishes in the region are older.",
      story: "In the 1950s Cher Yam Tian began stir-frying crabs caught by her husband, Lim Choon Ngee, in tomato sauce and chilli. In 1956 they started selling it from a pushcart along the Kallang River, and in 1963 opened Palm Beach Seafood. In the 1960s chef Hooi Kok Wai added sambal, egg and vinegar to create the thicker, tangier sauce known today.",
      recipe: {
        serves: "Serves 2–3", time: "40 min",
        ingredients: ["1.5 kg mud crab, cleaned and cut into pieces", "4 garlic cloves, 3 cm ginger and 4 red chillies, pounded", "2 tbsp sambal", "6 tbsp tomato ketchup", "2 tbsp sugar", "1 tbsp vinegar", "300 ml water", "1 tbsp cornflour mixed with water", "2 eggs, beaten", "Fried mantou buns, to serve"],
        steps: [
          "Fry the crab pieces in hot oil for a few minutes until they turn red. Remove.",
          "Fry the garlic, ginger and chilli paste with the sambal until fragrant.",
          "Add the ketchup, sugar, vinegar and water, return the crab, cover and cook for 8 minutes.",
          "Thicken with the cornflour, then stir in the eggs in ribbons. Serve with fried buns."
        ]
      },
      image: { url: "https://upload.wikimedia.org/wikipedia/commons/c/c6/Chilli_crab-02.jpg", author: "megawatts86", license: "CC BY-SA 2.0", page: C + "Chilli_crab-02.jpg" }
    },
    {
      id: "chiles-en-nogada",
      name: "Chiles en nogada",
      nameHint: "Chiles en nogada",
      course: "Main · Stuffed, served at room temperature",
      blurb: "Roasted green chillies stuffed with meat and fruit, covered in a pale walnut cream and scattered with jewel-red seeds and green herbs.",
      region: "North America",
      continent: "North America",
      common: ["Large mild green chillies", "Minced pork and beef", "Onion", "Garlic", "Tomato"],
      distinctive: ["Fresh walnuts", "Pomegranate seeds", "Peach, apple and pear", "Parsley"],
      note: "Said to have been first made by convent nuns in 1821 for a general celebrating independence. Its colours match the new flag.",
      origin: { place: "Puebla", country: "Mexico", iso: "484", lat: 19.0414, lng: -98.2063, radiusKm: 40 },
      disputed: "Historians differ on which convent made it first: the Augustinian nuns of Santa Mónica or the Poor Clares.",
      story: "The traditional chile en nogada comes from Puebla. It is said to have been served for the first time to Agustín de Iturbide when he passed through the city after signing the Treaty of Córdoba, which secured Mexico's independence in 1821. Its green, white and red echo the Mexican flag.",
      recipe: {
        serves: "Serves 6", time: "2 hr",
        ingredients: ["6 poblano chillies", "500 g mixed minced pork and beef", "1 onion, 2 garlic cloves and 2 tomatoes, chopped", "1 peach, 1 apple and 1 pear, diced", "2 tbsp raisins and 2 tbsp almonds", "Nogada: 150 g fresh walnuts (skinned), 100 g fresh cheese, 200 ml milk, 1 tbsp sugar, splash of sherry", "Seeds of 1 pomegranate", "Parsley leaves"],
        steps: [
          "Char the chillies over a flame, sweat in a bag, peel, then slit and remove the seeds.",
          "Brown the meat with the onion and garlic, add the tomato, fruit, raisins and almonds and cook until thick.",
          "Blend the nogada ingredients until smooth. Season with a pinch of salt.",
          "Stuff the chillies, cover with the walnut sauce and scatter with pomegranate and parsley. Serve at room temperature."
        ]
      },
      image: { url: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Chile_en_nogada24.jpg", author: "Jessica Toledo", license: "CC BY-SA 4.0", page: C + "Chile_en_nogada24.jpg" }
    },
    {
      id: "chicken-tikka-masala",
      name: "Chicken tikka masala",
      nameHint: "Chicken tikka masala",
      course: "Curry · Grilled, then sauced",
      blurb: "Chunks of marinated, oven-charred chicken served in a creamy, orange-red, gently spiced tomato sauce.",
      region: "Northern Europe",
      continent: "Europe",
      common: ["Chicken", "Yoghurt", "Tomatoes", "Onion", "Cream", "Ginger and garlic"],
      distinctive: ["Garam masala", "Paprika", "Ground coriander"],
      note: "Said to have been improvised for a customer who complained that his grilled chicken was too dry and asked for some gravy.",
      origin: { place: "Glasgow", country: "United Kingdom", iso: "826", lat: 55.873, lng: -4.283, radiusKm: 40 },
      disputed: "Others credit Bangladeshi chefs across Britain in the 1960s, and a London restaurateur calls the tomato-soup story a tale for journalists.",
      story: "The best-known account credits Ali Ahmed Aslam of the Shish Mahal restaurant in Glasgow, who is said to have made a sauce from tinned tomato soup and spices for a customer who wanted something with his chicken tikka. Food historians are divided, but agree the dish was created in Britain. It has been called a British national dish.",
      recipe: {
        serves: "Serves 4", time: "1 hr, plus marinating",
        ingredients: ["700 g chicken breast, cubed", "150 g yoghurt", "1 tbsp ginger-garlic paste", "2 tsp garam masala", "2 tsp paprika", "1 onion, finely chopped", "400 g tinned tomatoes, blended", "1 tsp ground coriander", "150 ml double cream"],
        steps: [
          "Marinate the chicken in yoghurt, ginger-garlic paste, half the garam masala, half the paprika and salt for 2 hours.",
          "Thread onto skewers and grill or roast at high heat until charred.",
          "Fry the onion until golden, add the remaining spices and the tomatoes, and simmer for 15 minutes.",
          "Stir in the cream and the chicken and simmer for 5 minutes. Serve with rice and naan."
        ]
      },
      image: { url: W + "0/00/Chicken_tikka_masala_%28cropped%29.jpg/960px-Chicken_tikka_masala_%28cropped%29.jpg", author: "Michael Hays", license: "CC BY 2.0", page: C + "Chicken_tikka_masala_(cropped).jpg" }
    },
    {
      id: "pie-floater",
      name: "Pie floater",
      nameHint: "Pie floater",
      course: "Late-night snack · Baked and simmered",
      blurb: "A hot meat pie sitting in a bowl of thick green pea soup and splashed with tomato sauce.",
      region: "Oceania",
      continent: "Oceania",
      common: ["Minced beef", "Pastry", "Onion", "Stock"],
      distinctive: ["Dried green split peas", "Tomato sauce"],
      note: "Sold late at night from horse-drawn pie carts on the city's streets from the late 19th century.",
      origin: { place: "Adelaide", country: "Australia", iso: "036", lat: -34.9285, lng: 138.6007, radiusKm: 40 },
      disputed: "Port Pirie, 200 km north, also claims it, citing a 1914 newspaper advert for pie floaters.",
      alt: { place: "Port Pirie", country: "Australia", iso: "036", lat: -33.1858, lng: 138.0169, radiusKm: 40 },
      story: "The pie floater is believed to date from the 1890s and became the signature meal of Adelaide's street pie carts, which served night owls into the small hours. In 2003 it was named a South Australian Heritage Icon.",
      recipe: {
        serves: "Serves 4", time: "1 hr 30 min",
        ingredients: ["4 meat pies (shop-bought or homemade)", "400 g dried green split peas, rinsed", "1 onion, chopped", "1.5 l chicken or ham stock", "Tomato sauce, to serve"],
        steps: [
          "Simmer the split peas and onion in the stock for about 1 hour, until they collapse. Season and whisk to a thick soup.",
          "Heat the pies in the oven at 190°C for 20 minutes.",
          "Ladle the pea soup into wide bowls.",
          "Turn a pie upside down into each bowl and finish with a swirl of tomato sauce."
        ]
      },
      image: { url: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Pie_floater.jpg", author: "Sj", license: "Copyrighted free use", page: C + "Pie_floater.jpg" }
    },
    {
      id: "cao-lau",
      name: "Cao lau",
      nameHint: "Cao lau",
      course: "Noodles · Dressed",
      blurb: "Chewy, golden noodles in a little dark gravy, topped with sliced pork, fresh herbs and crunchy fried noodle crackers.",
      region: "Southeast Asia",
      continent: "Asia",
      common: ["Rice noodles", "Pork", "Fresh herbs", "Bean sprouts", "Soy sauce"],
      distinctive: ["Lye-soaked rice", "Crispy fried noodle squares", "Five-spice"],
      note: "Local legend says the noodles must be made with water from one ancient well and ash from trees on islands just offshore.",
      origin: { place: "Hội An", country: "Vietnam", iso: "704", lat: 15.8801, lng: 108.338, radiusKm: 40 },
      disputed: null,
      story: "Cao lầu is the signature noodle dish of Hội An. Its rice is soaked in lye water, which gives the noodles their springy texture and colour. Legend says the lye should come from the ashes of plants on the Cham Islands and the water from the town's old Bá Lễ well, which is why it is rarely found anywhere else.",
      recipe: {
        serves: "Serves 4", time: "1 hr, plus marinating",
        ingredients: ["600 g pork shoulder", "2 tbsp soy sauce, 1 tsp five-spice, 2 garlic cloves and 1 tbsp sugar", "500 g thick fresh rice noodles (or Japanese udon as a stand-in)", "A few sheets of rice paper or wonton wrappers, cut into squares and fried", "Mint, Thai basil, lettuce and bean sprouts", "Chilli and lime"],
        steps: [
          "Marinate the pork in the soy, five-spice, garlic and sugar for 2 hours.",
          "Brown the pork, then braise with 300 ml water for 45 minutes. Slice thinly and reduce the liquid to a dark gravy.",
          "Blanch the noodles and divide between bowls over the herbs and sprouts.",
          "Top with pork, a few spoonfuls of gravy and the crispy squares. Season with chilli and lime and toss before eating."
        ]
      },
      image: { url: W + "4/4e/Cao_l%E1%BA%A7u_H%E1%BB%99i_An_%282024%29.jpg/960px-Cao_l%E1%BA%A7u_H%E1%BB%99i_An_%282024%29.jpg", author: "Chainwit.", license: "CC BY 4.0", page: C + "Cao_l%E1%BA%A7u_H%E1%BB%99i_An_(2024).jpg" }
    },
    {
      id: "ajiaco",
      name: "Ajiaco",
      nameHint: "Ajiaco",
      course: "Soup · Simmered",
      blurb: "A thick chicken and potato soup with corn on the cob, flavoured with a wild herb and finished at the table with cream, capers and avocado.",
      region: "South America",
      continent: "South America",
      common: ["Chicken", "Potatoes (three kinds)", "Corn on the cob", "Onion", "Garlic"],
      distinctive: ["Guascas (a wild Andean herb)", "Capers", "Cream", "Avocado"],
      note: "A highland soup that calls for three kinds of potato. The smallest, yellowest one melts away to thicken the broth.",
      origin: { place: "Bogotá", country: "Colombia", iso: "170", lat: 4.5981, lng: -74.0758, radiusKm: 40 },
      disputed: "Cuba and Peru have their own, quite different ajiacos, and where the name began is unclear.",
      story: "This version, ajiaco santafereño, is named after Santa Fe, the capital's colonial name, and is Bogotá's signature dish. It has no single inventor: it grew out of the potato-rich cooking of the Andean highlands around the city, with guascas, a herb that grows wild there, giving its distinctive flavour.",
      recipe: {
        serves: "Serves 6", time: "1 hr 30 min",
        ingredients: ["1 kg chicken breasts on the bone", "500 g floury potatoes (sabanera), sliced", "500 g waxy potatoes (pastusa), sliced", "500 g small yellow potatoes (papa criolla)", "3 corn cobs, in pieces", "1 onion and 2 garlic cloves", "3 tbsp dried guascas", "Cream, capers and avocado, to serve"],
        steps: [
          "Simmer the chicken, onion and garlic in 3 litres of water for 40 minutes. Lift out the chicken and shred it.",
          "Add the sliced floury and waxy potatoes and the corn, and simmer for 30 minutes.",
          "Add the yellow potatoes and guascas and cook until they break down and thicken the soup.",
          "Return the chicken. Serve with cream, capers and avocado on the side, and rice."
        ]
      },
      image: { url: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Ajiaco.jpg", author: "Mauricio Giraldo", license: "CC BY-SA 2.0", page: C + "Ajiaco.jpg" }
    },
    {
      id: "bircher-muesli",
      name: "Bircher muesli",
      nameHint: "_______ muesli",
      course: "Breakfast · Soaked overnight",
      blurb: "Oats soaked overnight and mixed with a whole grated apple, lemon juice and chopped nuts. Served cold and creamy.",
      region: "Central Europe",
      continent: "Europe",
      common: ["Rolled oats", "Apple", "Lemon juice", "Hazelnuts or almonds"],
      distinctive: ["Sweetened condensed milk", "The whole apple, grated with its skin"],
      note: "Devised around 1900 by a doctor for patients at his clinic, after he and his wife were served something similar on a mountain hike.",
      origin: { place: "Zürich", country: "Switzerland", iso: "756", lat: 47.38, lng: 8.56, radiusKm: 40 },
      disputed: null,
      story: "Maximilian Bircher-Benner introduced it around 1900 for patients at his sanatorium on the Zürichberg, where a diet rich in raw fruit and vegetables was part of the treatment. He called it simply “d'Spys” (the dish), and it was eaten as a starter, not a breakfast. The name muesli comes from the Swiss German word for mush.",
      recipe: {
        serves: "Serves 1 (the original portion)", time: "5 min, plus soaking",
        ingredients: ["1 tbsp rolled oats", "3 tbsp water", "1 tbsp sweetened condensed milk", "Juice of ½ lemon", "1 large apple", "1 tbsp chopped hazelnuts or almonds"],
        steps: [
          "Soak the oats in the water overnight.",
          "In the morning, stir in the condensed milk and lemon juice.",
          "Grate the whole apple, skin, core and all, straight into the bowl and mix at once so it doesn't brown.",
          "Scatter with nuts and eat straight away. (Modern versions use more oats and add yoghurt.)"
        ]
      },
      image: { url: W + "f/f2/Fresh-muesli.jpg/960px-Fresh-muesli.jpg", author: "Markus Kuhn", license: "Public domain", page: C + "Fresh-muesli.jpg" }
    },
    {
      id: "jerk-pork",
      name: "Jerk pork",
      nameHint: "Jerk pork",
      course: "Barbecue · Smoked over pimento wood",
      blurb: "Pork rubbed with a fiery, aromatic paste and slow-smoked over a fire of green, fragrant wood until charred at the edges.",
      region: "Caribbean",
      continent: "North America",
      common: ["Pork", "Spring onion", "Thyme", "Garlic", "Ginger"],
      distinctive: ["Allspice (pimento)", "Scotch bonnet chillies", "Pimento wood smoke"],
      note: "A way of cooking kept alive by communities who escaped slavery to the mountains. It was first sold at roadside stands by a beach in the 1930s.",
      origin: { place: "Boston Bay, Portland", country: "Jamaica", iso: "388", lat: 18.17, lng: -76.333, radiusKm: 40 },
      disputed: "Jerk is older than any one town, rooted in Taíno barbecue and Maroon cooking. Some call Boston Bay its spiritual home rather than its birthplace.",
      story: "Jerk seasoning and slow-smoking come from the Taíno and from the Maroons, Africans who escaped slavery and lived in Jamaica's interior. In the 1930s the first commercial jerk pork stand, using Maroon recipes, opened at Boston Bay on the island's north-east coast. Its row of jerk huts is still a place of pilgrimage.",
      recipe: {
        serves: "Serves 6", time: "3 hr, plus marinating",
        ingredients: ["2 kg pork shoulder, in large pieces", "6 spring onions", "2–4 Scotch bonnet chillies", "2 tbsp ground allspice (pimento)", "1 tbsp fresh thyme leaves", "6 garlic cloves and 5 cm ginger", "3 tbsp soy sauce, 2 tbsp brown sugar, juice of 2 limes", "A handful of allspice berries, soaked (for the fire)"],
        steps: [
          "Blend everything except the pork and allspice berries into a thick paste. Wear gloves.",
          "Rub the paste deep into the pork and marinate overnight.",
          "Cook over low, indirect heat with the soaked allspice berries (or pimento wood) on the coals, lid down, for 2 to 3 hours.",
          "Finish over direct heat to char the edges, then chop with a cleaver and serve with hard-dough bread."
        ]
      },
      image: { url: W + "6/62/Jamaican_jerk_pork.jpg/960px-Jamaican_jerk_pork.jpg", author: "Xaymacan", license: "CC BY-SA 4.0", page: C + "Jamaican_jerk_pork.jpg" }
    },
    {
      id: "iskender-kebap",
      name: "İskender kebab",
      nameHint: "İskender kebab",
      course: "Kebab · Spit-roasted, finished at the table",
      blurb: "Thin shavings of spit-roasted lamb laid over cubes of flatbread, doused in tomato sauce and finished at the table with sizzling butter.",
      region: "Western Asia",
      continent: "Asia",
      common: ["Lamb", "Flatbread (pide)", "Tomato", "Butter", "Yoghurt"],
      distinctive: ["Meat roasted on an upright spit", "Sizzling browned butter, poured at the table", "Roasted green peppers"],
      note: "Named after the cook who created it in the late 19th century. His descendants still run the original restaurant and hold the trademark.",
      origin: { place: "Bursa", country: "Turkey", iso: "792", lat: 40.1828, lng: 29.067, radiusKm: 40 },
      disputed: null,
      story: "The dish takes its name from İskender Efendi, who lived in Bursa in the late 19th-century Ottoman Empire. The İskenderoğlu family still runs the restaurant in Bursa and owns the trademark “Kebapçı İskender”, so many restaurants elsewhere sell it as “Bursa kebabı” or under another name.",
      recipe: {
        serves: "Serves 4", time: "1 hr, plus marinating",
        ingredients: ["800 g lamb leg, very thinly sliced", "1 onion, grated, for the marinade", "2 pide or other flatbreads, cubed and toasted", "400 g tomatoes, grated, cooked down with 1 tbsp tomato paste", "100 g butter", "300 g thick yoghurt", "4 green peppers and 2 tomatoes, grilled"],
        steps: [
          "Marinate the lamb in the onion juice with salt and pepper for a few hours.",
          "Sear the slices in batches in a very hot pan until browned at the edges (a stand-in for the spit).",
          "Lay the bread on warm plates, cover with the lamb and spoon over the hot tomato sauce. Add yoghurt and the grilled vegetables on the side.",
          "Brown the butter until it foams and smells nutty, and pour it over each plate at the table."
        ]
      },
      image: { url: W + "3/3e/%C4%B0skender_Kebap.jpg/960px-%C4%B0skender_Kebap.jpg", author: "Garrett Ziegler", license: "CC BY-SA 4.0", page: C + "%C4%B0skender_Kebap.jpg" }
    },

    /* ---------- Dishes 46 onward (added 18 Nov 2026). ---------- */
    {
      id: "champon",
      name: "Champon",
      nameHint: "Champon",
      course: "Noodles · One-pan soup",
      blurb: "Thick, springy noodles cooked right in a cloudy, milky broth, piled high with stir-fried pork, seafood and vegetables.",
      region: "East Asia",
      continent: "Asia",
      common: ["Wheat noodles", "Pork", "Cabbage", "Bean sprouts", "Onion"],
      distinctive: ["Squid", "Prawns", "Pink-and-white fish cake", "Milky pork-and-chicken bone broth"],
      note: "Created in 1899 by a Chinese restaurant as a cheap, filling meal for the hundreds of students then arriving from China.",
      origin: { place: "Nagasaki", country: "Japan", iso: "392", lat: 32.736, lng: 129.873, radiusKm: 40 },
      disputed: null,
      story: "Champon was first served at Shikairō, a Chinese restaurant founded in Nagasaki in 1899. Its owner wanted a cheap, hearty meal for the many Chinese students coming to Japan. The restaurant says it was based on a Fujian noodle soup; some food historians think it is closer to a dish from Fuqing. It is now Nagasaki's best-known speciality.",
      recipe: {
        serves: "Serves 2", time: "30 min",
        ingredients: ["2 portions fresh thick ramen or champon noodles", "100 g pork belly, sliced", "100 g squid and prawns", "A few slices of kamaboko fish cake", "¼ cabbage, ½ onion and a handful of bean sprouts", "800 ml pork or chicken bone broth (tonkotsu style)", "100 ml milk", "Salt, white pepper and a little soy sauce"],
        steps: [
          "Stir-fry the pork in a wok until it renders, then add the seafood, then the vegetables and fish cake.",
          "Pour in the broth and milk and bring to the boil. Season with salt, pepper and soy.",
          "Add the noodles straight to the pan and simmer for 3 to 4 minutes, so they soak up the soup.",
          "Tip everything into deep bowls."
        ]
      },
      image: { url: W + "0/0e/Shikairo_Nagasaki_Japan05s.jpg/960px-Shikairo_Nagasaki_Japan05s.jpg", author: "663highland", license: "CC BY 2.5", page: C + "Shikairo_Nagasaki_Japan05s.jpg" }
    },
    {
      id: "po-boy",
      name: "Po' boy",
      nameHint: "Po' boy",
      course: "Sandwich · Fried",
      blurb: "A long loaf with a crackling crust and a feather-light middle, stuffed with fried seafood or gravy-soaked roast beef and “dressed” with lettuce, tomato, pickles and mayonnaise.",
      region: "North America",
      continent: "North America",
      common: ["French bread loaf", "Lettuce", "Tomato", "Pickles", "Mayonnaise"],
      distinctive: ["Cornmeal-fried shrimp or oysters", "Roast beef in gravy", "Hot sauce"],
      note: "Named in 1929 by two former streetcar conductors, who fed their striking ex-colleagues for free.",
      origin: { place: "New Orleans, Louisiana", country: "United States", iso: "840", lat: 29.96, lng: -90.055, radiusKm: 40 },
      disputed: "A local historian doubts the Martins' story, and fried-oyster “loaves” on French bread were sold in the city long before.",
      story: "Benny and Clovis Martin, former streetcar conductors, opened a restaurant in New Orleans in 1921. During a four-month streetcar strike in 1929 they gave free sandwiches to strikers; Benny Martin later said that when another striker walked in, staff would joke “here comes another poor boy”. The same year, John Gendusa's bakery first baked the long loaf used for the sandwich.",
      recipe: {
        serves: "Makes 2", time: "30 min",
        ingredients: ["1 long, light French loaf, halved", "300 g raw prawns, peeled", "100 ml buttermilk and a dash of hot sauce", "100 g fine cornmeal and 50 g flour, seasoned with Cajun spice", "Oil for frying", "Mayonnaise, shredded lettuce, sliced tomato and pickles"],
        steps: [
          "Soak the prawns in the buttermilk and hot sauce for 15 minutes.",
          "Toss them in the seasoned cornmeal and flour and fry at 180°C for 2 to 3 minutes until golden.",
          "Split the bread, warm it briefly in the oven, and spread with mayonnaise.",
          "“Dress” it with lettuce, tomato and pickles, pile in the prawns and add more hot sauce."
        ]
      },
      image: { url: W + "8/8f/Domilise%27s_fried_shrimp_po_boy.jpg/960px-Domilise%27s_fried_shrimp_po_boy.jpg", author: "Krista", license: "CC BY 2.0", page: C + "Domilise%27s_fried_shrimp_po_boy.jpg" }
    },
    {
      id: "dobos-torte",
      name: "Dobos torte",
      nameHint: "Dobos torte",
      course: "Cake · Layered, caramel-topped",
      blurb: "Paper-thin sponge layers stacked with chocolate buttercream and crowned with a hard, glassy caramel lid cut into wedges.",
      region: "Central Europe",
      continent: "Europe",
      common: ["Eggs", "Sugar", "Flour", "Butter", "Chocolate"],
      distinctive: ["Hard caramel top", "Chocolate buttercream", "Ground nuts around the sides"],
      note: "Created by a delicatessen owner who wanted a cake that would survive long journeys without a fridge. An emperor and empress were among the first to taste it.",
      origin: { place: "Budapest", country: "Hungary", iso: "348", lat: 47.4979, lng: 19.0402, radiusKm: 40 },
      disputed: null,
      story: "József C. Dobos, a Budapest delicatessen owner, set out to make a cake that would keep longer than others at a time when refrigeration was limited. The caramel top seals it in. He introduced it at the National General Exhibition in Budapest in 1885, where Emperor Franz Joseph and Empress Elisabeth tasted it. He later shipped it across Europe in wooden boxes and in 1906 gave the recipe to the pastry makers' guild.",
      recipe: {
        serves: "Serves 12", time: "2 hr 30 min",
        ingredients: ["6 eggs, separated", "150 g sugar", "120 g plain flour", "Buttercream: 250 g soft butter, 150 g dark chocolate (melted), 150 g icing sugar, 2 eggs", "Caramel: 150 g sugar and a few drops of lemon juice", "50 g ground hazelnuts"],
        steps: [
          "Whisk the yolks with half the sugar, and the whites with the rest. Fold together with the flour.",
          "Spread into six thin 22 cm rounds on baking paper and bake each at 200°C for 6 to 8 minutes.",
          "Beat the butter, then the eggs and icing sugar over a bain-marie until thick, and finally the chocolate. Stack five layers with buttercream and cover the sides; press the nuts around them.",
          "Cook the sugar to an amber caramel, pour it over the sixth layer, and quickly cut it into 12 wedges with an oiled knife. Set them on top at an angle."
        ]
      },
      image: { url: W + "3/3f/Dobos_cake_%28Gerbeaud_Confectionery_Budapest_Hungary%29.jpg/960px-Dobos_cake_%28Gerbeaud_Confectionery_Budapest_Hungary%29.jpg", author: "Savannah Grandfather", license: "CC BY 2.0", page: C + "Dobos_cake_(Gerbeaud_Confectionery_Budapest_Hungary).jpg" }
    },
    {
      id: "karantika",
      name: "Karantika",
      nameHint: "Karantika",
      course: "Street food · Baked",
      blurb: "A soft, wobbly chickpea-flour flan with a golden, egg-glazed top, cut into squares and dusted with cumin.",
      region: "North Africa",
      continent: "Africa",
      common: ["Chickpea flour", "Water", "Oil", "Eggs", "Salt"],
      distinctive: ["Ground cumin", "Harissa", "Baguette, to wrap it in"],
      note: "Said to date from the 16th or 17th century, when a besieged foreign garrison had little left to eat but chickpeas. Its name comes from their word for “hot”.",
      origin: { place: "Oran", country: "Algeria", iso: "012", lat: 35.6971, lng: -0.6308, radiusKm: 40 },
      disputed: "Similar chickpea bakes are found around the western Mediterranean: farinata in Liguria, socca in Nice, calentita in Gibraltar. The siege story is a legend.",
      story: "Karantika was introduced to Oran during the Spanish occupation of the city in the 16th century, and remains its speciality. One account says it began during an Ottoman siege of the Spanish garrison, when dried chickpeas were almost all the food left. The name comes from the Spanish calentita or caliente, “hot”. Spanish settlers spread it across Algeria during French rule.",
      recipe: {
        serves: "Serves 6", time: "50 min, plus resting",
        ingredients: ["250 g chickpea flour", "1 litre water", "100 ml vegetable oil", "1 tsp salt", "1 egg, beaten", "Ground cumin and harissa, to serve", "Baguettes, to serve"],
        steps: [
          "Whisk the chickpea flour, water, oil and salt to a thin batter and leave for at least 1 hour.",
          "Pour into an oiled baking tin about 2 cm deep.",
          "Bake at 200°C for 30 minutes, brush with the beaten egg and bake 10 minutes more until set and golden.",
          "Cut into squares and eat hot, dusted with cumin and harissa, or tucked into a baguette."
        ]
      },
      image: { url: "https://upload.wikimedia.org/wikipedia/commons/7/7f/Krantika_alg%C3%A9rien.jpg", author: "Plwnt", license: "CC0", page: C + "Krantika_alg%C3%A9rien.jpg" }
    },
    {
      id: "saltena",
      name: "Salteña",
      nameHint: "Salteña",
      course: "Pastry · Baked",
      blurb: "A golden, slightly sweet baked pastry pleated along the top and filled with a juicy, soupy stew of meat, potato, peas and olives.",
      region: "South America",
      continent: "South America",
      common: ["Flour", "Beef or chicken", "Potatoes", "Peas", "Onion"],
      distinctive: ["Gelatine-set spicy broth", "Raisins", "Olives", "Hard-boiled egg"],
      note: "Its name is the nickname of a woman exiled from across the border, who sold these to survive.",
      origin: { place: "Potosí", country: "Bolivia", iso: "068", lat: -19.5836, lng: -65.7531, radiusKm: 40 },
      disputed: "The name traces to Juana Manuela Gorriti, a woman from Salta, Argentina, exiled to Potosí. The tale of a cook named Leonora de Flores comes from a 2002 novel.",
      story: "Empanadas came to South America with the Spanish. In Potosí, the cold silver-mining city, a soupier version with broth, chilli and potato emerged and spread across Bolivia. By the most common account, the name comes from Juana Manuela Gorriti, exiled from Salta to Potosí, who sold “soupy empanadas” and was known as “la salteña”.",
      recipe: {
        serves: "Makes 12", time: "2 hr, plus overnight chilling",
        ingredients: ["Filling: 500 g beef, finely diced, 2 potatoes, diced and par-boiled, 100 g peas, 1 onion, 2 tbsp ají amarillo paste, 1 tsp cumin, 1 tbsp sugar, 400 ml stock, 10 g gelatine", "12 olives, 3 hard-boiled eggs (quartered), a handful of raisins", "Dough: 600 g flour, 150 g sugar, 150 g butter, melted, 1 egg, 200 ml warm water, a pinch of turmeric"],
        steps: [
          "Fry the onion with the ají, cumin and sugar, add the beef and stock and simmer for 20 minutes. Stir in the gelatine, potatoes and peas, then chill overnight until set.",
          "Mix the dough ingredients into a soft dough. Divide into 12 and roll into ovals.",
          "Put a spoonful of filling, an olive, a piece of egg and a few raisins on each. Fold up the sides and pleat them along the top into a seam.",
          "Stand them upright on a tray and bake at 220°C for 20 minutes until golden. Eat warm, carefully, so the juice stays inside."
        ]
      },
      image: { url: W + "c/c0/Salte%C3%B1as_de_Bolivia.jpg/960px-Salte%C3%B1as_de_Bolivia.jpg", author: "EEJCC", license: "CC BY-SA 4.0", page: C + "Salte%C3%B1as_de_Bolivia.jpg" }
    },
    {
      id: "dak-galbi",
      name: "Dak-galbi",
      nameHint: "Dak-galbi",
      course: "Stir-fry · Cooked at the table",
      blurb: "Chunks of chicken stir-fried on a huge iron pan with cabbage, sweet potato and chewy rice cakes in a sticky red chilli sauce.",
      region: "East Asia",
      continent: "Asia",
      common: ["Chicken thighs", "Cabbage", "Sweet potato", "Spring onion", "Garlic"],
      distinctive: ["Chilli paste (gochujang)", "Perilla leaves", "Rice cakes (tteok)"],
      note: "Created in the 1960s by a pub owner who ran out of pork and used chicken instead. Soldiers and students loved it because it was cheap.",
      origin: { place: "Chuncheon", country: "South Korea", iso: "410", lat: 37.8813, lng: 127.7298, radiusKm: 40 },
      disputed: null,
      story: "Dak-galbi was developed in the 1960s as a drinking snack in a pub in Chuncheon. Kim Yeong-seok, who ran a pork restaurant, is credited with using chicken when he ran out of pork. It was first called dak-bulgogi and grilled over charcoal. Cheap and generous, it was nicknamed “university student's galbi” in the 1970s.",
      recipe: {
        serves: "Serves 3", time: "40 min, plus marinating",
        ingredients: ["700 g boneless chicken thighs, in large pieces", "3 tbsp gochujang, 1 tbsp chilli flakes, 2 tbsp soy sauce, 1 tbsp sugar, 4 garlic cloves", "¼ cabbage, chopped", "1 sweet potato, sliced", "150 g cylinder rice cakes", "2 spring onions and 10 perilla leaves", "Cooked rice, for the end"],
        steps: [
          "Marinate the chicken in the chilli, soy, sugar and garlic for at least 1 hour.",
          "Heat a large, wide pan with a little oil and spread out the cabbage, sweet potato and rice cakes.",
          "Lay the chicken on top and stir-fry over a medium heat, turning often, for 15 minutes until everything is cooked and sticky.",
          "Add spring onion and perilla. When almost finished, fry the rice in the leftover sauce."
        ]
      },
      image: { url: W + "2/29/Chuncheon_sizzling_chicken_%28Dakgalbi%29.jpg/960px-Chuncheon_sizzling_chicken_%28Dakgalbi%29.jpg", author: "Fumikas Sagisavas", license: "CC0", page: C + "Chuncheon_sizzling_chicken_%28Dakgalbi%29.jpg" }
    },
    {
      id: "deep-dish-pizza",
      name: "Deep-dish pizza",
      nameHint: "Deep-dish pizza",
      course: "Main · Baked in a pan",
      blurb: "A pizza built like a pie: a tall, buttery crust pressed up the sides of a round pan, filled with cheese and topped with chunky tomato sauce.",
      region: "North America",
      continent: "North America",
      common: ["Flour", "Yeast", "Mozzarella", "Tinned tomatoes", "Oregano"],
      distinctive: ["Italian sausage", "Cornmeal", "Butter in the dough"],
      note: "It bakes for so long that the cheese would burn on top, so it goes in first and the tomatoes go over it.",
      origin: { place: "Chicago", country: "United States", iso: "840", lat: 41.8923, lng: -87.6269, radiusKm: 40 },
      disputed: "The restaurant's founders usually get the credit, but its pizza chef Rudy Malnati is also named as the inventor.",
      story: "Deep-dish pizza was invented at Pizzeria Uno in Chicago, founded by Ike Sewell and Richard Riccardo in 1943. Riccardo's recipe, for a pizza cooked in a pie pan or cake tin, was published in 1945. The restaurant's cook Alice Mae Redmond later reworked the dough so that it stretched better.",
      recipe: {
        serves: "Serves 4", time: "1 hr, plus rising",
        ingredients: ["400 g plain flour, 50 g fine cornmeal, 7 g dried yeast, 1 tsp salt", "250 ml warm water, 60 g melted butter, 2 tbsp olive oil", "350 g mozzarella, sliced", "250 g Italian sausage meat", "400 g tin whole tomatoes, drained and crushed", "1 tsp dried oregano and 2 tbsp grated Parmesan"],
        steps: [
          "Knead the flour, cornmeal, yeast, salt, water, butter and oil into a soft dough. Leave to rise for 1½ hours.",
          "Press the dough into a deep, oiled 28 cm round tin and up the sides.",
          "Cover the base with the mozzarella, dot over the raw sausage in small, flat pieces, then spread the tomatoes on top. Sprinkle with oregano and Parmesan.",
          "Bake at 220°C for 30 to 35 minutes, until the crust is deep golden and the sausage is cooked through. Rest for 10 minutes before cutting."
        ]
      },
      image: { url: W + "3/33/Ginoseastdeepdish.jpg/960px-Ginoseastdeepdish.jpg", author: "MysteriousMystery", license: "CC BY-SA 3.0", page: C + "Ginoseastdeepdish.jpg" }
    },
    {
      id: "bossche-bol",
      name: "Bossche bol",
      nameHint: "Bossche bol",
      course: "Pastry · Choux",
      blurb: "A cream puff the size of a fist, filled with whipped cream and coated in a thick shell of dark chocolate. Messy by design.",
      region: "Western Europe",
      continent: "Europe",
      common: ["Flour", "Butter", "Eggs", "Water"],
      distinctive: ["Whipped cream", "Dark chocolate icing"],
      note: "Created in 1920 by a baker from another city who opened a shop in the same street as a rival selling a custard-filled version.",
      origin: { place: "'s-Hertogenbosch", country: "Netherlands", iso: "528", lat: 51.6978, lng: 5.3037, radiusKm: 40 },
      disputed: "A baker named Lambermont sold a custard-filled forerunner on the same street before 1900.",
      story: "In 1920 Henri van der Zijde, a baker from The Hague, opened a shop on the Vischstraat in 's-Hertogenbosch, where he made a large choux ball filled with whipped cream and covered in real chocolate. His heirs see it as the first true one. In the city it is simply called a chocoladebol; the name “Bossche bol” caught on as it became famous elsewhere.",
      recipe: {
        serves: "Makes 6", time: "1 hr 15 min",
        ingredients: ["Choux: 125 ml water, 50 g butter, 75 g plain flour, 2 eggs, pinch of salt", "400 ml whipping cream, whipped with 1 tbsp sugar", "200 g dark chocolate", "1 tbsp sunflower oil"],
        steps: [
          "Boil the water, butter and salt, add the flour all at once and beat until it leaves the pan. Cool slightly, then beat in the eggs one by one.",
          "Pipe 6 large mounds and bake at 200°C for 30 to 35 minutes without opening the oven, until crisp and hollow. Cool.",
          "Make a hole in the base of each and pipe them completely full of whipped cream.",
          "Melt the chocolate with the oil and dip the tops, then spoon over until nearly covered. Chill briefly and eat the same day."
        ]
      },
      image: { url: W + "0/0e/%27s-Hertogenbosch-36-Bossche_Bol-2010-gje.jpg/960px-%27s-Hertogenbosch-36-Bossche_Bol-2010-gje.jpg", author: "Gerd Eichmann", license: "CC BY-SA 4.0", page: C + "%27s-Hertogenbosch-36-Bossche_Bol-2010-gje.jpg" }
    },
    {
      id: "torta-ahogada",
      name: "Torta ahogada",
      nameHint: "Torta ahogada",
      course: "Sandwich · Drowned in sauce",
      blurb: "A crusty sourdough roll stuffed with fried pork, then drowned in a mild tomato sauce and a fierce dried-chilli one.",
      region: "North America",
      continent: "North America",
      common: ["Bread roll", "Pork", "Onion", "Tomato", "Garlic"],
      distinctive: ["Salty sourdough roll (birote)", "Chile de árbol sauce", "Refried beans", "Pickled onion and radish"],
      note: "Local lore says it began when a street vendor dropped a sandwich into a pot of sauce. Its tough-crusted bread is said to descend from a French soldier's sourdough.",
      origin: { place: "Guadalajara, Jalisco", country: "Mexico", iso: "484", lat: 20.6767, lng: -103.3475, radiusKm: 40 },
      disputed: null,
      story: "The dish belongs to Guadalajara and depends on birote salado, a salty sourdough roll with a thick crust that survives being soaked. Legend says the bread descends from a French sergeant, Camille Perrault, who baked sourdough there during the French intervention of 1864. Local lore credits the sandwich to a street vendor whose sandwich fell into a pot of salsa.",
      recipe: {
        serves: "Makes 4", time: "1 hr",
        ingredients: ["4 crusty sourdough rolls (birote or a firm baguette)", "500 g pork carnitas", "4 tbsp refried beans", "Mild sauce: 500 g tomatoes, ½ onion, 1 garlic clove, pinch of oregano, simmered and blended", "Hot sauce: 15 dried chiles de árbol, 100 ml vinegar, 1 garlic clove, ½ tsp cumin, blended", "Pickled red onion, radishes and lime"],
        steps: [
          "Split the rolls along one side and spread with beans. Fill generously with pork.",
          "Put each sandwich in a deep plate.",
          "Ladle over the warm mild tomato sauce until “drowned”, or only halfway for a “half-drowned” one.",
          "Add as much of the fierce chilli sauce as you dare, and top with onion and radish."
        ]
      },
      image: { url: W + "f/f5/Torta_ahogada_1.jpg/960px-Torta_ahogada_1.jpg", author: "Wotancito", license: "CC BY-SA 4.0", page: C + "Torta_ahogada_1.jpg" }
    },
    {
      id: "mysore-pak",
      name: "Mysore pak",
      nameHint: "Mysore pak",
      course: "Sweet · Cooked and set",
      blurb: "Golden, porous squares made from chickpea flour cooked with sugar syrup and lots of hot clarified butter. Rich, crumbly and fudgy.",
      region: "South Asia",
      continent: "Asia",
      common: ["Gram (chickpea) flour", "Sugar", "Water"],
      distinctive: ["A large amount of ghee", "Cardamom"],
      note: "Invented in a palace kitchen in the early 20th century, by a cook who named it after his city when the king asked what it was called.",
      origin: { place: "Mysuru (Mysore), Karnataka", country: "India", iso: "356", lat: 12.3052, lng: 76.6552, radiusKm: 40 },
      disputed: "Bangladesh's near-identical monsur is traced to an Afghan confectioner in Mughal Delhi.",
      story: "Tradition credits Kakasura Madappa, a cook in the royal kitchen of Mysore Palace, during the reign of Maharaja Krishna Raja Wadiyar IV in the early 20th century. He experimented with gram flour, sugar and ghee, and when the king asked its name he called it Mysore pak, after the city. It is now the signature sweet of Karnataka.",
      recipe: {
        serves: "Makes 16 pieces", time: "40 min",
        ingredients: ["100 g gram flour, sifted", "200 g sugar", "100 ml water", "250 g ghee, kept hot", "Pinch of ground cardamom (optional)"],
        steps: [
          "Mix the gram flour with 4 tbsp of the melted ghee to a smooth paste. Grease a small tray.",
          "Boil the sugar and water to a one-thread syrup (about 108°C).",
          "Add the paste to the syrup and stir constantly over a medium heat, adding the hot ghee a ladle at a time. It will froth and bubble.",
          "When it turns porous and pulls away from the pan, pour it into the tray. Cut into squares while warm."
        ]
      },
      image: { url: W + "f/ff/Mysore_pak.jpg/960px-Mysore_pak.jpg", author: "Charles Haynes", license: "CC BY-SA 2.0", page: C + "Mysore_pak.jpg" }
    },
    {
      id: "ofada-rice",
      name: "Ofada rice and stew",
      nameHint: "_____ rice and stew",
      course: "Rice · With a fiery stew",
      blurb: "Unpolished, fragrant local rice served with a fiery green pepper stew, cooked in palm oil until it darkens and studded with meat and boiled eggs.",
      region: "West Africa",
      continent: "Africa",
      common: ["Brown local rice", "Onions", "Beef and tripe", "Boiled eggs"],
      distinctive: ["Green bell peppers and Scotch bonnets", "Bleached palm oil", "Fermented locust beans (iru)", "Leaves to serve it on"],
      note: "Named after the small farming town where this unpolished local rice was first grown.",
      origin: { place: "Ofada, Ogun State", country: "Nigeria", iso: "566", lat: 6.86, lng: 3.43, radiusKm: 50 },
      disputed: "Some say it was first grown around Abeokuta, 60 km away, whose traditional ruler claims it.",
      story: "Ofada rice is an indigenous blend of rice grown in south-west Nigeria, almost entirely in Ogun State, and named after the town of Ofada, where it is said to have been first cultivated. It is unpolished, with a strong aroma, and is classically eaten with ayamase, a green pepper stew made with palm oil and locust beans.",
      recipe: {
        serves: "Serves 4", time: "2 hr",
        ingredients: ["400 g Ofada rice, washed well", "4 green bell peppers, 4 Scotch bonnets and 1 onion, roughly blended", "200 ml palm oil", "2 tbsp fermented locust beans (iru)", "500 g beef and tripe, boiled until tender", "4 boiled eggs", "Stock cube and salt", "Banana or uma leaves, to serve (optional)"],
        steps: [
          "Cook the rice in plenty of water until tender, then drain.",
          "Drain the pepper purée and boil it until most of the water has gone.",
          "Heat the palm oil in a covered pot until it turns clear (open a window). Cool slightly, fry the sliced onion and locust beans, then add the peppers and fry for 20 minutes.",
          "Add the meat, eggs and seasoning and cook for 10 minutes more. Serve with the rice, on leaves if you have them."
        ]
      },
      image: { url: W + "0/05/Unpolished_local_rice_and_stew_%28_Nigerian_cuisine%29.jpg/960px-Unpolished_local_rice_and_stew_%28_Nigerian_cuisine%29.jpg", author: "Beendy234", license: "CC BY-SA 4.0", page: C + "Unpolished_local_rice_and_stew_%28_Nigerian_cuisine%29.jpg" }
    },
    {
      id: "milanesa-napolitana",
      name: "Milanesa napolitana",
      nameHint: "Milanesa napolitana",
      course: "Main · Fried, then grilled",
      blurb: "A thin breaded beef cutlet, fried, then topped with ham, tomato sauce and melted cheese and finished under the grill.",
      region: "South America",
      continent: "South America",
      common: ["Beef", "Breadcrumbs", "Eggs", "Ham", "Tomato sauce"],
      distinctive: ["Mozzarella", "Oregano"],
      note: "Popular belief says it was invented in the 1940s by a cook trying to hide a burnt cutlet.",
      origin: { place: "Buenos Aires", country: "Argentina", iso: "032", lat: -34.6037, lng: -58.3816, radiusKm: 40 },
      disputed: null,
      story: "Breaded cutlets came to the River Plate with Italian immigrants, many from Lombardy, and the milanesa became an everyday Argentine dish. The napolitana version, topped with tomato, ham and cheese, is a Buenos Aires creation; popular belief says a cook invented it in the 1940s to cover up a cutlet that had burnt.",
      recipe: {
        serves: "Serves 2", time: "40 min",
        ingredients: ["2 thin slices of beef (topside or rump), pounded", "2 eggs, beaten with garlic, parsley and salt", "150 g dried breadcrumbs", "Oil for frying", "4 tbsp tomato sauce", "2 slices ham", "150 g mozzarella, sliced", "Oregano"],
        steps: [
          "Dip the beef in the egg mixture, then press into the breadcrumbs. Repeat for a thicker coat.",
          "Shallow-fry in hot oil for 2 to 3 minutes a side until golden. Drain.",
          "Spread with tomato sauce and top with ham and mozzarella.",
          "Grill until the cheese bubbles, sprinkle with oregano and serve with chips."
        ]
      },
      image: { url: W + "a/a9/Milanesa_napolitana.jpg/960px-Milanesa_napolitana.jpg", author: "kimberlykv", license: "CC BY 2.0", page: C + "Milanesa_napolitana.jpg" }
    },
    {
      id: "obwarzanek",
      name: "Obwarzanek",
      nameHint: "Obwarzanek",
      course: "Bread · Boiled, then baked",
      blurb: "A braided ring of bread, boiled then baked, with a crunchy golden crust and a sweetish, chewy middle, scattered with seeds or salt.",
      region: "Central Europe",
      continent: "Europe",
      common: ["Wheat flour", "Yeast", "Water", "Salt", "Sugar"],
      distinctive: ["Poppy seeds", "Sesame seeds", "Coarse salt"],
      note: "Recorded in a queen's household accounts in 1394. For centuries only specially chosen bakers were allowed to make them, and only during Lent.",
      origin: { place: "Kraków", country: "Poland", iso: "616", lat: 50.0614, lng: 19.9366, radiusKm: 40 },
      disputed: null,
      story: "The earliest known record of these rings being baked in Kraków is an entry dated 2 March 1394 in the accounts of Queen Jadwiga and King Władysław Jagiełło. In 1496 the city's bakers' guild was given a monopoly on them, and for a long time they could be made only in Lent by designated bakers. They now have protected geographical status.",
      recipe: {
        serves: "Makes 10", time: "1 hr 30 min",
        ingredients: ["500 g strong white flour", "7 g dried yeast", "1 tbsp sugar", "1 tsp salt", "280 ml warm water", "1 egg, beaten", "Poppy seeds, sesame seeds or coarse salt"],
        steps: [
          "Knead the flour, yeast, sugar, salt and water into a firm, smooth dough. Rest for 30 minutes.",
          "Divide into 20 pieces and roll into thin ropes. Twist pairs together and join the ends into rings.",
          "Boil the rings a few at a time for about 30 seconds, until they float. Drain.",
          "Brush with egg, scatter with seeds or salt, and bake at 220°C for 15 to 18 minutes until golden."
        ]
      },
      image: { url: W + "9/97/Obwarzanki_krakowskie.jpg/960px-Obwarzanki_krakowskie.jpg", author: "Chris Brown", license: "CC BY 2.0", page: C + "Obwarzanki_krakowskie.jpg" }
    },
    {
      id: "cobb-salad",
      name: "Cobb salad",
      nameHint: "Cobb salad",
      course: "Salad · Chopped",
      blurb: "Finely chopped lettuce laid with rows of chicken, bacon, egg, avocado, tomato and blue cheese in neat stripes. A salad that's a whole meal.",
      region: "North America",
      continent: "North America",
      common: ["Romaine lettuce", "Tomato", "Bacon", "Chicken breast", "Hard-boiled eggs"],
      distinctive: ["Avocado", "Roquefort cheese", "Chives", "Red wine vinaigrette"],
      note: "Legend says a restaurant owner threw it together near midnight from leftovers in his own kitchen.",
      origin: { place: "Hollywood, Los Angeles", country: "United States", iso: "840", lat: 34.101, lng: -118.3265, radiusKm: 40 },
      disputed: "Accounts credit owner Robert Cobb, his chef Paul Posti, or executive chef Robert Kreis, perhaps as early as 1929.",
      story: "The most common story dates it to 1937 at the Hollywood Brown Derby restaurant, where it became a signature dish. It is named after owner Robert Howard Cobb, who is said to have raided the kitchen late at night and chopped up leftovers with bacon from the line cook. Another version says he made it, finely chopped, for the showman Sid Grauman after dental work.",
      recipe: {
        serves: "Serves 2", time: "30 min",
        ingredients: ["1 romaine heart, finely chopped", "1 cooked chicken breast, diced", "4 rashers bacon, crisped and crumbled", "2 hard-boiled eggs, chopped", "1 avocado, diced", "1 tomato, diced", "60 g Roquefort, crumbled", "Chives", "Red wine vinaigrette"],
        steps: [
          "Spread the chopped lettuce over a wide, shallow bowl.",
          "Lay the chicken, bacon, egg, avocado, tomato and cheese on top in neat rows.",
          "Scatter with chopped chives.",
          "Bring to the table, pour over the vinaigrette and toss together before eating."
        ]
      },
      image: { url: W + "3/38/Cobb_salad%2C_15_October_2010.jpg/960px-Cobb_salad%2C_15_October_2010.jpg", author: "Jodimichelle", license: "CC BY-SA 2.0", page: C + "Cobb_salad,_15_October_2010.jpg" }
    },
    {
      id: "adjarian-khachapuri",
      name: "Adjarian khachapuri",
      nameHint: "Adjarian khachapuri",
      course: "Bread · Baked, finished at the table",
      blurb: "A boat-shaped bread filled with molten, tangy cheese, served with a raw egg yolk and a slab of butter in the middle to stir in.",
      region: "Western Asia",
      continent: "Asia",
      common: ["Flour", "Yeast", "Milk", "Butter", "Egg"],
      distinctive: ["Brined white cheeses (imeruli and sulguni)", "A raw egg yolk, stirred in at the table"],
      note: "Its shape is said to represent a boat on the sea, with the yolk as the sun.",
      origin: { place: "Batumi, Adjara", country: "Georgia", iso: "268", lat: 41.6168, lng: 41.6367, radiusKm: 60 },
      disputed: "This boat-shaped one belongs to all of Adjara rather than one town.",
      story: "Khachapuri, cheese-filled bread, is Georgia's national dish and is on the country's list of intangible cultural heritage. The Adjarian version comes from Adjara on the Black Sea coast, whose capital is Batumi. Its open boat shape, filled with cheese and topped with butter and an egg yolk, is said to represent a boat, the sea and the sun.",
      recipe: {
        serves: "Makes 2", time: "1 hr 30 min",
        ingredients: ["300 g plain flour", "5 g dried yeast", "150 ml warm milk", "1 tsp sugar and ½ tsp salt", "300 g mixed cheese: feta-style brined cheese and mozzarella, grated", "2 egg yolks", "40 g butter"],
        steps: [
          "Mix the flour, yeast, milk, sugar and salt into a soft dough and leave to rise for 1 hour.",
          "Roll into two ovals. Roll the long sides inwards and pinch the ends to form boats.",
          "Fill with the cheese and bake at 230°C for 12 to 15 minutes until golden.",
          "Make a well in the cheese, drop in an egg yolk and a slab of butter, and return to the oven for 1 minute. Stir together at the table."
        ]
      },
      image: { url: W + "0/02/Khachapuri_Adjaruli_with_egg_and_butter_2016.jpg/960px-Khachapuri_Adjaruli_with_egg_and_butter_2016.jpg", author: "Eugene Krasnaok", license: "CC BY 4.0", page: C + "Khachapuri_Adjaruli_with_egg_and_butter_2016.jpg" }
    },
    {
      id: "pan-de-jamon",
      name: "Pan de jamón",
      nameHint: "Pan de jamón",
      course: "Bread · Rolled and baked",
      blurb: "A soft, glossy loaf rolled around cured pork and studded with sweet and salty things, so that every slice shows a spiral.",
      region: "South America",
      continent: "South America",
      common: ["Flour", "Yeast", "Milk", "Butter", "Eggs"],
      distinctive: ["Sliced ham", "Raisins", "Stuffed green olives"],
      note: "First advertised by a bakery in December 1905. One account says it began as a way to use the last scraps of meat left on the bone.",
      origin: { place: "Caracas", country: "Venezuela", iso: "862", lat: 10.5055, lng: -66.9146, radiusKm: 40 },
      disputed: null,
      story: "Lucas Ramella, a doctor who owned the Panadería Ramella in central Caracas, sold the first ones for Christmas 1905: plain dough with small cubes of ham. Rival bakeries had their own on sale a year later, and over time bakers added raisins, olives and other extras. It is now a fixture of the Christmas table across Venezuela.",
      recipe: {
        serves: "Makes 1 large loaf", time: "1 hr, plus 2 hr rising",
        ingredients: ["500 g strong white flour", "7 g dried yeast", "60 g sugar and 1 tsp salt", "200 ml warm milk", "1 egg, plus 1 beaten egg to glaze", "75 g soft butter", "400 g thinly sliced ham", "75 g raisins, soaked in warm water and drained", "100 g pimento-stuffed green olives"],
        steps: [
          "Knead the flour, yeast, sugar, salt, milk, egg and butter into a smooth, soft dough, about 10 minutes. Cover and leave to rise for 1½ hours.",
          "Roll out to a rectangle about 40 × 30 cm. Cover with the ham, leaving a bare strip along one long edge, then scatter over the raisins and olives.",
          "Roll up tightly towards the bare edge, seal it and tuck in the ends. Lay seam side down on a lined tray, prick the top with a fork and leave for 30 minutes.",
          "Brush with beaten egg and bake at 180°C for 35 to 40 minutes, until deep golden. Cool for 20 minutes before slicing."
        ]
      },
      image: { url: W + "6/6d/Pan_de_jamon,_Venezuelan_food.jpg/960px-Pan_de_jamon,_Venezuelan_food.jpg", author: "Wilfredo Rodríguez", license: "CC BY-SA 4.0", page: C + "Pan_de_jamon,_Venezuelan_food.jpg" }
    },
    {
      id: "hot-dry-noodles",
      name: "Hot dry noodles",
      nameHint: "Hot dry noodles",
      course: "Noodles · Blanched and dressed",
      blurb: "Springy wheat noodles with no broth at all, tossed while steaming hot in a thick, nutty sauce with crunchy pickles.",
      region: "East Asia",
      continent: "Asia",
      common: ["Wheat noodles", "Soy sauce", "Spring onion", "Garlic"],
      distinctive: ["Sesame paste", "Pickled radish", "Pickled long beans", "Chilli oil"],
      note: "Legend says a hawker in the 1930s spilled sesame oil over his unsold noodles, then boiled them up again the next morning and gave the result its name.",
      origin: { place: "Wuhan", country: "China", iso: "156", lat: 30.5928, lng: 114.3055, radiusKm: 40 },
      disputed: "Another account credits Cai Mingwei, a noodle seller in the same city who worked out the sesame-paste version sold today.",
      story: "The best-known story credits Li Bao, a food seller in the Hankou district of Wuhan in the 1930s. To stop his leftover noodles spoiling in the heat he boiled and drained them, then knocked sesame oil over them by accident. Reheated and seasoned the next day, they sold out. The city is now known for its breakfasts, and this is the favourite.",
      recipe: {
        serves: "Serves 2", time: "25 min",
        ingredients: ["300 g fresh alkaline wheat noodles (or fresh ramen noodles)", "1 tbsp toasted sesame oil", "4 tbsp Chinese sesame paste, or tahini with 1 tsp sesame oil", "4 tbsp hot water", "2 tbsp light soy sauce and 1 tsp dark soy sauce", "1 tsp black rice vinegar and ½ tsp sugar", "1 small garlic clove, crushed into 1 tbsp water", "4 tbsp chopped pickled radish or pickled long beans", "2 spring onions, sliced, and chilli oil to taste"],
        steps: [
          "Boil the noodles until almost done, a minute less than the packet says. Drain, toss with the sesame oil and spread on a tray to cool, fanning them so they stay separate.",
          "Stir the hot water into the sesame paste a little at a time until it is smooth and pourable. Mix in the soy sauces, vinegar and sugar.",
          "Dip the noodles in boiling water for 20 to 30 seconds, until piping hot, then drain well and divide between two bowls.",
          "Add the sauce, garlic water, pickles, spring onion and chilli oil. Toss thoroughly and eat at once, before the sauce stiffens."
        ]
      },
      image: { url: W + "9/9b/Reganmian_Noodles_in_Xinyang.jpg/960px-Reganmian_Noodles_in_Xinyang.jpg", author: "Renato Ganoza", license: "CC BY 2.0", page: C + "Reganmian_Noodles_in_Xinyang.jpg" }
    },
    {
      id: "luwombo",
      name: "Luwombo",
      nameHint: "Luwombo",
      course: "Stew · Steamed in leaves",
      blurb: "Meat in a rich nut sauce, tied up in a smoked leaf and steamed for hours until it is tender and faintly smoky.",
      region: "East Africa",
      continent: "Africa",
      common: ["Chicken", "Onion", "Tomatoes", "Salt"],
      distinctive: ["Banana leaves, softened over a flame", "Groundnut paste"],
      note: "Created in 1887 by the head cook to a king. For years it was served only to royalty and their guests.",
      origin: { place: "Mengo, Kampala", country: "Uganda", iso: "800", lat: 0.3017, lng: 32.5661, radiusKm: 40 },
      disputed: null,
      story: "Kawuuta, head cook to Kabaka (King) Mwanga of Buganda, is said to have first served it in 1887, wrapping a whole royal meal in a banana leaf. The kingdom's main palace stands on Mengo Hill, now part of Kampala. Once reserved for the king, his chiefs and his visitors, luwombo is now eaten all over Uganda.",
      recipe: {
        serves: "Serves 4", time: "2 hr 30 min",
        ingredients: ["4 large pieces of banana leaf, plus extra to line the pan", "8 bone-in chicken pieces, skin removed", "2 tbsp oil", "1 onion, chopped", "3 tomatoes, chopped", "150 g smooth unsweetened peanut butter", "400 ml warm water or chicken stock", "1 tsp salt", "Kitchen string, and boiled plantain or rice to serve"],
        steps: [
          "Pass the leaves over a low flame, or dip them in boiling water, until they turn glossy and bend without splitting. Trim off the thick rib.",
          "Brown the chicken in the oil and set aside. Soften the onion in the same pan, add the tomatoes and cook to a thick sauce.",
          "Stir the peanut butter into the warm water until smooth, add to the pan with the salt and simmer for 5 minutes.",
          "Sit each leaf in a bowl, add 2 pieces of chicken and a quarter of the sauce, then gather up the edges and tie tightly.",
          "Stand the parcels on a rack lined with spare leaves over simmering water. Cover and steam for 1½ to 2 hours, topping up the water, until the chicken is cooked through and very tender."
        ]
      },
      image: { url: W + "b/b0/Chicken_Luwombo_stew_02.jpg/960px-Chicken_Luwombo_stew_02.jpg", author: "Ssemmanda will", license: "CC BY-SA 4.0", page: C + "Chicken_Luwombo_stew_02.jpg" }
    },
    {
      id: "banoffee-pie",
      name: "Banoffee pie",
      nameHint: "Banoffee pie",
      course: "Dessert · Assembled, chilled",
      blurb: "A crisp shell filled with soft caramel, sliced fruit and a thick cloud of whipped cream, often dusted with coffee or chocolate.",
      region: "Northern Europe",
      continent: "Europe",
      common: ["Flour", "Butter", "Sugar", "Double cream"],
      distinctive: ["Bananas", "Boiled condensed milk", "Coffee"],
      note: "Worked out in 1971 by a chef and a restaurant owner who tried apples and mandarins first. The owner made up the name.",
      origin: { place: "Jevington, East Sussex", country: "United Kingdom", iso: "826", lat: 50.792, lng: 0.214, radiusKm: 50 },
      disputed: null,
      story: "Chef Ian Dowding and owner Nigel Mackenzie created it in 1971 at the Hungry Monk, a restaurant in the village of Jevington. Dowding had been struggling with an American recipe for a coffee toffee pie, until his sister told him about boiling tins of condensed milk into soft toffee. Mackenzie suggested bananas, and the name. They spelled it “banoffi”.",
      recipe: {
        serves: "Serves 8", time: "1 hr, plus chilling",
        ingredients: ["300 g shortcrust pastry", "1 tin (397 g) ready-made caramel or dulce de leche", "3 ripe but firm bananas", "300 ml double cream", "1 tbsp caster sugar", "½ tsp instant coffee powder, plus a pinch to finish"],
        steps: [
          "Line a deep 23 cm tart tin with the pastry and chill for 30 minutes. Bake blind with baking beans at 190°C for 15 minutes, then without them for 10 more, until crisp and golden. Cool completely.",
          "Beat the caramel until smooth and spread it over the base. Use a tin sold as caramel: boiling sealed tins of condensed milk at home is risky, as they can burst.",
          "Slice the bananas and lay them over the caramel.",
          "Whip the cream with the sugar and coffee to soft peaks, spoon it over the bananas right to the edge and dust with a little more coffee. Chill for an hour and eat the same day."
        ]
      },
      image: { url: W + "a/ac/Banoffeepie.jpg/960px-Banoffeepie.jpg", author: "Glen MacLarty", license: "CC BY 2.0", page: C + "Banoffeepie.jpg" }
    },
    {
      id: "loco-moco",
      name: "Loco moco",
      nameHint: "Loco moco",
      course: "Main · Griddled",
      blurb: "A bed of plain white rice under a grilled beef patty and a fried egg, all smothered in brown gravy.",
      region: "North America",
      continent: "North America",
      common: ["White rice", "Minced beef", "Egg", "Onion"],
      distinctive: ["Brown gravy", "Soy sauce"],
      note: "Put together in 1949 for hungry teenagers who wanted something cheap, filling and quicker than a sandwich. It took the nickname of one of them.",
      origin: { place: "Hilo, Hawaii", country: "United States", iso: "840", lat: 19.7241, lng: -155.0868, radiusKm: 40 },
      disputed: "Café 100, another diner in the same town, is sometimes named as the place that served it first.",
      story: "Richard and Nancy Inouye ran the Lincoln Grill in Hilo, where a teenage sports club called the Lincoln Wreckers liked to hang out. In 1949 the teenagers asked for something they could afford, and Nancy filled a noodle bowl with rice, a hamburger patty and gravy. One boy's nickname was “Crazy”, so they called it “loco”. “Moco” was added because it rhymed.",
      recipe: {
        serves: "Serves 4", time: "40 min",
        ingredients: ["600 g minced beef", "1 small onion, half finely chopped and half sliced", "1 tsp Worcestershire sauce", "2 tbsp butter", "2 tbsp plain flour", "500 ml beef stock", "1 tbsp soy sauce", "4 eggs", "Cooked short-grain rice for 4"],
        steps: [
          "Mix the beef with the chopped onion, Worcestershire sauce, salt and pepper. Shape into 4 flat patties.",
          "Fry over a medium-high heat for 4 to 5 minutes a side, until browned and cooked through (71°C in the middle). Keep warm.",
          "Melt the butter in the same pan and fry the sliced onion until soft. Stir in the flour for a minute, then whisk in the stock and soy sauce and simmer until thick.",
          "Fry the eggs. Pile rice into bowls, add a patty, pour over plenty of gravy and top with an egg."
        ]
      },
      image: { url: W + "b/b3/Loco_moco_(32605169782).jpg/960px-Loco_moco_(32605169782).jpg", author: "California Cow", license: "CC BY 2.0", page: C + "Loco_moco_(32605169782).jpg" }
    },
    {
      id: "knafeh",
      name: "Knafeh nabulsieh",
      nameHint: "Knafeh",
      course: "Dessert · Baked and syrup-soaked",
      blurb: "Molten, stretchy white cheese under a crisp orange crust, drenched in scented syrup and cut into squares while hot.",
      region: "Western Asia",
      continent: "Asia",
      common: ["Butter or ghee", "Sugar", "Lemon juice"],
      distinctive: ["Shredded filo pastry (kataifi)", "Soft white brined cheese, desalted", "Orange blossom water", "Pistachios"],
      note: "Older versions were filled with nuts. This one depends on a firm, salty local cheese that is soaked until it turns mild.",
      origin: { place: "Nablus", country: "Palestine", iso: "275", lat: 32.2211, lng: 35.2544, radiusKm: 40 },
      disputed: "Knafeh in general is older. Popular stories place the first in Egypt or in Damascus, made for a caliph during Ramadan.",
      story: "Sweets called knafeh appear in medieval Arabic cookbooks, but the cheese-filled one is tied to Nablus and carries its name: knafeh nabulsieh. It is made with the city's own white cheese. In 2009 bakers there laid out a record-breaking tray about 74 metres long, using some 600 kg of cheese.",
      recipe: {
        serves: "Serves 8", time: "1 hr, plus soaking",
        ingredients: ["400 g Nabulsi or Akkawi cheese (or 300 g firm mozzarella and 100 g ricotta)", "250 g kataifi pastry, thawed", "125 g ghee or butter, melted", "A few drops of orange food colouring (optional)", "Syrup: 200 g sugar, 120 ml water, 1 tsp lemon juice, 1 tsp orange blossom water", "2 tbsp chopped pistachios"],
        steps: [
          "Slice brined cheese and soak it in cold water for several hours in the fridge, changing the water often, until it no longer tastes salty. Drain well and grate. Mozzarella and ricotta need no soaking.",
          "Simmer the sugar, water and lemon juice for 5 minutes. Add the orange blossom water and leave to cool.",
          "Chop the pastry finely and rub in the melted ghee, and the colouring if using. Press two-thirds firmly into a buttered 25 cm tin.",
          "Spread the cheese over, cover with the rest of the pastry and bake at 190°C for 30 to 35 minutes, until crisp and golden underneath.",
          "Turn out upside down, pour over most of the syrup straight away and scatter with pistachios. Eat hot."
        ]
      },
      image: { url: W + "0/06/Nablus_souq_kanafeh_131_-_Aug_2011.jpg/960px-Nablus_souq_kanafeh_131_-_Aug_2011.jpg", author: "Guillaume Paumier", license: "CC BY 3.0", page: C + "Nablus_souq_kanafeh_131_-_Aug_2011.jpg" }
    },
    {
      id: "pique-macho",
      name: "Pique macho",
      nameHint: "Pique macho",
      course: "Sharing plate · Fried",
      blurb: "A mountain of chips piled with chopped beef, sliced sausage, onion, tomato, boiled egg and hot peppers, in its own gravy.",
      region: "South America",
      continent: "South America",
      common: ["Potatoes", "Beef", "Onion", "Tomatoes", "Boiled eggs"],
      distinctive: ["Sausages", "Locoto chillies", "Beer"],
      note: "Invented in the 1970s for a group of regulars, some of them airline pilots, who wanted one big dish to pick at together over drinks.",
      origin: { place: "Cochabamba", country: "Bolivia", iso: "068", lat: -17.3895, lng: -66.1568, radiusKm: 40 },
      disputed: null,
      story: "Evangelina Rojas and Honorato Quiñones ran a restaurant called El Prado in Cochabamba. One group of regulars, including airline pilots, met there on Saturday afternoons and wanted something to pick at late into the night, so Evangelina put together this plate. The story goes that the heat of the chillies made diners cry out that it was a snack “for machos”.",
      recipe: {
        serves: "Serves 4", time: "50 min",
        ingredients: ["1 kg potatoes, cut into chips", "Oil for frying", "600 g beef sirloin or rump, in bite-sized pieces", "3 frankfurters or cooked sausages, sliced", "1 tsp ground cumin and 2 garlic cloves, crushed", "1 tbsp soy sauce and 150 ml beer", "2 red onions, sliced", "3 tomatoes, in wedges", "1 or 2 locoto or other hot red chillies, sliced", "4 hard-boiled eggs, quartered"],
        steps: [
          "Fry the chips in batches at 150°C until soft, then again at 185°C until crisp. Drain and salt.",
          "Toss the beef with the cumin, garlic, salt and pepper. Sear in a very hot pan in two batches, then lift out.",
          "Brown the sausages in the same pan. Pour in the beer and soy sauce and let it bubble for a few minutes to make a thin gravy.",
          "Return the beef with half the onion, tomato and chilli, and toss for 2 minutes so the vegetables stay crisp.",
          "Pile the chips on a big platter, tip everything over and top with the eggs and the remaining raw onion, tomato and chilli."
        ]
      },
      image: { url: W + "8/81/Inigualable_pique_macho_Cochabambino.jpg/960px-Inigualable_pique_macho_Cochabambino.jpg", author: "EloyTigre", license: "CC BY-SA 4.0", page: C + "Inigualable_pique_macho_Cochabambino.jpg" }
    },
    {
      id: "frog-cake",
      name: "Frog cake",
      nameHint: "Frog cake",
      course: "Cake · Filled and iced",
      blurb: "A small square of jam sponge under a dome of cream, sealed in smooth coloured fondant, with a wide-open mouth and two tiny eyes.",
      region: "Oceania",
      continent: "Oceania",
      common: ["Flour", "Eggs", "Sugar", "Butter"],
      distinctive: ["Raspberry jam", "Whipped buttercream", "Fondant icing"],
      note: "A bakery's tearoom treat from the 1920s, thought to be inspired by the iced petits fours the owner saw in Paris. The original came in just one colour.",
      origin: { place: "Adelaide", country: "Australia", iso: "036", lat: -34.9285, lng: 138.6007, radiusKm: 40 },
      disputed: "The year and the inventor are uncertain. Accounts give 1922 or 1923, and the bakery credits no single person.",
      story: "Balfours, a bakery that traces its roots in Adelaide to 1853, introduced the cake in the early 1920s for its tearooms. A family member may have been inspired by fondant-covered cakes on a 1923 trip to Paris. For decades it was sold only in South Australia, where the National Trust listed it as a heritage icon in 2001.",
      recipe: {
        serves: "Makes 9", time: "1 hr 30 min, plus chilling",
        ingredients: ["Sponge: 3 eggs, 100 g caster sugar, 100 g self-raising flour, 40 g melted butter", "4 tbsp raspberry jam", "Buttercream: 150 g soft butter, 300 g icing sugar, 1 tsp vanilla, 1 tbsp milk", "600 g ready-to-roll fondant icing, coloured green", "A little white and dark icing, for the eyes"],
        steps: [
          "Whisk the eggs and sugar for 8 minutes until thick and pale. Fold in the flour, then the butter. Bake in a lined 20 cm square tin at 180°C for 18 to 20 minutes, until springy. Cool.",
          "Split the sponge, sandwich it with the jam and cut into 9 squares.",
          "Beat the butter, icing sugar, vanilla and milk until fluffy. Spoon a tall dome on each square and chill for 1 hour, until firm.",
          "Roll out the fondant thinly, cut into 9 pieces and drape one over each cake. Smooth it down and trim the base.",
          "Dip a sharp knife in hot water, wipe it dry and cut a slit across the front of each dome. Ease it open into a mouth, then pipe on two eyes."
        ]
      },
      image: { url: W + "4/46/Frog_cakes.jpg/960px-Frog_cakes.jpg", author: "Bilby", license: "CC BY-SA 3.0", page: C + "Frog_cakes.jpg" }
    },
    {
      id: "vigoron",
      name: "Vigorón",
      nameHint: "Vigorón",
      course: "Street food · Boiled and fried",
      blurb: "Soft boiled root vegetable and crunchy pork crackling under a heap of sharp, chilli-spiked cabbage slaw.",
      region: "Central America",
      continent: "North America",
      common: ["Cabbage", "Tomato", "Onion", "Vinegar"],
      distinctive: ["Cassava (yuca)", "Pork crackling (chicharrón)", "A square of banana leaf, as the plate"],
      note: "Created around 1914 by a woman selling food at baseball games. She borrowed the name from a poster for a health tonic.",
      origin: { place: "Granada", country: "Nicaragua", iso: "558", lat: 11.9299, lng: -85.956, radiusKm: 40 },
      disputed: null,
      story: "According to a 1971 history of Granada by Alejandro Barberena Pérez, the dish was invented in 1914 by María Luisa Cisneros Lacayo, known as “La Loca”. She sold food at the city's first baseball games and wanted something to beat her rivals' boiled corn. The name came from an advert for a tonic called Vigorón.",
      recipe: {
        serves: "Serves 4", time: "45 min, plus resting",
        ingredients: ["1 kg cassava (yuca), fresh or frozen, peeled and cut into chunks", "½ white cabbage, finely shredded", "2 tomatoes, diced", "½ onion, finely sliced", "1 hot chilli, finely chopped", "5 tbsp white vinegar and the juice of 1 lime", "200 g pork crackling (chicharrón), ideally with some meat on it", "4 squares of banana leaf, washed (optional)"],
        steps: [
          "Mix the cabbage, tomatoes, onion, chilli, vinegar and lime juice with 1 tsp salt. Leave for at least 30 minutes, tossing now and then.",
          "Put the cassava in plenty of salted water and boil for 25 to 30 minutes, until completely tender. Never eat it raw or underdone.",
          "Drain, throw away the water and pull out any woody core.",
          "Lay the hot cassava on the leaves, add the crackling and pile the slaw and its juices on top."
        ]
      },
      image: { url: W + "0/09/VIGORON.JPG/960px-VIGORON.JPG", author: "a Wikimedia Commons user", license: "Public domain", page: C + "VIGORON.JPG" }
    },
    {
      id: "kouign-amann",
      name: "Kouign-amann",
      nameHint: "Kouign-amann",
      course: "Pastry · Baked",
      blurb: "A round, flat cake of folded bread dough, soft and buttery inside, with a shiny, shattering crust of caramelised sugar.",
      region: "Western Europe",
      continent: "Europe",
      common: ["Flour", "Yeast", "Water", "Sugar"],
      distinctive: ["A startling amount of salted butter"],
      note: "Said to have been improvised around 1860 by a baker who had run out of cakes on a busy day. Its name simply means “butter cake”.",
      origin: { place: "Douarnenez, Brittany", country: "France", iso: "250", lat: 48.0923, lng: -4.3298, radiusKm: 50 },
      disputed: "Some suggest it grew out of a Swedish cake, as the port once traded with Scandinavia. The baker's story rests on family and local tradition.",
      story: "Family and local tradition credit Yves-René Scordia, a baker in Douarnenez, around 1860. On a busy day he is said to have folded butter and sugar into plain bread dough to feed waiting customers. The name is Breton: kouign for cake, amann for butter. The traditional recipe is roughly 40 per cent dough, 30 per cent butter and 30 per cent sugar.",
      recipe: {
        serves: "Serves 8", time: "1 hr 30 min, plus rising and chilling",
        ingredients: ["250 g strong white flour", "5 g dried yeast and ½ tsp salt", "160 ml lukewarm water", "200 g cold salted butter, plus extra for the tin", "200 g caster sugar"],
        steps: [
          "Knead the flour, yeast, salt and water into a smooth dough. Leave to rise for 1 hour, then chill for 30 minutes.",
          "Beat the butter flat between sheets of baking paper to a 15 cm square. Roll the dough to a 25 cm square, sit the butter on it diagonally and fold the corners over to seal.",
          "Roll out to a long rectangle, fold in three like a letter and chill for 30 minutes. Repeat, scattering half the sugar over the dough before folding. Chill again.",
          "Roll out once more, scatter with most of the remaining sugar, fold in three and shape into a 23 cm round. Press into a well-buttered solid cake tin (not a loose-based one, as the caramel leaks).",
          "Sprinkle with the last of the sugar and bake at 190°C for 40 to 45 minutes, until dark golden. Wait 5 minutes, then turn out carefully: the caramel is scalding. Eat warm."
        ]
      },
      image: { url: W + "8/85/Kouignamann.JPG/960px-Kouignamann.JPG", author: "Haltopub", license: "Public domain", page: C + "Kouignamann.JPG" }
    },
    {
      id: "kathi-roll",
      name: "Kathi roll",
      nameHint: "Kathi roll",
      course: "Street food · Rolled and grilled",
      blurb: "Spiced, charred meat rolled up in a flaky, egg-coated flatbread with raw onion, and handed over in a twist of paper.",
      region: "South Asia",
      continent: "Asia",
      common: ["Chicken", "Eggs", "Onion", "Yoghurt", "Lime"],
      distinctive: ["Paratha", "Green chillies", "Garam masala"],
      note: "The name means “stick”. It came decades after the dish, when the cooks swapped their heavy iron skewers for light bamboo ones.",
      origin: { place: "Kolkata", country: "India", iso: "356", lat: 22.5726, lng: 88.3639, radiusKm: 40 },
      disputed: null,
      story: "Nizam's in Kolkata began as a stall selling kebabs and parathas and became a restaurant in 1932. At some point somebody there rolled one inside the other. One story says it was for British customers who didn't want greasy fingers, another that it was for commuters in a hurry. Nobody wrote it down, but the kitchen itself isn't in doubt.",
      recipe: {
        serves: "Serves 4", time: "45 min, plus marinating",
        ingredients: ["500 g boneless chicken thighs, in small chunks", "4 tbsp thick yoghurt", "1 tbsp ginger and garlic paste", "1 tsp garam masala, 1 tsp chilli powder and 1 tsp salt", "4 frozen parathas", "4 eggs, beaten with a pinch of salt", "1 red onion, thinly sliced", "2 green chillies, chopped", "1 lime"],
        steps: [
          "Mix the chicken with the yoghurt, ginger and garlic paste, spices and salt. Chill for at least 1 hour. If you are using wooden skewers, soak them in water.",
          "Thread onto skewers and grill under a high heat for 12 to 15 minutes, turning, until charred at the edges and cooked through.",
          "Cook a paratha in a hot oiled pan until golden on both sides. Pour a quarter of the egg into the pan, press the paratha on top and flip once the egg has set. Repeat with the rest.",
          "Lay the chicken along the egg side with onion, chillies and a squeeze of lime. Roll up tightly and wrap the bottom half in paper."
        ]
      },
      image: { url: W + "f/fc/Kolkata_Rolls.jpg/960px-Kolkata_Rolls.jpg", author: "Satyajit Dhawale", license: "CC BY-SA 4.0", page: C + "Kolkata_Rolls.jpg" }
    },
    {
      id: "chifrijo",
      name: "Chifrijo",
      nameHint: "Chifrijo",
      course: "Bar snack · Layered in a bowl",
      blurb: "Rice, soft beans and crunchy pork stacked in a small bowl, with a sharp tomato salsa on top and tortilla chips for digging in.",
      region: "Central America",
      continent: "North America",
      common: ["Rice", "Tomatoes", "Onion", "Coriander", "Lime"],
      distinctive: ["Fried pork belly", "Red beans", "Tortilla chips"],
      note: "A bar owner got bored of his usual supper and asked his cook for something different. The name joins the words for its pork and its beans.",
      origin: { place: "Tibás, San José", country: "Costa Rica", iso: "188", lat: 9.9575, lng: -84.0816, radiusKm: 40 },
      disputed: "The bar and its owner are agreed, but not the date. Accounts put it anywhere from 1979 to the 1990s.",
      story: "Miguel Cordero ran a bar in Tibás, just north of central San José. One night, usually dated to 1979, he had pork crackling, beans, rice and salsa put together in one bowl, and his customers wanted it too. He later registered the name. In 2014 his family sued 49 businesses for using it, and a court rejected the claim.",
      recipe: {
        serves: "Serves 4", time: "1 hr 15 min",
        ingredients: ["600 g pork belly, skin removed, in 2 cm cubes", "1 tsp salt", "1 tin (400 g) red kidney beans, with their liquid", "1 garlic clove, crushed, and ½ tsp ground cumin", "400 g cooked white rice, hot", "3 tomatoes, finely diced", "½ onion, finely diced", "A handful of coriander, chopped", "2 limes", "Tortilla chips and sliced avocado, to serve"],
        steps: [
          "Put the pork and salt in a wide pan with water to just cover. Simmer for about 45 minutes, until the water is gone and the pork is tender.",
          "Let the pork fry gently in its own fat for 10 to 15 minutes, turning, until brown and crisp. It can spit, so keep a splatter guard handy. Drain on kitchen paper.",
          "Simmer the beans with the garlic and cumin until thick. Mix the tomatoes, onion, coriander and lime juice with a pinch of salt.",
          "Layer rice, beans and pork in small bowls. Top with the salsa and avocado and stand tortilla chips round the edge."
        ]
      },
      image: { url: W + "1/10/Chifrijo.jpg/960px-Chifrijo.jpg", author: "Roberto Rodríguez", license: "CC BY-SA 2.0", page: C + "Chifrijo.jpg" }
    },
    {
      id: "cullen-skink",
      name: "Cullen skink",
      nameHint: "______ skink",
      course: "Soup · Simmered in milk",
      blurb: "A thick, creamy soup of smoked fish, potato and onion, pale gold and gently smoky.",
      region: "Northern Europe",
      continent: "Europe",
      common: ["Potatoes", "Onion", "Milk", "Butter"],
      distinctive: ["Smoked haddock", "Bay leaf"],
      note: "The second word once meant a broth made from shin of beef. When beef cost too much, families here used what the boats brought in.",
      origin: { place: "Cullen, Moray", country: "United Kingdom", iso: "826", lat: 57.68, lng: -2.82, radiusKm: 50 },
      disputed: null,
      story: "In the 1890s the harbour at Cullen was busy with herring boats, and the village was known for its smoked haddock. Fishing families put the fish in the pot with potatoes, onions and milk in place of the beef they could no longer afford. The town still guards its soup: a world championship for making it is held there.",
      recipe: {
        serves: "Serves 4", time: "45 min",
        ingredients: ["500 g undyed smoked haddock fillet", "600 ml whole milk", "1 bay leaf", "50 g butter", "1 large onion, finely chopped", "500 g floury potatoes, peeled and diced", "300 ml water", "Chives or parsley, chopped", "Crusty bread or oatcakes, to serve"],
        steps: [
          "Lay the haddock in a wide pan with the milk and bay leaf. Bring slowly to a simmer and cook for about 5 minutes, until the fish flakes. Lift it out and keep the milk.",
          "Melt the butter in a clean pan and soften the onion for 10 minutes without browning. Add the potatoes and water and simmer for 15 minutes, until tender.",
          "Lift out a third of the potatoes. Mash the rest into the liquid, then strain in the milk and warm through without boiling.",
          "Flake the fish, removing the skin and every bone. Return it to the pan with the whole potatoes, season with pepper, taste for salt and scatter with chives."
        ]
      },
      image: { url: W + "f/f6/Cullen_Skink.JPG/960px-Cullen_Skink.JPG", author: "Metukkalihis", license: "CC BY-SA 3.0", page: C + "Cullen_Skink.JPG" }
    },
    {
      id: "garba",
      name: "Garba",
      nameHint: "Garba",
      course: "Street food · Fried and steamed",
      blurb: "Chunks of dark fried fish on a heap of tangy, steamed cassava grains, with chopped raw onion and very hot chilli.",
      region: "West Africa",
      continent: "Africa",
      common: ["Onion", "Tomatoes", "Vegetable oil", "Salt"],
      distinctive: ["Attiéké (fermented cassava)", "Salted tuna", "Scotch bonnet chilli"],
      note: "It began with cheap tuna that nobody else wanted, and it carries a man's name. People still argue over which man.",
      origin: { place: "Abidjan", country: "Côte d'Ivoire", iso: "384", lat: 5.3364, lng: -4.0267, radiusKm: 40 },
      disputed: "One story names it after Dicoh Garba, a government minister. Another credits a street seller from Niger who was called Garba.",
      story: "In the 1970s, the story goes, salted tuna was piling up at the port of Abidjan, and the minister Dicoh Garba pushed for it to be sold cheaply. Sellers, many of them from Niger, fried it and served it with attiéké. A rival legend says the first of those sellers was himself called Garba. The stalls are known as garbadromes.",
      recipe: {
        serves: "Serves 4", time: "40 min",
        ingredients: ["600 g fresh tuna, in thick chunks", "1½ tsp salt", "2 garlic cloves, crushed", "3 tbsp plain flour", "Vegetable oil, for shallow frying", "500 g frozen or dried attiéké (or couscous)", "2 onions, finely diced", "2 tomatoes, finely diced", "1 Scotch bonnet chilli, finely chopped", "1 stock cube, crumbled (optional)"],
        steps: [
          "Rub the tuna with the salt and garlic and chill for 20 minutes. Pat dry and dust with the flour.",
          "Steam the attiéké as the packet says until hot and fluffy. Loosen it with a fork and a spoonful of oil.",
          "Heat 2 cm of oil in a heavy pan and fry the tuna for 3 to 4 minutes a side, until dark, crisp and cooked through. Drain.",
          "Pile the attiéké on a big plate with the tuna, onion, tomato and as much chilli as you dare. Season with a little stock cube and spoon over some of the hot oil. Wash your hands after chopping the chilli."
        ]
      },
      image: { url: W + "7/75/Le_garba.jpg/960px-Le_garba.jpg", author: "Cyriac Gbogou", license: "CC BY-SA 3.0", page: C + "Le_garba.jpg" }
    },
    {
      id: "helado-de-paila",
      name: "Helado de paila",
      nameHint: "Helado de paila",
      course: "Dessert · Spun by hand on ice",
      blurb: "Bright fruit sorbet, whipped by hand in a wide metal pan that spins on a bed of ice, salt and straw.",
      region: "South America",
      continent: "South America",
      common: ["Sugar", "Water", "Lemon juice"],
      distinctive: ["Andean blackberries", "Egg white", "Ice and salt"],
      note: "Family tradition says a teenage girl made the first one in the 1890s, because she had no present for a friend turning fifteen.",
      origin: { place: "Ibarra", country: "Ecuador", iso: "218", lat: 0.3517, lng: -78.1223, radiusKm: 40 },
      disputed: "Similar ice creams were made all over these highlands, including across the northern border around Pasto.",
      story: "Rosalía Suárez of Ibarra made hers in 1896, turning a pan of fruit juice on ice brought down from the Imbabura volcano. She went on to sell it, using a bronze pan and adding salt so the ice stayed colder. Her descendants still run ice cream parlours under her name, and still spin the pan by hand.",
      recipe: {
        serves: "Serves 4 to 6", time: "45 min, plus chilling",
        ingredients: ["600 g blackberries", "150 g sugar", "150 ml water", "2 tbsp lemon juice", "1 pasteurised egg white (from a carton)", "3 kg crushed ice", "500 g coarse salt", "A wide metal bowl, and a bigger bowl for the ice"],
        steps: [
          "Simmer the berries, sugar and water for 5 minutes. Blend, push through a sieve, stir in the lemon juice and chill until very cold.",
          "Mix the ice with the salt in the bigger bowl and nestle the metal bowl into it. Keep the salty ice away from the fruit.",
          "Pour in a third of the fruit. Spin the metal bowl with one hand and scrape the sides with a wooden spoon in the other as the fruit freezes.",
          "Add the rest bit by bit. When it is thick, add the egg white and beat hard for 5 minutes, until pale, smooth and scoopable. Eat at once, or freeze for up to a day."
        ]
      },
      image: { url: W + "5/58/Quito,_helado_de_paila,_street_food,_ice_cream.jpg/960px-Quito,_helado_de_paila,_street_food,_ice_cream.jpg", author: "David Adam Kess", license: "CC BY-SA 4.0", page: C + "Quito,_helado_de_paila,_street_food,_ice_cream.jpg" }
    },
    {
      id: "cha-ca",
      name: "Chả cá",
      nameHint: "Chả cá",
      course: "Main · Grilled, then fried at the table",
      blurb: "Golden, turmeric-stained fish sizzling in a pan with armfuls of dill and spring onion, eaten over cool noodles with peanuts.",
      region: "Southeast Asia",
      continent: "Asia",
      common: ["White fish", "Spring onion", "Rice noodles", "Peanuts"],
      distinctive: ["Turmeric", "Galangal", "Fresh dill", "Shrimp paste"],
      note: "A family cooked it for rebels who met in secret at their house, then opened a restaurant as a cover. The street was later renamed after the dish.",
      origin: { place: "Hanoi", country: "Vietnam", iso: "704", lat: 21.0359, lng: 105.848, radiusKm: 40 },
      disputed: null,
      story: "The Doan family lived at 14 Hang Son, Paint Street, in the old quarter of Hanoi. In the late 1800s they fed this dish to fighters resisting French rule. Their restaurant took its name, La Vong, from a statue of an old fisherman. The family dates it to 1871. Hang Son is now called Cha Ca Street.",
      recipe: {
        serves: "Serves 4", time: "40 min, plus marinating",
        ingredients: ["600 g firm white fish fillet (catfish, cod or monkfish), in large chunks", "2 tsp ground turmeric", "2 tbsp grated galangal or ginger", "2 tbsp fish sauce and 1 tbsp yoghurt", "5 tbsp oil", "1 large bunch of dill, in 5 cm lengths", "8 spring onions, in 5 cm lengths", "300 g thin rice noodles, cooked and cooled", "60 g roasted peanuts", "Dip: 3 tbsp fish sauce, 3 tbsp lime juice, 2 tbsp sugar, 4 tbsp water, 1 chilli"],
        steps: [
          "Mix the fish with the turmeric, galangal, fish sauce, yoghurt and 1 tbsp of the oil. Chill for 1 hour.",
          "Grill under a high heat for about 4 minutes a side, until browned and just cooked. Stir the dip together until the sugar dissolves.",
          "Heat the rest of the oil in a wide pan. Add the fish, then the dill and spring onions, and toss gently for a minute until they wilt.",
          "Serve from the pan over the noodles, with peanuts and the dip. In its home city the dip is often a pungent shrimp paste."
        ]
      },
      image: { url: W + "8/8a/Ch%E1%BA%A3_c%C3%A1_L%C3%A3_V%E1%BB%8Dng_H%C3%A0_N%E1%BB%99i.jpg/960px-Ch%E1%BA%A3_c%C3%A1_L%C3%A3_V%E1%BB%8Dng_H%C3%A0_N%E1%BB%99i.jpg", author: "Phương Huy", license: "Public domain", page: C + "Ch%E1%BA%A3_c%C3%A1_L%C3%A3_V%E1%BB%8Dng_H%C3%A0_N%E1%BB%99i.jpg" }
    },
    {
      id: "hot-brown",
      name: "Hot Brown",
      nameHint: "Hot _____",
      course: "Sandwich · Open and grilled",
      blurb: "Thick toast and sliced turkey hidden under bubbling cheese sauce, with crossed strips of bacon on top.",
      region: "North America",
      continent: "North America",
      common: ["White bread", "Turkey", "Butter", "Milk", "Tomato"],
      distinctive: ["Mornay sauce", "Bacon", "Pecorino or Parmesan"],
      note: "Made in 1926 by a hotel chef for late-night guests who were tired of ham and eggs. It has the hotel's name.",
      origin: { place: "Louisville, Kentucky", country: "United States", iso: "840", lat: 38.2469, lng: -85.7575, radiusKm: 40 },
      disputed: null,
      story: "The Brown Hotel opened in Louisville in 1923. Three years later its chef, Fred K. Schmidt, wanted something new to serve late at night, and built a grander Welsh rarebit. Turkey was a treat then, kept mostly for holidays. The hotel shut in 1971 and did not reopen until 1985, but the rest of Kentucky kept making its sandwich.",
      recipe: {
        serves: "Serves 4", time: "35 min",
        ingredients: ["8 rashers streaky bacon", "60 g butter", "60 g plain flour", "700 ml whole milk, warm", "80 g pecorino or Parmesan, grated, plus extra", "A pinch of nutmeg", "4 thick slices white bread, toasted", "500 g cooked turkey breast, thickly sliced", "2 tomatoes, sliced", "Paprika and parsley, to finish"],
        steps: [
          "Fry or grill the bacon until crisp.",
          "Melt the butter, stir in the flour and cook for 2 minutes. Whisk in the milk a little at a time and simmer for 5 minutes, until thick. Off the heat, stir in the cheese and nutmeg.",
          "Put the toast in one large or four small ovenproof dishes. Lay on the turkey and tomato, pour over the sauce and scatter with cheese.",
          "Grill under a high heat for 5 to 8 minutes, until bubbling, browned in patches and hot right through. Cross 2 rashers over each and dust with paprika and parsley."
        ]
      },
      image: { url: W + "d/d8/Hot_Brown,_Brown_Hotel.jpg/960px-Hot_Brown,_Brown_Hotel.jpg", author: "IluvatarEru", license: "CC BY-SA 4.0", page: C + "Hot_Brown,_Brown_Hotel.jpg" }
    },
    {
      id: "pastilla",
      name: "Pastilla",
      nameHint: "Pastilla",
      course: "Pie · Savoury and sweet",
      blurb: "Shredded poultry, spiced egg and crushed almonds inside crackling thin pastry, finished with icing sugar and cinnamon.",
      region: "North Africa",
      continent: "Africa",
      common: ["Chicken", "Eggs", "Onion", "Almonds", "Butter"],
      distinctive: ["Warqa pastry", "Saffron", "Cinnamon", "Icing sugar"],
      note: "Traditionally filled with pigeon. Its name comes from Spanish, and the thirteenth-century cooks of Moorish Spain wrote down fillings very like it.",
      origin: { place: "Fez", country: "Morocco", iso: "504", lat: 34.065, lng: -4.973, radiusKm: 40 },
      disputed: "Some historians say the thin pastry and the name reached Tétouan first, with migrants from Algeria after 1830.",
      alt: { place: "Tétouan", country: "Morocco", iso: "504", lat: 35.5785, lng: -5.3684, radiusKm: 40 },
      story: "Fez is the city most closely tied to this pie, and its grand version, made with pigeon, belongs to the city's great houses. Muslims and Jews driven out of Spain settled there and brought their cooking with them. In wealthy homes it was often enslaved women who mastered the pastry, dabbing wet dough onto a hot plate to make each sheet.",
      recipe: {
        serves: "Serves 6", time: "1 hr 45 min",
        ingredients: ["1 kg bone-in chicken thighs, skin removed", "2 onions, finely chopped", "1 tsp ground ginger, 2 tsp ground cinnamon and a pinch of saffron", "A bunch of coriander, chopped", "6 eggs, beaten", "150 g blanched almonds, toasted and chopped", "3 tbsp icing sugar, plus extra", "10 sheets filo pastry", "100 g butter, melted"],
        steps: [
          "Simmer the chicken with the onions, ginger, half the cinnamon, the saffron, a teaspoon of salt and 400 ml water for 45 minutes, until falling apart. Lift out and shred, throwing away the bones.",
          "Boil the liquid down to a thick sauce. Add the coriander and eggs and stir over a low heat until fully set and fairly dry. Mix the almonds with the icing sugar and the rest of the cinnamon.",
          "Line a buttered 26 cm tin with 6 overlapping buttered sheets of filo, edges hanging over. Fill with chicken, then egg, then almonds. Fold in the edges and cover with the last buttered sheets, tucked under.",
          "Bake at 190°C for 30 to 35 minutes, until deep golden. Dust with icing sugar and cinnamon."
        ]
      },
      image: { url: W + "5/51/Pastilla_au_poulet.jpg/960px-Pastilla_au_poulet.jpg", author: "drea", license: "CC BY-SA 2.0", page: C + "Pastilla_au_poulet.jpg" }
    },
    {
      id: "tequeno",
      name: "Tequeño",
      nameHint: "Tequeño",
      course: "Party snack · Deep-fried",
      blurb: "A finger of salty white cheese wound in a ribbon of dough and fried until the outside is crisp and the middle stretches.",
      region: "South America",
      continent: "South America",
      common: ["Flour", "Butter", "Egg", "Vegetable oil"],
      distinctive: ["Firm white cheese", "Coriander and garlic sauce"],
      note: "Usually traced to one family in the 1920s. The name is also what you would call someone from the town.",
      origin: { place: "Los Teques, Miranda", country: "Venezuela", iso: "862", lat: 10.3442, lng: -67.0433, radiusKm: 40 },
      disputed: "Others say it was first made in Caracas, or in the western state of Zulia.",
      story: "The usual account credits the Báez family of Los Teques, who were wrapping sticks of cheese in dough in the 1920s. People from the town are called tequeños, and so was the snack. It is now sold everywhere Venezuelans have settled. In 2023 the country declared it part of its cultural heritage.",
      recipe: {
        serves: "Makes about 20", time: "1 hr, plus chilling",
        ingredients: ["300 g plain flour", "½ tsp salt and 1 tbsp sugar", "50 g cold butter, diced", "1 egg", "80 ml cold water, roughly", "350 g firm white cheese (queso blanco or halloumi)", "Vegetable oil, for deep frying", "Sauce: a bunch of coriander, 1 garlic clove, 4 tbsp mayonnaise, 1 tbsp lime juice"],
        steps: [
          "Rub the butter into the flour, salt and sugar. Mix in the egg and enough water for a soft dough. Knead until smooth, wrap and rest for 30 minutes.",
          "Cut the cheese into 20 sticks about 7 cm long and pat dry. Roll the dough out 3 mm thick and cut into 2 cm wide strips.",
          "Wind a strip around each stick, overlapping as you go, and pinch the ends shut so no cheese shows. Chill for 30 minutes.",
          "Heat 6 cm of oil in a deep pan to 175°C. Fry a few at a time for 3 to 4 minutes, turning, until golden. Drain and cool for a few minutes, as the cheese is very hot. Blend the sauce and serve alongside."
        ]
      },
      image: { url: W + "c/c1/Teque%C3%B1os_Venezolanos.jpg/960px-Teque%C3%B1os_Venezolanos.jpg", author: "Rodolfo pimentel", license: "CC BY-SA 4.0", page: C + "Teque%C3%B1os_Venezolanos.jpg" }
    },
    {
      id: "kapsalon",
      name: "Kapsalon",
      nameHint: "Kapsalon",
      course: "Takeaway · Layered and grilled",
      blurb: "A foil tray of chips buried under grilled meat and melted cheese, then topped with cold salad, garlic sauce and chilli.",
      region: "Western Europe",
      continent: "Europe",
      common: ["Potatoes", "Cheese", "Lettuce", "Tomato", "Cucumber"],
      distinctive: ["Shawarma meat", "Garlic sauce", "Sambal"],
      note: "The name means “hairdressing salon”. That is where the man who first ordered it, in 2003, went to work every day.",
      origin: { place: "Delfshaven, Rotterdam", country: "Netherlands", iso: "528", lat: 51.91, lng: 4.443, radiusKm: 40 },
      disputed: null,
      story: "Nataniël Gomes, a hairdresser born in Cape Verde, was a regular at El Aviva, a shawarma shop near his salon in Delfshaven, Rotterdam. In 2003 he asked for all his favourite things in one tray. The shop called it “the kapsalon” after his business, and other customers began ordering it. When Gomes died in 2023, hundreds came to say goodbye.",
      recipe: {
        serves: "Serves 2", time: "45 min",
        ingredients: ["500 g frozen or home-made chips", "300 g boneless chicken thighs, thinly sliced", "1 tbsp shawarma spice mix", "1 tbsp oil", "150 g Gouda, sliced or grated", "¼ iceberg lettuce, shredded", "1 tomato and ¼ cucumber, diced", "4 tbsp mayonnaise, 2 tbsp yoghurt and 1 crushed garlic clove", "Sambal or chilli sauce"],
        steps: [
          "Cook the chips in a hot oven or fryer until crisp. Stir the mayonnaise, yoghurt and garlic together.",
          "Toss the chicken with the spice mix and fry in the oil over a high heat for 8 to 10 minutes, until browned and cooked through.",
          "Spread the chips in an ovenproof dish or foil tray, add the chicken and cover with the cheese. Grill for 2 to 3 minutes, until it melts.",
          "Pile the cold salad on top, then the garlic sauce and as much sambal as you like. Eat at once, while the bottom is hot and the top is cold."
        ]
      },
      image: { url: W + "5/58/Kapsalon_dutch_meal.jpg/960px-Kapsalon_dutch_meal.jpg", author: "Amin", license: "CC BY-SA 4.0", page: C + "Kapsalon_dutch_meal.jpg" }
    },
    {
      id: "nanaimo-bar",
      name: "Nanaimo bar",
      nameHint: "_______ bar",
      course: "Dessert · No-bake, chilled",
      blurb: "Three neat layers in one small square: dark coconut crumb, thick yellow custard cream and a snap of chocolate.",
      region: "North America",
      continent: "North America",
      common: ["Butter", "Sugar", "Egg", "Cocoa", "Dark chocolate"],
      distinctive: ["Coconut", "Custard powder", "Biscuit crumbs", "Walnuts"],
      note: "Home cooks swapped the recipe in community cookbooks under several names. The one that stuck was in print by 1953.",
      origin: { place: "Nanaimo, British Columbia", country: "Canada", iso: "124", lat: 49.1659, lng: -123.9401, radiusKm: 40 },
      disputed: "Very similar unbaked squares were printed elsewhere in the country under other names, such as London Fog Bar.",
      story: "Three nearly identical recipes appeared in 1952 in a cookbook by the women's auxiliary of Nanaimo's hospital. A year later the same square was in print as the Nanaimo bar. Nobody knows who made it first, and similar squares were going round Canada. In 1986 the city held a contest to choose the best version, and still shares the winner.",
      recipe: {
        serves: "Makes 16", time: "40 min, plus chilling",
        ingredients: ["Base: 115 g butter, 50 g sugar, 30 g cocoa, 1 egg", "200 g digestive biscuits, crushed", "75 g desiccated coconut", "60 g walnuts, finely chopped", "Middle: 115 g soft butter, 2 tbsp custard powder, 3 tbsp cream, 240 g icing sugar", "Top: 120 g dark chocolate, 30 g butter"],
        steps: [
          "Melt the base butter with the sugar and cocoa in a bowl over simmering water. Whisk in the egg and stir for 2 to 3 minutes, until hot and thickened (71°C). Take off the heat.",
          "Mix in the biscuits, coconut and nuts. Press firmly into a lined 20 cm square tin and chill.",
          "Beat the middle ingredients until pale and fluffy, spread over the base and chill for 30 minutes.",
          "Melt the chocolate with the butter, let it cool slightly and spread over the top. Chill until just set, then cut into squares with a warm knife."
        ]
      },
      image: { url: W + "9/9d/Nanaimo_bar.JPG/960px-Nanaimo_bar.JPG", author: "Stephanie Spencer", license: "CC BY-SA 3.0", page: C + "Nanaimo_bar.JPG" }
    },
    {
      id: "la-paz-batchoy",
      name: "Batchoy",
      nameHint: "Batchoy",
      course: "Soup · Noodles in broth",
      blurb: "Round egg noodles in a deep, savoury broth with sliced pork and liver, buried under crushed crackling and spring onion.",
      region: "Southeast Asia",
      continent: "Asia",
      common: ["Egg noodles", "Pork", "Garlic", "Spring onion", "Egg"],
      distinctive: ["Pork liver", "Shrimp paste", "Pork crackling", "Bone marrow"],
      note: "Born at a stall in a public market before the Second World War. The son of one claimed inventor says the name began as a joke.",
      origin: { place: "La Paz, Iloilo City", country: "Philippines", iso: "608", lat: 10.73, lng: 122.55, radiusKm: 40 },
      disputed: "At least three stalls in the same market district claim to be the first, with dates from 1922 to 1945.",
      story: "The best-known claim is that of Federico “Deco” Guillergan, who opened a stall in the public market of La Paz, a district of Iloilo City, in 1938. He sold bowls of broth and meat, then added noodles when customers asked. Inggo's says it was there in 1922. Ted's opened in 1945, its founder having learned from a Chinese merchant.",
      recipe: {
        serves: "Serves 4", time: "2 hr",
        ingredients: ["1 kg pork bones, with some marrow bones", "400 g pork shoulder", "150 g pork liver, thinly sliced", "1 tbsp shrimp paste (bagoong or guinamos)", "1 onion, halved, and a thumb of ginger", "1 tbsp soy sauce", "400 g fresh round egg noodles (miki)", "8 garlic cloves, sliced and fried until golden", "4 spring onions, sliced", "A big handful of pork crackling, crushed", "4 eggs (optional)"],
        steps: [
          "Cover the bones, shoulder, onion and ginger with 2.5 litres of water. Bring to the boil, skim, then simmer for 1½ hours. Lift out the shoulder when tender and slice it thinly.",
          "Strain the broth, scoop any marrow back in and season with the shrimp paste and soy sauce. Keep it at a gentle boil.",
          "Simmer the liver in the broth for 3 to 4 minutes, until no pink is left. Soft-boil the eggs, if using, and peel them.",
          "Boil the noodles as the packet says and divide between bowls. Add the pork, liver, broth and egg and finish with fried garlic, spring onions and plenty of crackling."
        ]
      },
      image: { url: W + "5/5e/Batchoy_of_Iloilo.jpg/960px-Batchoy_of_Iloilo.jpg", author: "Mhlayson", license: "CC BY-SA 4.0", page: C + "Batchoy_of_Iloilo.jpg" }
    },
    {
      id: "conti-roll",
      name: "Continental roll",
      nameHint: "Continental roll",
      course: "Sandwich · Filled roll",
      blurb: "A very crusty roll packed with several kinds of cured meat, cheese and pickled vegetables glistening with oil.",
      region: "Oceania",
      continent: "Oceania",
      common: ["Crusty bread roll", "Cheese", "Olives", "Olive oil"],
      distinctive: ["Mortadella", "Salami", "Coppa", "Pickled aubergine"],
      note: "Migrant shopkeepers first made it for fellow migrants to take to work, partly to use up the ends of the sausages. Locals gave it the plain English name.",
      origin: { place: "Northbridge, Perth", country: "Australia", iso: "036", lat: -31.947, lng: 115.858, radiusKm: 40 },
      disputed: "Two delis in the same city, The Re Store and Di Chiera Brothers, each have their own story of how it began.",
      story: "Perth's Italian delis seem to have begun selling these filled rolls in the 1950s. The Di Chiera brothers from Naples opened their first shop in Northbridge in 1953, and the family says they were lunches for Italian labourers. The Re Store has traded there since 1936. Australian customers called them continental rolls, soon shortened to “conti”.",
      recipe: {
        serves: "Serves 2", time: "15 min",
        ingredients: ["2 long crusty rolls", "2 tbsp olive oil", "4 slices mortadella", "6 slices salami", "4 slices coppa or ham", "4 slices provolone or Swiss cheese", "4 tbsp pickled aubergine, drained", "4 tbsp marinated artichokes or roasted peppers, sliced", "8 green olives, pitted and sliced", "Pickled chillies, to taste"],
        steps: [
          "Split the rolls lengthways without cutting all the way through. Drizzle the insides with olive oil.",
          "Fold the meats loosely and layer them in with the cheese. At least three kinds of meat is the rule.",
          "Tuck in the aubergine, artichokes, olives and chillies.",
          "Press shut, wrap tightly in paper and leave for 10 minutes so the oil soaks into the crumb. Cut in half through the paper."
        ]
      },
      image: { url: W + "e/e1/Conti_Roll,_The_Re_Store,_Northbridge,_2025_(02).jpg/960px-Conti_Roll,_The_Re_Store,_Northbridge,_2025_(02).jpg", author: "Bahnfrend", license: "CC BY-SA 4.0", page: C + "Conti_Roll,_The_Re_Store,_Northbridge,_2025_(02).jpg" }
    },
    {
      id: "basque-cheesecake",
      name: "Basque cheesecake",
      nameHint: "______ cheesecake",
      course: "Dessert · Baked very hot",
      blurb: "A tall cheesecake with no crust, burnt almost black on top and barely set in the middle.",
      region: "Southern Europe",
      continent: "Europe",
      common: ["Cream cheese", "Sugar", "Eggs", "Double cream", "Flour"],
      distinctive: ["Scorched top", "Baking parchment, scrunched into the tin"],
      note: "Invented in the late 1980s by a man trying out ideas in his family's bar. Copies only spread round the world some thirty years later.",
      origin: { place: "San Sebastián", country: "Spain", iso: "724", lat: 43.324, lng: -1.985, radiusKm: 40 },
      disputed: null,
      story: "Santiago Rivera's family opened La Viña, a small bar in the old town of San Sebastián, in 1959. He joined them in 1987, taught himself from books and television, and dates the cheesecake to 1988. His father told him never to stop making it. He gives the recipe to anyone who asks, which helped it travel.",
      recipe: {
        serves: "Serves 12", time: "1 hr 15 min, plus cooling",
        ingredients: ["1 kg full-fat cream cheese, at room temperature", "400 g caster sugar", "7 eggs", "500 ml double cream", "30 g plain flour", "A pinch of salt"],
        steps: [
          "Heat the oven to 210°C. Scrunch up a big sheet of baking parchment, then press it into a deep 25 cm springform tin so it stands well above the rim.",
          "Beat the cheese and sugar until smooth. Beat in the eggs one at a time, then the cream.",
          "Sift in the flour and salt and mix until there are no lumps. Pour into the tin.",
          "Bake for 45 to 50 minutes, until very dark on top but still wobbly in the centre. Leave to cool completely in the tin, where it will sink and set. Keep leftovers in the fridge."
        ]
      },
      image: { url: W + "b/bd/San_Sebastian_Cheesecake.jpg/960px-San_Sebastian_Cheesecake.jpg", author: "Stolbovsky", license: "CC BY-SA 3.0", page: C + "San_Sebastian_Cheesecake.jpg" }
    },
    {
      id: "rocoto-relleno",
      name: "Rocoto relleno",
      nameHint: "Rocoto relleno",
      course: "Main · Stuffed and baked",
      blurb: "A round red pepper that looks sweet and isn't, filled with spiced meat, raisins and nuts under melted cheese.",
      region: "South America",
      continent: "South America",
      common: ["Minced beef", "Onion", "Cheese", "Potatoes", "Milk"],
      distinctive: ["Rocoto chillies", "Raisins", "Peanuts", "Black olives"],
      note: "The cook's skill lies in taming a fiery chilli by boiling it more than once. In legend, a chef served it to the devil to win back his daughter's soul.",
      origin: { place: "Arequipa", country: "Peru", iso: "604", lat: -16.3988, lng: -71.5369, radiusKm: 40 },
      disputed: null,
      story: "Nobody recorded who made it first, but the dish belongs to Arequipa and its picanterías, the old taverns that still serve it. The chilli is native to the Andes, while the beef, cheese and raisins came with the Spanish. The tale of Manuel Masías and the devil was written by Carlos Herrera. The dish has its own day each October.",
      recipe: {
        serves: "Serves 6", time: "1 hr 30 min",
        ingredients: ["6 rocoto chillies, or red peppers for a mild version", "3 tbsp vinegar and 1 tbsp sugar", "500 g minced beef", "1 onion, finely chopped, and 2 garlic cloves", "1 tbsp chilli paste and 1 tsp ground cumin", "40 g raisins", "40 g roasted peanuts, chopped", "8 black olives, chopped", "2 eggs, beaten with 200 ml evaporated milk", "200 g melting cheese, sliced"],
        steps: [
          "Wear gloves for this. Slice the tops off the rocotos and scrape out every seed and vein. Cover with cold water, add 1 tbsp of the vinegar and a third of the sugar, bring to the boil and drain. Do this three times.",
          "Fry the onion and garlic until soft. Add the chilli paste, cumin and beef and cook until browned through. Stir in the raisins, peanuts and olives and season.",
          "Stand the rocotos in a baking dish and fill with the meat. Spoon the egg and milk over and around them, then top with the cheese.",
          "Bake at 180°C for 25 to 30 minutes, until the custard is set and the cheese is golden. Serve with a potato gratin."
        ]
      },
      image: { url: "https://upload.wikimedia.org/wikipedia/commons/a/ac/Rocoto_relleno._Sol_de_mayo,_Arequipa.jpg", author: "HugoMon", license: "CC BY-SA 3.0", page: C + "Rocoto_relleno._Sol_de_mayo,_Arequipa.jpg" }
    },
    {
      id: "makroudh",
      name: "Makroudh",
      nameHint: "Makroudh",
      course: "Sweet · Fried and soaked in syrup",
      blurb: "Small diamonds of semolina dough with a dark stripe of dates down the middle, fried and dripping with honey.",
      region: "North Africa",
      continent: "Africa",
      common: ["Semolina", "Olive oil", "Honey", "Sugar"],
      distinctive: ["Date paste", "Orange blossom water", "Cinnamon"],
      note: "The name refers to its cut shape. Local lore says the women of the town copied the diamonds from the carvings in their great mosque.",
      origin: { place: "Kairouan", country: "Tunisia", iso: "788", lat: 35.6781, lng: 10.0963, radiusKm: 40 },
      disputed: "One account says it came up from the country's south and was only refined here. Algeria has its own long tradition.",
      story: "Several Tunisian writers call Kairouan its birthplace and link it to the ninth century, when the Aghlabids ruled from there. That can't be proved, but the city's claim to be its home is strong: whole shops in the old medina sell little else. Kairouan held the first national makroudh festival in 2008.",
      recipe: {
        serves: "Makes about 40", time: "1 hr 30 min",
        ingredients: ["500 g medium semolina", "½ tsp salt and a pinch of bicarbonate of soda", "120 ml olive oil, warmed", "200 ml warm water, roughly", "300 g soft pitted dates", "1 tsp ground cinnamon", "2 tbsp orange blossom water", "Vegetable oil, for frying", "300 g honey, warmed with 100 ml water"],
        steps: [
          "Rub the warm olive oil into the semolina, salt and bicarbonate. Add water a little at a time until it just holds together. Cover and rest for 30 minutes.",
          "Blend the dates with the cinnamon and half the orange blossom water, then roll into long ropes a finger thick.",
          "Shape the dough into logs. Press a groove down each, lay in a date rope and close the dough over it. Flatten slightly and cut into diamonds.",
          "Fry in 3 cm of oil at 170°C for 4 to 5 minutes, turning, until deep golden. Stir the rest of the orange blossom water into the honey syrup, soak the hot pastries for a minute and drain."
        ]
      },
      image: { url: W + "7/7f/Makrouds.JPG/960px-Makrouds.JPG", author: "Mourad Ben Abdallah", license: "Public domain", page: C + "Makrouds.JPG" }
    },
    {
      id: "chicken-65",
      name: "Chicken 65",
      nameHint: "Chicken 65",
      course: "Bar snack · Deep-fried",
      blurb: "Bite-sized pieces of fiery red chicken, fried crisp and tossed with curry leaves and split green chillies.",
      region: "South Asia",
      continent: "Asia",
      common: ["Chicken", "Yoghurt", "Garlic", "Ginger", "Rice flour"],
      distinctive: ["Curry leaves", "Red chilli powder", "Green chillies"],
      note: "The number has inspired wild theories, from 65 chillies to 65-day-old birds. The restaurant says it is just the year it went on the menu.",
      origin: { place: "Chennai", country: "India", iso: "356", lat: 13.0827, lng: 80.2707, radiusKm: 40 },
      disputed: null,
      story: "A. M. Buhari liked to add new dishes to the menu of his Buhari Hotel in Chennai every year. This one arrived in 1965. His grandson says he simply wanted a name as crisp as the chicken. Chicken 78, 82 and 90 followed later, but only the first became famous all over India.",
      recipe: {
        serves: "Serves 4", time: "40 min, plus marinating",
        ingredients: ["500 g boneless chicken thighs, in 3 cm pieces", "4 tbsp thick yoghurt", "1 tbsp ginger and garlic paste", "1½ tsp Kashmiri chilli powder, ½ tsp turmeric and ½ tsp black pepper", "1 tsp salt", "3 tbsp rice flour and 2 tbsp cornflour", "Oil, for deep frying", "20 curry leaves, patted dry", "4 green chillies, slit", "1 lemon, in wedges"],
        steps: [
          "Mix the chicken with the yoghurt, ginger and garlic paste, spices and salt. Chill for at least 1 hour, or up to 6.",
          "Stir in the rice flour and cornflour until every piece is coated in a thick, sticky batter.",
          "Heat the oil to 175°C. Fry the chicken in batches for 5 to 6 minutes, until deep red, crisp and cooked through. Drain on a rack.",
          "Turn off the heat. Carefully drop the curry leaves and chillies into the hot oil for a few seconds, standing back as they spit. Scoop out, toss with the chicken and serve with lemon."
        ]
      },
      image: { url: W + "d/d7/Chicken_65.jpg/960px-Chicken_65.jpg", author: "Charles Haynes", license: "CC BY-SA 2.0", page: C + "Chicken_65.jpg" }
    },
    {
      id: "baleada",
      name: "Baleada",
      nameHint: "Baleada",
      course: "Street food · Griddled and folded",
      blurb: "A thick, soft wheat tortilla folded over mashed beans, thin cream and crumbled salty cheese.",
      region: "Central America",
      continent: "North America",
      common: ["Flour", "Milk", "Vegetable oil", "Eggs"],
      distinctive: ["Refried red beans", "Salty hard cheese", "Thin soured cream"],
      note: "The name sounds like the word for being shot. One story says the beans are the bullets, the cheese the gunpowder and the tortilla the gun.",
      origin: { place: "La Ceiba", country: "Honduras", iso: "340", lat: 15.7597, lng: -86.7822, radiusKm: 40 },
      disputed: "Several towns on the north coast claim it. The strongest rival story comes from La Lima, near San Pedro Sula, in banana country.",
      alt: { place: "La Lima", country: "Honduras", iso: "340", lat: 15.4333, lng: -87.9167, radiusKm: 40 },
      story: "People in La Ceiba say a young woman called Teresa began selling flour tortillas with beans and grated cheese there in 1964. Other accounts put it in the 1950s, and La Lima has its own story of a seller by the banana fields. The north coast is agreed on, the exact stall is not. It is now eaten all over Honduras.",
      recipe: {
        serves: "Makes 8", time: "1 hr",
        ingredients: ["400 g plain flour", "1 tsp baking powder and 1 tsp salt", "4 tbsp vegetable oil", "240 ml warm milk or water, roughly", "1 tin (400 g) red kidney beans, drained, liquid saved", "½ onion, chopped, and 1 garlic clove", "150 ml soured cream, thinned with a little milk", "120 g feta or other salty cheese, crumbled", "Scrambled egg and avocado (optional)"],
        steps: [
          "Mix the flour, baking powder, salt and half the oil. Add enough warm milk for a soft dough and knead for 5 minutes. Divide into 8 balls, coat with a little oil and rest for 30 minutes.",
          "Fry the onion and garlic in the rest of the oil. Add the beans with a splash of their liquid and mash and cook to a thick paste.",
          "Stretch or roll each ball into a 20 cm round. Cook in a hot dry pan for about a minute a side, until puffed and browned in spots. Keep warm in a cloth.",
          "Spread with hot beans, drizzle with cream, scatter with cheese, add any extras and fold in half."
        ]
      },
      image: { url: W + "1/17/Cross-section_of_baleada_with_beef,_beans,_queso,_and_crema.jpg/960px-Cross-section_of_baleada_with_beef,_beans,_queso,_and_crema.jpg", author: "Ser Amantio di Nicolao", license: "CC BY-SA 3.0", page: C + "Cross-section_of_baleada_with_beef,_beans,_queso,_and_crema.jpg" }
    },
    {
      id: "runeberg-torte",
      name: "Runeberg torte",
      nameHint: "Runeberg torte",
      course: "Pastry · Baked in cylinders",
      blurb: "A small upright cake, damp with rum and scented with almond, with a dot of raspberry jam inside a white sugar ring.",
      region: "Northern Europe",
      continent: "Europe",
      common: ["Flour", "Butter", "Eggs", "Sugar", "Breadcrumbs"],
      distinctive: ["Ground almonds", "Rum or arrack", "Raspberry jam"],
      note: "Named after a poet who liked one for breakfast. Most shops sell it only from New Year until his birthday on 5 February.",
      origin: { place: "Porvoo", country: "Finland", iso: "246", lat: 60.3932, lng: 25.6653, radiusKm: 40 },
      disputed: "Legend credits the poet's wife, Fredrika. A confectioner in the same town, Lars Astenius, was probably selling the cake before her.",
      story: "The poet Johan Ludvig Runeberg lived in Porvoo. Lars Henrik Astenius, an innkeeper and confectioner, brought in this kind of cake there in the late 1840s, and it came to be called after its famous fan. Fredrika Runeberg wrote a version in her recipe book. A baker raised in Porvoo, Fredrik Ekberg, put it on sale in Helsinki in 1865.",
      recipe: {
        serves: "Makes 8", time: "1 hr, plus soaking",
        ingredients: ["100 g soft butter", "100 g soft brown sugar", "1 egg", "100 g plain flour and 1 tsp baking powder", "50 g ground almonds", "50 g dry breadcrumbs or crushed ginger biscuits", "½ tsp ground cardamom", "75 ml single cream", "Syrup: 75 ml water, 50 g sugar, 2 tbsp rum", "Raspberry jam", "100 g icing sugar, mixed with 1 tbsp lemon juice"],
        steps: [
          "Heat the oven to 190°C and grease 8 tall ring moulds or muffin tins.",
          "Cream the butter and sugar, then beat in the egg. Mix the flour, baking powder, almonds, crumbs and cardamom and fold in, taking turns with the cream.",
          "Fill the moulds three-quarters full and bake for 15 to 18 minutes, until a skewer comes out clean. Cool and turn out upside down, trimming the bases flat.",
          "Boil the water and sugar for a minute, take off the heat and add the rum. Spoon over the cakes and leave for an hour. Put a dot of jam on each and pipe a ring of thick lemon icing around it."
        ]
      },
      image: { url: W + "6/6b/Runebergintorttu.jpg/960px-Runebergintorttu.jpg", author: "Ville Koistinen", license: "CC BY-SA 3.0", page: C + "Runebergintorttu.jpg" }
    },
    {
      id: "cholado",
      name: "Cholado",
      nameHint: "Cholado",
      course: "Dessert · Shaved ice",
      blurb: "A tall cup of crushed ice layered with chopped tropical fruit, bright fruit syrup and a flood of condensed milk.",
      region: "South America",
      continent: "South America",
      common: ["Crushed ice", "Banana", "Strawberries", "Pineapple"],
      distinctive: ["Passion fruit", "Blackberry syrup", "Condensed milk", "Wafer"],
      note: "The trade runs in families, with stalls handed down for generations. The town is proud enough of it to hold a festival in its honour.",
      origin: { place: "Jamundí, Valle del Cauca", country: "Colombia", iso: "170", lat: 3.2607, lng: -76.5394, radiusKm: 40 },
      disputed: null,
      story: "The regional press calls Jamundí the place where the cholado was invented, though no first cup was ever recorded. Sellers have been handing the trade down there for generations, and some took it to nearby Cali, where stalls line up by the sports grounds. In 2024 Jamundí held its first cholado festival, with 40 stalls taking part.",
      recipe: {
        serves: "Serves 4", time: "25 min",
        ingredients: ["200 g blackberries, 60 g sugar and 3 tbsp water", "800 g ice", "1 banana, sliced", "200 g pineapple, diced", "1 green apple, diced", "200 g strawberries, quartered", "4 passion fruit", "150 ml condensed milk", "4 wafers, to serve"],
        steps: [
          "Simmer the blackberries, sugar and water for 8 minutes, press through a sieve and leave to cool. This is the syrup.",
          "Crush the ice in a strong blender, a little at a time, or wrap it in a cloth and bash it with a rolling pin until fine.",
          "Layer ice, mixed fruit and syrup in four tall glasses, and repeat to the top.",
          "Finish with the passion fruit pulp, strawberries and plenty of condensed milk. Add a wafer and serve at once with a spoon and a straw."
        ]
      },
      image: { url: W + "7/7e/Cholado_jamundi.jpg/960px-Cholado_jamundi.jpg", author: "C arango", license: "Public domain", page: C + "Cholado_jamundi.jpg" }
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
    },
    "mapo-tofu": {
      eaten: "Spooned over plain steamed rice at home and in canteens. The sauce should leave your lips tingling.",
      note: "Named after the woman who first served it in the 1860s or 70s: the pockmarked wife of an eatery owner near a busy bridge.",
      cityHint: "A provincial capital in a fertile basin, famous for its giant panda breeding centre, its teahouses and a fondness for numbing, mouth-tingling spice."
    },
    "nachos": {
      eaten: "Passed round the table as a bar snack, picked up one crisp wedge at a time.",
      note: "Improvised in 1943 by a maître d' who could not find the cook when a party of American officers' wives turned up hungry. It carries his nickname.",
      cityHint: "A coal-mining border city on a great river, linked by bridge to a small Texas town that grew up around a 19th-century US Army fort."
    },
    "sachertorte": {
      eaten: "A slice with a cloud of unsweetened whipped cream, eaten slowly at a marble table in a grand café, with a coffee.",
      note: "The story goes that a 16-year-old kitchen apprentice created it in 1832, when a powerful prince demanded a new dessert for his guests.",
      cityHint: "A former imperial capital on the Danube, famous for its coffee houses, waltzes, opera and a giant old Ferris wheel."
    },
    "thieboudienne": {
      eaten: "Served at lunch on one large platter that everyone shares, each person eating from the section in front of them, often by hand.",
      note: "Oral tradition credits a cook from a fishing quarter, whose rice and fish is said to have caught a colonial governor's attention.",
      cityHint: "An old colonial capital on a narrow island at the mouth of a river near the desert border, joined to the mainland by a long iron bridge."
    },
    "reina-pepiada": {
      eaten: "Held in a paper napkin and eaten by hand, for breakfast, lunch or a late-night snack at an all-night café.",
      note: "Created in 1955 by a family-run café to honour a local woman who had just been crowned the most beautiful in the world.",
      cityHint: "A capital in a long mountain valley just inland from the Caribbean, walled off from the sea by a green peak you can ride up by cable car."
    },
    "lamington": {
      eaten: "Bought by the trayful at school fetes and charity bake sales, often split and filled with jam and cream, with a cup of tea.",
      note: "Said to have been thrown together by a governor's French chef who had to feed unexpected guests with day-old sponge cake. It is named after his employer.",
      cityHint: "A subtropical state capital on a winding river, or a garden city on the range 125 km inland, where the governor went to escape the summer heat."
    },
    "vada-pav": {
      eaten: "Bought from a street cart and eaten standing up, with a fried green chilli and a sprinkle of fiery dry chutney.",
      note: "First sold outside a railway station in 1966, as cheap fuel for workers from the city's cotton mills.",
      cityHint: "The country's financial capital, built on islands joined together, home to the world's busiest film industry and a packed suburban railway."
    },
    "currywurst": {
      eaten: "Eaten standing at a street kiosk with a tiny wooden or plastic fork, often late at night, with chips and mayonnaise.",
      note: "Created in 1949 by a snack-stand owner, using ingredients she got from British soldiers in a city still in ruins.",
      cityHint: "A capital once split in two by a wall, whose most famous gate stands at the end of a grand tree-lined boulevard."
    },
    "hawaiian-pizza": {
      eaten: "Ordered by the slice or the box from a takeaway, usually followed by an argument about whether fruit belongs on it.",
      note: "Created in 1962 by a Greek immigrant restaurateur, inspired by the sweet-and-sour dishes his diner also served. The name comes from a brand of tinned fruit.",
      cityHint: "A small city in flat farm country near the shore of a Great Lake, about 80 km east of Detroit across the border."
    },
    "hawawshi": {
      eaten: "Bought hot from street stalls and bakeries, cut into wedges and eaten with pickles and tahini.",
      note: "Named after a butcher who began selling it from his shop in 1971.",
      cityHint: "The largest city in Africa, on a great river, a short drive from the pyramids."
    },
    "chorrillana": {
      eaten: "Shared from one huge platter with beer or wine, late into the night, everyone picking with forks.",
      note: "Popular belief says it was first served around 1970 at a bohemian bar at the end of an alley, as a cheap plate young customers could share.",
      cityHint: "A port city of brightly painted houses climbing steep hills, linked by old funicular lifts. Its historic quarter is a World Heritage site."
    },
    "xiaolongbao": {
      eaten: "Lifted gently onto a spoon, nibbled open to sip the broth, then dipped in vinegar with shreds of ginger.",
      note: "Born in a market town on the edge of a great port city in the 19th century. The soup inside starts out as a cold jelly.",
      cityHint: "An old market town with a classical garden, now swallowed by the suburbs of the country's biggest city."
    },
    "tiramisu": {
      eaten: "Scooped from a dish at the end of Sunday lunch, cold from the fridge, with an espresso.",
      note: "Made famous by a restaurant whose owner's wife and pastry chef created it on Christmas Eve 1969. Its name is a cheerful command.",
      cityHint: "A small walled city of canals and frescoed houses about 30 km north of a famous lagoon city, in sparkling-wine country."
    },
    "cheesesteak": {
      eaten: "Ordered at a street-side window in as few words as possible, then eaten leaning forward over the pavement.",
      note: "Two brothers who ran a hot-dog stand tried a chopped-beef sandwich in the early 1930s. A passing taxi driver told them to sell that instead.",
      cityHint: "The city where the Declaration of Independence was signed, home of a cracked bell and a set of museum steps made famous by a boxing film."
    },
    "dim-sim": {
      eaten: "Bought a few at a time in a paper bag from fish-and-chip shops and football grounds, splashed with soy sauce.",
      note: "Credited to a Chinese-Australian restaurateur who in the 1940s made a dumpling bigger and sturdier, then sold it by the thousand to fish-and-chip shops.",
      cityHint: "The country's second-largest city, known for laneway coffee bars, a huge tram network and four seasons in one day."
    },
    "sisig": {
      eaten: "Brought sizzling to the table as a drinking snack with cold beer, or with rice. Some stir in a raw egg; purists object.",
      note: "Reinvented in 1974 by a woman later crowned its “queen”, who served grilled pig's-head trimmings on hot iron plates near a former US air base.",
      cityHint: "A city that grew up beside a large former US air base, in a province proud to call itself the country's culinary capital."
    },
    "tangia": {
      eaten: "Tipped out of its jar onto a plate and eaten with bread, often as a long lunch among friends.",
      note: "Cooked not in a kitchen but in the ashes of a neighbourhood bathhouse furnace, overnight. It is named after its pot.",
      cityHint: "A red-walled city at the foot of snowy mountains, whose great square fills every evening with food stalls, storytellers and snake charmers."
    },
    "bauru": {
      eaten: "Eaten hot at the counter of an old student café, the cheese still stretching from the bread.",
      note: "Ordered to his own specifications in 1934 by a law student. It is named after his nickname, which came from his hometown.",
      cityHint: "The continent's largest city, a business capital of skyscrapers and traffic jams, home to the largest Japanese community outside Japan."
    },
    "cassoulet": {
      eaten: "A winter meal, served bubbling in its clay dish. The crust is broken and stirred back in several times as it bakes.",
      note: "Tradition says it was first cooked in 1355 by townspeople under siege, who pooled their last provisions to feed the defenders.",
      cityHint: "A small canal town on the road between a great pink-brick city and a walled medieval citadel. It calls itself the world capital of this dish."
    },
    "doubles": {
      eaten: "Bought from a roadside vendor at breakfast, wrapped in paper and eaten standing, with “slight” or “plenty” pepper.",
      note: "First sold in 1936 by a husband and wife. The name came from what their customers kept asking for.",
      cityHint: "A small market town in the south of a twin-island nation famous for its carnival, steel pans and oil."
    },
    "budae-jjigae": {
      eaten: "Cooked at the table on a portable burner and shared from the pot, with more noodles added as it boils.",
      note: "Born in the hungry years after a war, using processed meat smuggled out of foreign military camps.",
      cityHint: "A city just north of the capital that grew up around foreign military camps. It now has a whole street of restaurants serving this dish."
    },
    "francesinha": {
      eaten: "A knife-and-fork meal served in its pool of sauce, with chips and a cold beer. Not for a light lunch.",
      note: "Created in 1953 by a returning emigrant who wanted to adapt a toasted ham-and-cheese sandwich he had eaten abroad.",
      cityHint: "A hilly riverside city that gave its name to a fortified wine, aged in cellars on the opposite bank beneath a double-decker iron bridge."
    },
    "pollo-a-la-brasa": {
      eaten: "A family Sunday dinner, ordered by the quarter, half or whole bird, with chips, salad and a rainbow of chilli sauces.",
      note: "Developed in 1950 by a Swiss immigrant who had stayed on after the Second World War. At first customers ate it with their hands.",
      cityHint: "A desert-coast capital founded by Spanish conquistadors, where it almost never rains. It bills itself as the gastronomic capital of the Americas."
    },
    "gatsby": {
      eaten: "Cut into four or more pieces and shared among friends, often as a hangover cure.",
      note: "Improvised in 1976 to feed workers renovating a takeaway shop. One of them named it after a film showing at a nearby cinema.",
      cityHint: "A port city beneath a flat-topped mountain near the tip of a continent. This comes from a working-class suburb on its sandy flats."
    },
    "chilli-crab": {
      eaten: "Shared at a seafood restaurant, cracked open with your hands, with a bib, plenty of napkins and buns to wipe the plate clean.",
      note: "First sold from a pushcart beside a river in 1956 by a woman whose husband caught the crabs.",
      cityHint: "A tiny island city-state at the tip of a peninsula, famous for its hawker centres, a lion-headed fish statue and an airport with an indoor waterfall."
    },
    "chiles-en-nogada": {
      eaten: "A seasonal dish for August and September, around Independence Day, when pomegranates and fresh walnuts are ready. Served at room temperature.",
      note: "Said to have been first made by convent nuns in 1821 for a general celebrating independence. Its colours match the new flag.",
      cityHint: "A colonial city ringed by volcanoes, famous for its hand-painted tiles and the many church domes of its historic centre."
    },
    "chicken-tikka-masala": {
      eaten: "Ordered at a high-street curry house with pilau rice and naan, often on a Friday night or after the pub.",
      note: "Said to have been improvised for a customer who complained that his grilled chicken was too dry and asked for some gravy.",
      cityHint: "The largest city in its nation, a former shipbuilding powerhouse on a river once lined with yards, known for Victorian architecture and a fierce football rivalry."
    },
    "pie-floater": {
      eaten: "Eaten with a spoon at a pie cart after midnight, standing at the counter.",
      note: "Sold late at night from horse-drawn pie carts on the city's streets from the late 19th century.",
      cityHint: "A planned state capital laid out in a grid and ringed by parkland, nicknamed the “City of Churches”."
    },
    "cao-lau": {
      eaten: "A lunchtime bowl with only a little gravy. Everything is tossed together with chilli and fresh herbs before eating.",
      note: "Local legend says the noodles must be made with water from one ancient well and ash from trees on islands just offshore.",
      cityHint: "A riverside trading port of yellow merchant houses and silk lanterns, with a covered bridge built by Japanese merchants. Its old town is a World Heritage site."
    },
    "ajiaco": {
      eaten: "A Sunday lunch, served in a clay bowl with cream, capers and avocado on the side, plus rice.",
      note: "A highland soup that calls for three kinds of potato. The smallest, yellowest one melts away to thicken the broth.",
      cityHint: "A capital on a high plateau 2,600 m up in the Andes, overlooked by a mountain-top church reached by cable car."
    },
    "bircher-muesli": {
      eaten: "Originally a small starter before meals; now breakfast, eaten cold from a glass or bowl, often with yoghurt.",
      note: "Devised around 1900 by a doctor for patients at his clinic, after he and his wife were served something similar on a mountain hike.",
      cityHint: "The country's largest city, a banking centre at the end of a long lake, with a famous shopping street and views of the Alps."
    },
    "jerk-pork": {
      eaten: "Chopped with a cleaver, wrapped in paper and eaten at a roadside hut with hard-dough bread, roasted breadfruit or fried dumplings.",
      note: "A way of cooking kept alive by communities who escaped slavery to the mountains. It was first sold at roadside stands by a beach in the 1930s.",
      cityHint: "A small surfing cove on a lush, rainy north-east coast, near the banana port where early tourists arrived on fruit ships."
    },
    "iskender-kebap": {
      eaten: "Eaten at lunch with a glass of salty yoghurt drink. The waiter pours the hot butter over the plate as it reaches you.",
      note: "Named after the cook who created it in the late 19th century. His descendants still run the original restaurant and hold the trademark.",
      cityHint: "The first capital of the Ottoman Empire, at the foot of a snowy ski mountain, famous for silk, thermal baths and candied chestnuts."
    },
    "champon": {
      eaten: "A hearty, cheap lunch slurped from a deep bowl, with the milky broth drunk to the last drop.",
      note: "Created in 1899 by a Chinese restaurant as a cheap, filling meal for the hundreds of students then arriving from China.",
      cityHint: "A hilly harbour city that for two centuries was the country's only window on the West, through a tiny fan-shaped island trading post."
    },
    "po-boy": {
      eaten: "Ordered “dressed” at a corner shop and eaten with plenty of napkins, the crust shattering everywhere.",
      note: "Named in 1929 by two former streetcar conductors, who fed their striking ex-colleagues for free.",
      cityHint: "A river port near the mouth of the Mississippi, famous for jazz, Mardi Gras parades and wrought-iron balconies in its old French Quarter."
    },
    "dobos-torte": {
      eaten: "A slice with coffee at an ornate old café; the caramel top cracks under the fork.",
      note: "Created by a delicatessen owner who wanted a cake that would survive long journeys without a fridge. An emperor and empress were among the first to taste it.",
      cityHint: "A capital made from twin cities facing each other across the Danube, famous for thermal baths and a neo-Gothic parliament on the riverbank."
    },
    "karantika": {
      eaten: "Bought hot from a street cart and eaten in a baguette with harissa and cumin, or by the square.",
      note: "Said to date from the 16th or 17th century, when a besieged foreign garrison had little left to eat but chickpeas. Its name comes from their word for “hot”.",
      cityHint: "A Mediterranean port in the west of its country, overlooked by an old hilltop fortress, and the birthplace of raï music."
    },
    "saltena": {
      eaten: "A mid-morning snack, sold until about noon. You bite off a corner and sip the juice, trying not to spill a drop.",
      note: "Its name is the nickname of a woman exiled from across the border, who sold these to survive.",
      cityHint: "A colonial silver-mining city more than 4,000 m up, one of the highest cities in the world, beneath a red mountain once said to be made of silver."
    },
    "dak-galbi": {
      eaten: "Cooked on a hot plate set into the table and shared; when it's nearly gone, rice is fried in the leftover sauce.",
      note: "Created in the 1960s by a pub owner who ran out of pork and used chicken instead. Soldiers and students loved it because it was cheap.",
      cityHint: "A lakeside provincial city north-east of the capital, where a hugely popular 2002 TV romance was filmed."
    },
    "deep-dish-pizza": {
      eaten: "Lifted out in heavy wedges trailing strings of cheese, and eaten with a knife and fork. One or two slices is a meal.",
      note: "It bakes for so long that the cheese would burn on top, so it goes in first and the tomatoes go over it.",
      cityHint: "The Windy City, on the shore of Lake Michigan, where the first skyscraper was built."
    },
    "bossche-bol": {
      eaten: "Eaten from a small paper case with your hands, leaning over the plate, at a bakery café or as a treat on a shopping trip.",
      note: "Created in 1920 by a baker from another city who opened a shop in the same street as a rival selling a custard-filled version.",
      cityHint: "A medieval provincial capital ringed by canals and old walls, hometown of a 15th-century painter of fantastical hells and paradises."
    },
    "torta-ahogada": {
      eaten: "Ordered “half-drowned” or “fully drowned”, and eaten with the hands from a deep plate, sauce running down to the elbows. A favourite at football matches.",
      note: "Local lore says it began when a street vendor dropped a sandwich into a pot of sauce. Its tough-crusted bread is said to descend from a French soldier's sourdough.",
      cityHint: "The country's second-largest city, birthplace of mariachi music and capital of the state where tequila is made."
    },
    "mysore-pak": {
      eaten: "A festival and wedding sweet, handed round in boxes of squares and eaten with the fingers.",
      note: "Invented in a palace kitchen in the early 20th century, by a cook who named it after his city when the king asked what it was called.",
      cityHint: "A former royal capital in the south, whose palace is lit by nearly 100,000 bulbs on festival nights. Famous for silk and sandalwood."
    },
    "ofada-rice": {
      eaten: "Served on or wrapped in broad green leaves at parties, weddings and Sunday lunches, often with fried plantain.",
      note: "Named after the small farming town where this unpolished local rice was first grown.",
      cityHint: "A small farming town just off the busy expressway between the country's biggest city and the old university city of Ibadan."
    },
    "milanesa-napolitana": {
      eaten: "Served with chips or mash at a neighbourhood restaurant, usually big enough to hang over the edge of the plate.",
      note: "Popular belief says it was invented in the 1940s by a cook trying to hide a burnt cutlet.",
      cityHint: "A sprawling capital on a wide, muddy estuary, known for tango, steakhouses and one of the widest avenues in the world."
    },
    "obwarzanek": {
      eaten: "Bought from a blue street cart on the way to work or school, and eaten on the go for breakfast.",
      note: "Recorded in a queen's household accounts in 1394. For centuries only specially chosen bakers were allowed to make them, and only during Lent.",
      cityHint: "A former royal capital on the Vistula, with a vast medieval market square, a hilltop castle and a legend about a dragon."
    },
    "cobb-salad": {
      eaten: "Brought to the table in neat stripes, then tossed with the dressing so every forkful has a bit of everything.",
      note: "Legend says a restaurant owner threw it together near midnight from leftovers in his own kitchen.",
      cityHint: "The film capital of the world, a district of a huge Pacific coast city, under a famous white sign on the hills."
    },
    "adjarian-khachapuri": {
      eaten: "Brought bubbling to the table. You stir the yolk and butter into the hot cheese, then tear off the crust and dip it in.",
      note: "Its shape is said to represent a boat on the sea, with the yolk as the sun.",
      cityHint: "A subtropical Black Sea port near the Turkish border, known for its seaside boulevard and a moving steel statue of two lovers."
    },
    "pan-de-jamon": {
      eaten: "Sliced warm at Christmas dinner, on the same plate as a corn-dough parcel wrapped in leaves and a chicken and potato salad.",
      note: "First advertised by a bakery in December 1905. One account says it began as a way to use the last scraps of meat left on the bone.",
      cityHint: "A valley capital about 900 m above sea level, where the hero who freed half a continent from Spanish rule was born in 1783."
    },
    "hot-dry-noodles": {
      eaten: "Breakfast, bought from a street stall before work and eaten fast from a paper bowl, often while walking.",
      note: "Legend says a hawker in the 1930s spilled sesame oil over his unsold noodles, then boiled them up again the next morning and gave the result its name.",
      cityHint: "A huge river city in the centre of the country, where the Yangtze meets its longest tributary, the Han. Its summers are famously sweltering."
    },
    "luwombo": {
      eaten: "Each guest gets their own parcel, opened at the table, with steamed and mashed green bananas. A dish for weddings, Christmas and important visitors.",
      note: "Created in 1887 by the head cook to a king. For years it was served only to royalty and their guests.",
      cityHint: "A capital spread over many hills just north of Africa's largest lake. A royal palace still stands on one of them."
    },
    "banoffee-pie": {
      eaten: "A cold slice at the end of a pub lunch or a dinner party. Its inventors never managed to take it off their menu.",
      note: "Worked out in 1971 by a chef and a restaurant owner who tried apples and mandarins first. The owner made up the name.",
      cityHint: "A tiny village in a fold of rolling chalk hills, a few kilometres inland from a seaside resort and some very tall white cliffs."
    },
    "loco-moco": {
      eaten: "Breakfast, lunch or the meal after a surf, from a diner counter or a takeaway box. You break the yolk and let it run into the gravy.",
      note: "Put together in 1949 for hungry teenagers who wanted something cheap, filling and quicker than a sandwich. It took the nickname of one of them.",
      cityHint: "A rainy harbour town on the wet side of a large volcanic island, best known for a yearly hula festival."
    },
    "knafeh": {
      eaten: "Bought by weight from huge round trays and eaten standing up, sometimes tucked into bread for breakfast. Shared at weddings, on holidays and through Ramadan.",
      note: "Older versions were filled with nuts. This one depends on a firm, salty local cheese that is soaked until it turns mild.",
      cityHint: "An old trading city in a valley between two mountains, also known for its olive oil soap."
    },
    "pique-macho": {
      eaten: "One huge plate in the middle of the table, a fork each, and cold beer. Finishing one alone is a dare.",
      note: "Invented in the 1970s for a group of regulars, some of them airline pilots, who wanted one big dish to pick at together over drinks.",
      cityHint: "A city in a fertile valley about 2,500 m up in the Andes, nicknamed for its “eternal spring”. The giant Christ on its hill is taller than Rio's."
    },
    "frog-cake": {
      eaten: "From a paper case with a cup of tea, or as a birthday treat from the bakery. People argue about whether to start with the head.",
      note: "A bakery's tearoom treat from the 1920s, thought to be inspired by the iced petits fours the owner saw in Paris. The original came in just one colour.",
      cityHint: "A coastal state capital founded in 1836 by free settlers, not convicts, with famous wine valleys on its doorstep."
    },
    "vigoron": {
      eaten: "By hand, straight off the leaf, from a kiosk in the main square. No cutlery needed.",
      note: "Created around 1914 by a woman selling food at baseball games. She borrowed the name from a poster for a health tonic.",
      cityHint: "A brightly painted colonial city, founded in 1524, on the shore of Central America's largest lake. Hundreds of tiny islands lie just offshore."
    },
    "kouign-amann": {
      eaten: "Warmed in the oven and torn or cut into small wedges, for Sunday dessert or an afternoon snack with cider or coffee.",
      note: "Said to have been improvised around 1860 by a baker who had run out of cakes on a busy day. Its name simply means “butter cake”.",
      cityHint: "A fishing port on a wide Atlantic bay, once a capital of sardine canning. Legend says a drowned city lies beneath the water."
    },
    "kathi-roll": {
      eaten: "Standing at a street stall, often late in the evening, peeling the paper down as you go so nothing drips.",
      note: "The name means “stick”. It came decades after the dish, when the cooks swapped their heavy iron skewers for light bamboo ones.",
      cityHint: "A vast river port near a delta full of tigers. It was the capital of the British Raj until 1911, and a giant steel bridge spans its river."
    },
    "chifrijo": {
      eaten: "With a cold beer in a noisy bar while the football is on, sharing one bowl or guarding your own.",
      note: "A bar owner got bored of his usual supper and asked his cook for something different. The name joins the words for its pork and its beans.",
      cityHint: "A suburb on the north side of a highland capital, home to a football club that plays in purple."
    },
    "cullen-skink": {
      eaten: "In a deep bowl on a cold day with bread or oatcakes, or as the first course of a formal winter supper in honour of a poet.",
      note: "The second word once meant a broth made from shin of beef. When beef cost too much, families here used what the boats brought in.",
      cityHint: "A small fishing town on a firth known for its dolphins. The arches of an old railway viaduct cross right over it."
    },
    "garba": {
      eaten: "By hand, from one big shared plate, at a plain wooden stall with its own name. Students swear by it for price and for staying full.",
      note: "It began with cheap tuna that nobody else wanted, and it carries a man's name. People still argue over which man.",
      cityHint: "A city of towers and bridges wrapped round a lagoon. It lost the title of capital in 1983 but is still by far the country's biggest."
    },
    "helado-de-paila": {
      eaten: "In a cone or a glass, straight from the pan, while you watch the next flavour being spun. Sour tropical fruits are the classic choice.",
      note: "Family tradition says a teenage girl made the first one in the 1890s, because she had no present for a friend turning fifteen.",
      cityHint: "A whitewashed highland town known as the White City. The volcano that supplied the first ice stands over it, and the equator is close by."
    },
    "cha-ca": {
      eaten: "From a pan on a small burner in the middle of the table. You build each bowl yourself: noodles, herbs, hot fish, peanuts, sauce.",
      note: "A family cooked it for rebels who met in secret at their house, then opened a restaurant as a cover. The street was later renamed after the dish.",
      cityHint: "A thousand-year-old capital of lakes on the Red River. Streets in its old quarter are named after the goods once sold there."
    },
    "hot-brown": {
      eaten: "With a knife and fork, straight from the hot dish it was grilled in. Popular in the first week of May, when the whole city is at the races.",
      note: "Made in 1926 by a hotel chef for late-night guests who were tired of ham and eggs. It has the hotel's name.",
      cityHint: "A city on the Ohio River known for bourbon, baseball bats and a famous horse race."
    },
    "pastilla": {
      eaten: "An early course at weddings and grand dinners, set in the middle of the table and shared by hand while it is very hot.",
      note: "Traditionally filled with pigeon. Its name comes from Spanish, and the thirteenth-century cooks of Moorish Spain wrote down fillings very like it.",
      cityHint: "An old imperial city whose walled medina is a car-free maze of thousands of lanes, with leather tanneries at its heart."
    },
    "tequeno": {
      eaten: "Handed round on trays at weddings, birthdays and office parties. A party without them is said to be no party at all.",
      note: "Usually traced to one family in the 1920s. The name is also what you would call someone from the town.",
      cityHint: "A state capital in cool green hills, a short way south-west of the national capital and joined to it by metro."
    },
    "kapsalon": {
      eaten: "With a plastic fork, straight from the hot foil tray, usually well after midnight on the way home.",
      note: "The name means “hairdressing salon”. That is where the man who first ordered it, in 2003, went to work every day.",
      cityHint: "One of the world's great ports. Its centre was flattened in 1940, and it was rebuilt with bold modern towers and tilted yellow houses."
    },
    "nanaimo-bar": {
      eaten: "Cut small, because it is very rich. It turns up at bake sales, on Christmas trays and in coffee shops, including on the ferries home.",
      note: "Home cooks swapped the recipe in community cookbooks under several names. The one that stuck was in print by 1953.",
      cityHint: "A former coal town with a sheltered harbour, on a big forested island off the Pacific coast. It once raced bathtubs across the strait."
    },
    "la-paz-batchoy": {
      eaten: "At any hour, at a market counter. You drink the broth first and ask for a free top-up, with bread on the side for dipping.",
      note: "Born at a stall in a public market before the Second World War. The son of one claimed inventor says the name began as a joke.",
      cityHint: "A river port in the middle islands of an archipelago, known for old mansions and a drumming, body-painted festival every January."
    },
    "conti-roll": {
      eaten: "Wrapped in paper from a deli counter at lunchtime. The crust is meant to be hard work, and regulars complain if it isn't.",
      note: "Migrant shopkeepers first made it for fellow migrants to take to work, partly to use up the ends of the sausages. Locals gave it the plain English name.",
      cityHint: "A sunny west-coast capital on a wide river named after its black swans, a very long way from any other big city."
    },
    "basque-cheesecake": {
      eaten: "Two thin slices to a plate, at room temperature, after a crawl from bar to bar for small bites. A glass of sweet sherry goes well.",
      note: "Invented in the late 1980s by a man trying out ideas in his family's bar. Copies only spread round the world some thirty years later.",
      cityHint: "An elegant seaside city on a bay shaped like a shell, close to a border. It hosts a film festival every September."
    },
    "rocoto-relleno": {
      eaten: "For lunch in a lively traditional tavern, always next to a slab of layered potato and cheese that calms the heat.",
      note: "The cook's skill lies in taming a fiery chilli by boiling it more than once. In legend, a chef served it to the devil to win back his daughter's soul.",
      cityHint: "A city built of white volcanic stone, with a near-perfect cone of a volcano standing right behind it."
    },
    "makroudh": {
      eaten: "By the box, with mint tea or coffee. Bakers sell mountains of it all year, and even more in Ramadan and at Eid.",
      note: "The name refers to its cut shape. Local lore says the women of the town copied the diamonds from the carvings in their great mosque.",
      cityHint: "A holy city on a dry inland plain, founded in the seventh century. It is known for its Great Mosque and its carpets."
    },
    "chicken-65": {
      eaten: "As a starter or with drinks, picked up with fingers or a toothpick, with raw onion and a wedge of lemon.",
      note: "The number has inspired wild theories, from 65 chillies to 65-day-old birds. The restaurant says it is just the year it went on the menu.",
      cityHint: "A hot southern port with one of the world's longest city beaches and a huge film industry. It changed its name in 1996."
    },
    "baleada": {
      eaten: "Breakfast or a late snack, folded in half and eaten by hand from a street stall. Plain is a classic; egg and avocado are extra.",
      note: "The name sounds like the word for being shot. One story says the beans are the bullets, the cheese the gunpowder and the tortilla the gun.",
      cityHint: "A Caribbean port built on the banana trade, below a steep green mountain. It has a huge carnival in May and ferries to coral islands."
    },
    "runeberg-torte": {
      eaten: "With coffee, in the darkest weeks of winter. People argue over whether it should be dry or soaked in punch.",
      note: "Named after a poet who liked one for breakfast. Most shops sell it only from New Year until his birthday on 5 February.",
      cityHint: "A small riverside town with a hilltop cathedral and a row of old red wooden warehouses, about 50 km east of the capital."
    },
    "cholado": {
      eaten: "On a baking hot afternoon, with a long spoon and a straw, starting with the fruit and finishing with the melted pink milk.",
      note: "The trade runs in families, with stalls handed down for generations. The town is proud enough of it to hold a festival in its honour.",
      cityHint: "A town on a hot, flat valley floor of sugar cane, about 20 km south of the country's salsa capital."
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
    "rendang": { name: "Rendang", local: "Randang" },
    "mapo-tofu": { name: "Mapo tofu", local: "麻婆豆腐" },
    "nachos": { name: "Nachos" },
    "sachertorte": { name: "Sachertorte", local: "Original Sacher-Torte" },
    "thieboudienne": { name: "Thieboudienne", local: "Ceebu jën" },
    "reina-pepiada": { name: "Reina pepiada", local: "Arepa reina pepiada" },
    "lamington": { name: "Lamington" },
    "vada-pav": { name: "Vada pav", local: "वडा पाव" },
    "currywurst": { name: "Currywurst" },
    "hawaiian-pizza": { name: "Hawaiian pizza" },
    "hawawshi": { name: "Hawawshi", local: "حواوشي" },
    "chorrillana": { name: "Chorrillana" },
    "xiaolongbao": { name: "Xiaolongbao", local: "小笼包" },
    "tiramisu": { name: "Tiramisu", local: "Tiramisù" },
    "cheesesteak": { name: "Philly cheesesteak", local: "Cheesesteak" },
    "dim-sim": { name: "Dim sim", local: "點心" },
    "sisig": { name: "Sisig" },
    "tangia": { name: "Tangia", local: "Tanjia marrakchia · طنجية" },
    "bauru": { name: "Bauru sandwich", local: "Sanduíche Bauru" },
    "cassoulet": { name: "Cassoulet", local: "Caçolet" },
    "doubles": { name: "Doubles" },
    "budae-jjigae": { name: "Army base stew", local: "부대찌개 · Budae-jjigae" },
    "francesinha": { name: "Francesinha" },
    "pollo-a-la-brasa": { name: "Peruvian roast chicken", local: "Pollo a la brasa" },
    "gatsby": { name: "Gatsby" },
    "chilli-crab": { name: "Chilli crab", local: "辣椒螃蟹 · Ketam cili" },
    "chiles-en-nogada": { name: "Chiles en nogada" },
    "chicken-tikka-masala": { name: "Chicken tikka masala" },
    "pie-floater": { name: "Pie floater" },
    "cao-lau": { name: "Cao lau", local: "Cao lầu" },
    "ajiaco": { name: "Ajiaco", local: "Ajiaco santafereño" },
    "bircher-muesli": { name: "Bircher muesli", local: "Birchermüesli" },
    "jerk-pork": { name: "Jerk pork" },
    "iskender-kebap": { name: "İskender kebab", local: "İskender kebap" },
    "champon": { name: "Champon", local: "ちゃんぽん" },
    "po-boy": { name: "Po' boy" },
    "dobos-torte": { name: "Dobos torte", local: "Dobostorta" },
    "karantika": { name: "Karantika", local: "كرنطيطة · Garantita" },
    "saltena": { name: "Salteña" },
    "dak-galbi": { name: "Dak-galbi", local: "닭갈비" },
    "deep-dish-pizza": { name: "Deep-dish pizza", local: "Chicago-style pizza" },
    "bossche-bol": { name: "Bossche bol", local: "Chocoladebol" },
    "torta-ahogada": { name: "Torta ahogada" },
    "mysore-pak": { name: "Mysore pak", local: "ಮೈಸೂರು ಪಾಕ್" },
    "ofada-rice": { name: "Ofada rice and stew", local: "Ofada rice · Ayamase" },
    "milanesa-napolitana": { name: "Milanesa napolitana", local: "Milanesa a la napolitana" },
    "obwarzanek": { name: "Obwarzanek", local: "Obwarzanek krakowski" },
    "cobb-salad": { name: "Cobb salad" },
    "adjarian-khachapuri": { name: "Adjarian khachapuri", local: "აჭარული ხაჭაპური · Acharuli" },
    "pan-de-jamon": { name: "Pan de jamón" },
    "hot-dry-noodles": { name: "Hot dry noodles", local: "热干面 · Reganmian" },
    "luwombo": { name: "Luwombo", local: "Oluwombo" },
    "banoffee-pie": { name: "Banoffee pie", local: "Banoffi pie" },
    "loco-moco": { name: "Loco moco" },
    "knafeh": { name: "Knafeh nabulsieh", local: "كنافة نابلسية" },
    "pique-macho": { name: "Pique macho", local: "Pique a lo macho" },
    "frog-cake": { name: "Frog cake" },
    "vigoron": { name: "Vigorón" },
    "kouign-amann": { name: "Kouign-amann" },
    "kathi-roll": { name: "Kathi roll", local: "কাঠি রোল" },
    "chifrijo": { name: "Chifrijo" },
    "cullen-skink": { name: "Cullen skink" },
    "garba": { name: "Garba" },
    "helado-de-paila": { name: "Helado de paila" },
    "cha-ca": { name: "Chả cá", local: "Chả cá Lã Vọng" },
    "hot-brown": { name: "Hot Brown" },
    "pastilla": { name: "Pastilla", local: "بسطيلة · Bastila" },
    "tequeno": { name: "Tequeño" },
    "kapsalon": { name: "Kapsalon" },
    "nanaimo-bar": { name: "Nanaimo bar" },
    "la-paz-batchoy": { name: "Batchoy", local: "La Paz batchoy" },
    "conti-roll": { name: "Continental roll", local: "Conti roll" },
    "basque-cheesecake": { name: "Basque cheesecake", local: "Tarta de queso de La Viña" },
    "rocoto-relleno": { name: "Rocoto relleno" },
    "makroudh": { name: "Makroudh", local: "مقروض" },
    "chicken-65": { name: "Chicken 65", local: "சிக்கன் 65" },
    "baleada": { name: "Baleada" },
    "runeberg-torte": { name: "Runeberg torte", local: "Runebergintorttu" },
    "cholado": { name: "Cholado", local: "Cholao" }
  };
  window.DISHES.forEach((d) => Object.assign(d, NAMES[d.id]));
})();
