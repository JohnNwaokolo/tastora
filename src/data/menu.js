export const formatNaira = (amount) =>
  `₦${amount.toLocaleString('en-NG')}`

export const CATEGORIES = ['Breakfast', 'Lunch', 'Dinner']

export const MENU_DATA = {
  Breakfast: [
    {
      id: 'bread-toast',
      name: 'Bread Toast',
      price: 10000,
      description:
        'Golden toasted bread topped with a perfectly fried egg, served with fresh avocado slices, juicy cherry tomatoes, and a warm cup of coffee for a wholesome breakfast.',
      image: '/images/bread-toast.jpg',
      prepTime: '12 mins',
      serving: '1 plate + coffee',
    },
    {
      id: 'fried-rice',
      name: 'Fried Rice',
      price: 17000,
      description:
        'Flavorful fried rice served with a juicy grilled chicken drumstick, complemented by fresh tomato and green pepper slices for a satisfying meal.',
      image: '/images/fried-rice.jpg',
      prepTime: '18 mins',
      serving: '1 hearty plate',
    },
    {
      id: 'yam-egg-sauce',
      name: 'Yam & Egg Sauce',
      price: 15000,
      description:
        'Soft boiled yam served with flavorful scrambled eggs, mixed with fresh peppers and vegetables for a hearty and satisfying breakfast.',
      image: '/images/yam-egg-sauce.jpg',
      prepTime: '15 mins',
      serving: '1 plate',
    },
    {
      id: 'fish-noodles',
      name: 'Fish Noodles',
      price: 15000,
      description:
        'Stir-fried noodles tossed with fresh vegetables, served with crispy fried fish and boiled eggs for a delicious and filling breakfast.',
      image: '/images/fish-noodles.jpg',
      prepTime: '14 mins',
      serving: '1 bowl',
    },
    {
      id: 'noodles-plantain',
      name: 'Noodles & Plantain',
      price: 15000,
      description:
        'Savory stir-fried noodles tossed with colorful peppers and herbs, paired with sweet golden fried plantain and boiled eggs for a hearty breakfast.',
      image: '/images/noodles-plantain.jpg',
      prepTime: '15 mins',
      serving: '1 plate',
    },
  ],
  Lunch: [
    {
      id: 'jollof-rice',
      name: 'Jollof Rice & Chicken',
      price: 18000,
      description:
        'Smoky party-style Jollof rice cooked in spiced tomato reduction, served with grilled chicken and sweet fried plantains.',
      image: '/images/jollof-rice.jpg',
      prepTime: '20 mins',
      serving: '1 plate + plantain',
    },
    {
      id: 'salmon-bowl',
      name: 'Salmon Poke Bowl',
      price: 24000,
      description:
        'Fresh seasoned salmon layered over warm steamed rice with creamy avocado, crisp greens, and sesame dressing.',
      image: '/images/salmon-bowl.jpg',
      prepTime: '16 mins',
      serving: '1 generous bowl',
    },
    {
      id: 'shawarma-plate',
      name: 'Chicken Shawarma',
      price: 16000,
      description:
        'Tender spiced chicken shaved fresh off the spit and plated with warm flatbread, crisp vegetables, and garlic sauce.',
      image: '/images/shawarma-plate.jpg',
      prepTime: '14 mins',
      serving: '1 platter',
    },
    {
      id: 'stir-fry-pasta',
      name: 'Stir-Fry Pasta',
      price: 17500,
      description:
        'Al dente pasta wok-tossed with seared herbs, fresh vegetables, and rich savory sauce for a vibrant midday plate.',
      image: '/images/stir-fry-pasta.jpg',
      prepTime: '16 mins',
      serving: '1 plate',
    },
    {
      id: 'grilled-tilapia',
      name: 'Fish & Fries',
      price: 21000,
      description:
        'Golden crispy fish fillet paired with seasoned fries, a wedge of fresh lime, and house dipping sauce.',
      image: '/images/grilled-tilapia.jpg',
      prepTime: '20 mins',
      serving: '1 platter',
    },
  ],
  Dinner: [
    {
      id: 'herb-steak',
      name: 'Herb-Seared Steak',
      price: 28000,
      description:
        'Flame-seared steak rested in aromatic herb butter, served alongside charred seasonal vegetables on a warm plate.',
      image: '/images/herb-steak.jpg',
      prepTime: '25 mins',
      serving: '1 plate',
    },
    {
      id: 'pepper-soup',
      name: 'Spiced Pepper Soup',
      price: 19000,
      description:
        'Slow-simmered traditional pepper soup infused with aromatic spices, tender meat, and fresh herbs for comforting warmth.',
      image: '/images/pepper-soup.jpg',
      prepTime: '22 mins',
      serving: '1 hot bowl',
    },
    {
      id: 'curry-prawns',
      name: 'Coconut Curry Prawns',
      price: 25000,
      description:
        'Plump prawns simmered in velvety coconut spice sauce, finished with fragrant herbs and served with aromatic rice.',
      image: '/images/curry-prawns.jpg',
      prepTime: '20 mins',
      serving: '1 bowl + rice',
    },
    {
      id: 'roasted-chicken',
      name: 'Roast Chicken Platter',
      price: 22000,
      description:
        'Oven-roasted chicken glazed in house spice rub until golden crisp, served with savory sides and garden greens.',
      image: '/images/roasted-chicken.jpg',
      prepTime: '24 mins',
      serving: '1 platter',
    },
    {
      id: 'mushroom-risotto',
      name: 'Mushroom Risotto',
      price: 20000,
      description:
        'Slow-stirred arborio rice folded with roasted mushrooms, aged parmesan, and fresh thyme for a silky dinner classic.',
      image: '/images/mushroom-risotto.jpg',
      prepTime: '22 mins',
      serving: '1 warm bowl',
    },
  ],
}

export const ALL_DISHES = Object.entries(MENU_DATA).flatMap(([category, items]) =>
  items.map((item) => ({ ...item, category })),
)
