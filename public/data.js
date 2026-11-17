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
      disputed: "Franz Sacher himself later dated it to the 1840s, at his catering business in Pressburg (now Bratislava, Slovakia, about 55 km away). The 1832 Vienna date comes from his son. The Hotel Sacher and the Demel pastry shop also fought for years over who sells the original.",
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
      disputed: "Little is documented about Penda Mbaye, the cook usually credited, and accounts of when she lived range from the 19th century to the 20th. The city's claim is the traditional one.",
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
      disputed: "Accounts differ on which member of the Álvarez family created it, but they all place it in the capital in 1955.",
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
      origin: { place: "Brisbane and Toowoomba, Queensland", country: "Australia", iso: "036", lat: -27.52, lng: 152.5, radiusKm: 70 },
      disputed: "Accounts disagree on whether it was first served at Government House in Brisbane or at Harlaxton House in Toowoomba, where the governor went to escape the summer heat. Any pin close to either counts.",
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
      disputed: "Ashok Vaidya is usually credited, but Sudhakar Mhatre started a similar stall around the same time, and the Vaze family's Khidki Vada Pav in Kalyan also dates from the late 1960s. All three are in the Mumbai area.",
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
      disputed: "A pizza called “Hawaiian”, with pineapple and papaya but no ham, was sold in Portland, Oregon, in 1957. The ham-and-pineapple version is credited to Chatham.",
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
      disputed: "Some writers link it to a stuffed bread described in a 13th-century cookbook, Kitab al-Wusla ila al-Habib.",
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
      disputed: "Another story says Chilean soldiers improvised it during the War of the Pacific, around the battle of Chorrillos in Peru (1881). The name may also come from the chorizo it once contained.",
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
      disputed: "The idea of a soup-filled bun goes back to Kaifeng in the Song dynasty, and nearby Suzhou, Wuxi and Nanjing have their own styles. The modern version is credited to Nanxiang.",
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
      disputed: "Friuli-Venezia Giulia disputes it. Mario Cosolo served a “Tirime su” at Al Vetturino in Pieris from the 1940s, though his used cream, sponge and Marsala rather than mascarpone and coffee.",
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
      disputed: "The exact story is debated, and the cheese came later: it is credited to “Cocky Joe” Lorenza, a manager at the brothers' Ridge Avenue branch.",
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
      disputed: "The name was in print by 1928, so similar dumplings were sold before him. His daughter credits him with the shape and with mass-producing it, not with inventing it.",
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
      disputed: "The town of Bauru, 330 km inland, has adopted it as its official sandwich, but the sandwich itself was born in the state capital.",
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
      disputed: "Nearby Carcassonne and Toulouse each have their own version and each likes to call theirs the true one. Castelnaudary's claim is the traditional origin.",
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
      disputed: "Pyeongtaek, Munsan and Dongducheon, all home to US bases, are also put forward as birthplaces, and Pyeongtaek's Songtan district has its own style. Uijeongbu claims to have made it first.",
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
      disputed: "Malaysia also claims the dish, and spicy crab dishes are older in the region. The modern version is credited to Singapore.",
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
      disputed: "Historians disagree on which convent made it first: the Augustinian nuns of Santa Mónica or the Poor Clares.",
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
      disputed: "Glasgow's Taj Mahal restaurant said it served the dish in the 1950s, and other sources credit Bangladeshi chefs across Britain in the 1960s. A London restaurateur says the tomato-soup story was invented for journalists.",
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
      blurb: "A hot meat pie turned upside down in a bowl of thick green pea soup and splashed with tomato sauce.",
      region: "Oceania",
      continent: "Oceania",
      common: ["Minced beef", "Pastry", "Onion", "Stock"],
      distinctive: ["Dried green split peas", "Tomato sauce"],
      note: "Sold late at night from horse-drawn pie carts on the city's streets from the late 19th century.",
      origin: { place: "Adelaide", country: "Australia", iso: "036", lat: -34.9285, lng: 138.6007, radiusKm: 40 },
      disputed: "Port Pirie, a smelter town about 200 km to the north, also claims it, pointing to a 1914 newspaper advertisement for pie floaters.",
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
      image: { url: W + "5/5a/Pie_floater2.jpg/960px-Pie_floater2.jpg", author: "Heidibidey", license: "CC BY 3.0", page: C + "Pie_floater2.jpg" }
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
      disputed: "Cuba and Peru have their own, quite different ajiacos, and scholars disagree about where the name began. The chicken and guascas version belongs to Bogotá.",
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
      image: { url: W + "e/e2/Birchermuesli_TLodico.jpg/960px-Birchermuesli_TLodico.jpg", author: "Bricetofly", license: "CC0", page: C + "Birchermuesli_TLodico.jpg" }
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
      disputed: "Jerk is older than any one town. It grew from the barbecue methods of the island's Taíno people and the cooking of the Maroons in the mountains. Boston Bay is where it was first sold commercially and is often called its birthplace, but some sources say only that it is jerk's spiritual home.",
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
    "iskender-kebap": { name: "İskender kebab", local: "İskender kebap" }
  };
  window.DISHES.forEach((d) => Object.assign(d, NAMES[d.id]));
})();
