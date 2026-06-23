export type MenuItem = {
  id: string;
  name_ru: string;
  name_kz: string;
  description_ru?: string;
  description_kz?: string;
  price: number;
  weight?: string;
  image?: string;
  featured?: boolean;
  badge?: string;
};

export type MenuCategory = {
  id: string;
  items: MenuItem[];
};

export const menuData: MenuCategory[] = [
  {
    id: "breakfasts",
    items: [
      { id: "b1", name_ru: "Яйца Бенедикт", name_kz: "Бенедикт жұмыртқасы", description_ru: "С беконом и голландским соусом", description_kz: "Бэкон мен нидерландтық сорпамен", price: 2200, weight: "280г" },
      { id: "b2", name_ru: "Омлет с грибами", name_kz: "Саңырауқұлақты омлет", description_ru: "Нежный омлет с шампиньонами и сыром", description_kz: "Шампиньон мен ірімшікпен нәзік омлет", price: 1800, weight: "250г" },
      { id: "b3", name_ru: "Стейк-завтрак", name_kz: "Стейк таңғы асы", description_ru: "Говяжья вырезка с яйцами и тостами", description_kz: "Сиыр еті, жұмыртқа мен тосттармен", price: 4500, weight: "350г" },
      { id: "b4", name_ru: "Панкейки KANZAS", name_kz: "KANZAS панкейктері", description_ru: "С кленовым сиропом и ягодами", description_kz: "Клен шарабы мен жидектермен", price: 1600, weight: "300г" },
      { id: "b5", name_ru: "Боул с авокадо", name_kz: "Авокадо боул", description_ru: "С поджаренным хлебом и яйцом пашот", description_kz: "Қуырылған нан мен пашот жұмыртқасымен", price: 2100, weight: "320г" },
    ]
  },
  {
    id: "cold_appetizers",
    items: [
      { id: "ca1", name_ru: "Карпаччо из говядины", name_kz: "Сиыр карпаччосы", description_ru: "С рукколой, пармезаном и трюфельным маслом", description_kz: "Рукола, пармезан және трюфель майымен", price: 3800, weight: "180г" },
      { id: "ca2", name_ru: "Мясная нарезка", name_kz: "Ет кесінді", description_ru: "Ассорти из копченостей и вяленого мяса", description_kz: "Ысталған және кептірілген ет ассортиі", price: 4200, weight: "250г" },
      { id: "ca3", name_ru: "Тар-тар из говядины", name_kz: "Сиыр тар-тар", description_ru: "Рубленая говядина с каперсами и желтком", description_kz: "Каперс пен сарыуызбен туралған сиыр еті", price: 4500, weight: "160г" },
      { id: "ca4", name_ru: "Сырная тарелка", name_kz: "Ірімшік тарелкасы", description_ru: "Подборка выдержанных сыров с медом и орехами", description_kz: "Бал мен жаңғақпен жетілген ірімшіктер таңдауы", price: 3600, weight: "220г" },
    ]
  },
  {
    id: "hot_appetizers",
    items: [
      { id: "ha1", name_ru: "Крылья BBQ", name_kz: "BBQ қанаттары", description_ru: "Куриные крылья в фирменном соусе барбекю", description_kz: "Фирмалық барбекю соусындағы тауық қанаттары", price: 2900, weight: "350г" },
      { id: "ha2", name_ru: "Жареные ребрышки", name_kz: "Қуырылған қабырға", description_ru: "Хрустящие свиные ребрышки с горчицей", description_kz: "Қытырлақ шошқа қабырғасы горчицамен", price: 3400, weight: "300г" },
      { id: "ha3", name_ru: "Грибы на гриле", name_kz: "Гриль саңырауқұлақтары", description_ru: "Портобелло с чесночным маслом и зеленью", description_kz: "Сарымсақ майы мен шөппен портобелло", price: 2200, weight: "280г" },
      { id: "ha4", name_ru: "Кукурузный хлеб", name_kz: "Жүгері нан", description_ru: "Домашний кукурузный хлеб с перцовым маслом", description_kz: "Бұрышты маймен үйдегі жүгері нан", price: 1200, weight: "180г" },
    ]
  },
  {
    id: "beer_snacks",
    items: [
      { id: "bs1", name_ru: "Луковые кольца", name_kz: "Пияз сақиналары", description_ru: "Хрустящие в пивном кляре", description_kz: "Сыра тесіндегі қытырлақтар", price: 1800, weight: "250г" },
      { id: "bs2", name_ru: "Картофель фри KANZAS", name_kz: "KANZAS картоп фри", description_ru: "С копчёной паприкой и чесночным соусом", description_kz: "Ысталған паприка мен сарымсақ соусымен", price: 1500, weight: "300г" },
      { id: "bs3", name_ru: "Куриные попкорн", name_kz: "Тауық попкорны", description_ru: "Мини-кусочки в хрустящей панировке со специями", description_kz: "Дәмдеуіштермен қытырлақ гарнируде мини-кесектер", price: 2400, weight: "280г" },
      { id: "bs4", name_ru: "Мозговые кости", name_kz: "Кемік сүйек", description_ru: "Запечённые с чесноком и петрушкой", description_kz: "Сарымсақ пен петрушкамен пісірілген", price: 2800, weight: "200г" },
    ]
  },
  {
    id: "salads",
    items: [
      { id: "s1", name_ru: "Цезарь с говядиной", name_kz: "Сиыр етімен Цезарь", description_ru: "Классический Цезарь со слайсами стейка", description_kz: "Стейк тілімдері бар классикалық Цезарь", price: 3200, weight: "320г" },
      { id: "s2", name_ru: "Тёплый мясной салат", name_kz: "Жылы ет салаты", description_ru: "С говядиной, рукколой и пармезаном", description_kz: "Сиыр еті, рукола мен пармезанмен", price: 3400, weight: "300г" },
      { id: "s3", name_ru: "Греческий KANZAS", name_kz: "KANZAS гректік", description_ru: "Свежий греческий с фетой и оливками", description_kz: "Фета мен зәйтүнмен жаңа грек салаты", price: 2600, weight: "280г" },
      { id: "s4", name_ru: "Коул Сло", name_kz: "Коул Слоу", description_ru: "Американский капустный салат", description_kz: "Американдық қырыққабат салаты", price: 1400, weight: "200г" },
    ]
  },
  {
    id: "soups",
    items: [
      { id: "so1", name_ru: "Говяжий бульон", name_kz: "Сиыр сорпасы", description_ru: "Насыщенный бульон с кострой и зеленью", description_kz: "Зәйтүн мен шөппен бай сорпа", price: 1800, weight: "350мл" },
      { id: "so2", name_ru: "Суп-гуляш", name_kz: "Гуляш сорпасы", description_ru: "Венгерский гуляш с говядиной и паприкой", description_kz: "Сиыр еті мен паприкамен венгер гуляшы", price: 2600, weight: "400мл" },
      { id: "so3", name_ru: "Луковый суп", name_kz: "Пияз сорпасы", description_ru: "Французский с сырной крышкой", description_kz: "Ірімшік қақпақпен француздық", price: 2200, weight: "380мл" },
      { id: "so4", name_ru: "Борщ KANZAS", name_kz: "KANZAS борщы", description_ru: "Наш фирменный красный борщ с говядиной", description_kz: "Сиыр етімен біздің фирмалық қызыл борщ", price: 2000, weight: "400мл" },
    ]
  },
  {
    id: "steaks",
    items: [
      { id: "st1", name_ru: "Стейк KANZAS", name_kz: "KANZAS стейкі", description_ru: "Фирменный стейк из KazBeef с соусом из красного вина", description_kz: "Қызыл шарап соусымен KazBeef фирмалық стейкі", price: 8500, weight: "300г", featured: true, badge: "Хит" },
      { id: "st2", name_ru: "Хангер стейк", name_kz: "Хангер стейк", description_ru: "Мраморная говядина средней прожарки, соус Чимичурри", description_kz: "Чимичурри соусымен орташа пісірілген мәрмәр сиыр еті", price: 7200, weight: "250г", featured: true },
      { id: "st3", name_ru: "Стриплойн Choice", name_kz: "Стриплойн Чойс", description_ru: "Нежная вырезка премиум-класса с перечным соусом", description_kz: "Бұрыш соусымен премиум нәзік вырезка", price: 9800, weight: "280г", featured: true },
      { id: "st4", name_ru: "Рибай на кости", name_kz: "Сүйекте рибай", description_ru: "Рибай на кости с чесночным маслом и тимьяном", description_kz: "Сарымсақ майы мен чебермен сүйекте рибай", price: 12500, weight: "400г", featured: true, badge: "Premium" },
      { id: "st5", name_ru: "Говядина Фламбе", name_kz: "Сиыр Фламбе", description_ru: "Говядина в коньячном фламбе со сливочным соусом", description_kz: "Кремдік соусымен коньяк фламбесіндегі сиыр еті", price: 11000, weight: "320г", featured: true },
      { id: "st6", name_ru: "Нью-Йорк стейк", name_kz: "Нью-Йорк стейкі", description_ru: "Классический стейк из мраморной говядины", description_kz: "Мәрмәр сиыр етінен классикалық стейк", price: 9200, weight: "300г" },
      { id: "st7", name_ru: "Томагавк", name_kz: "Томагавк", description_ru: "Впечатляющий рибай с ребром 1 кг", description_kz: "Қабырғамен әсерлі рибай 1 кг", price: 18500, weight: "1000г", badge: "XL" },
    ]
  },
  {
    id: "bbq",
    items: [
      { id: "bbq1", name_ru: "BBQ рёбра", name_kz: "BBQ қабырғалары", description_ru: "Говяжьи ребра медленного копчения 6 часов", description_kz: "6 сағат баяу ысталған сиыр қабырғалары", price: 8800, weight: "600г", featured: true },
      { id: "bbq2", name_ru: "Копчёная грудинка", name_kz: "Ысталған кеуде", description_ru: "Texas brisket, копчение на дубе 12 часов", description_kz: "Техас брискеті, еменде 12 сағат ысталған", price: 9500, weight: "500г" },
      { id: "bbq3", name_ru: "Мясной сет BBQ", name_kz: "BBQ ет сеті", description_ru: "Ребра + грудинка + сосиски + соусы", description_kz: "Қабырға + кеуде + шұжық + соустар", price: 15000, weight: "1200г", featured: true },
      { id: "bbq4", name_ru: "Кукурузная курица", name_kz: "Жүгері тауық", description_ru: "Курица-гриль с барбекю глазурью", description_kz: "Барбекю глазурімен гриль тауық", price: 4500, weight: "450г" },
      { id: "bbq5", name_ru: "Свиные рёбра", name_kz: "Шошқа қабырғалары", description_ru: "St. Louis в медово-горчичном маринаде", description_kz: "Бал-горчица маринадындағы Сент-Луис", price: 7200, weight: "550г" },
    ]
  },
  {
    id: "wok",
    items: [
      { id: "w1", name_ru: "WOK с говядиной", name_kz: "Сиыр WOK", description_ru: "Говядина с овощами в устричном соусе", description_kz: "Устрица соусындағы сиыр еті мен көкөністер", price: 3800, weight: "380г" },
      { id: "w2", name_ru: "WOK с курицей", name_kz: "Тауық WOK", description_ru: "Куриное филе с перцами и грибами", description_kz: "Бұрыш пен саңырауқұлақпен тауық филе", price: 3200, weight: "380г" },
      { id: "w3", name_ru: "WOK с морепродуктами", name_kz: "Теңіз өнімдері WOK", description_ru: "Креветки, кальмары и мидии в остром соусе", description_kz: "Ащы соусындағы асшаян, кальмар мен мидия", price: 4500, weight: "380г" },
      { id: "w4", name_ru: "WOK с лапшой удон", name_kz: "Удон кеспемен WOK", description_ru: "Удон с говядиной и соусом терияки", description_kz: "Терияки соусымен сиыр еті бар удон", price: 3600, weight: "400г" },
    ]
  },
  {
    id: "pasta",
    items: [
      { id: "p1", name_ru: "Паста Болоньезе", name_kz: "Болоньезе паста", description_ru: "С мясным рагу из говядины", description_kz: "Сиыр еті рагусымен", price: 3200, weight: "350г" },
      { id: "p2", name_ru: "Паста Карбонара", name_kz: "Карбонара паста", description_ru: "С беконом, сливками и пармезаном", description_kz: "Бэкон, кілегей мен пармезанмен", price: 3400, weight: "320г" },
      { id: "p3", name_ru: "Стейк паста", name_kz: "Стейк паста", description_ru: "Пенне с нарезанным стейком в красном соусе", description_kz: "Қызыл соустағы кесілген стейкпен пенне", price: 4200, weight: "380г" },
    ]
  },
  {
    id: "chicken",
    items: [
      { id: "ch1", name_ru: "Куриное филе-гриль", name_kz: "Гриль тауық филесі", description_ru: "С лимонным маслом и розмарином", description_kz: "Лимон майы мен розмаринмен", price: 3800, weight: "300г" },
      { id: "ch2", name_ru: "Цыплёнок табака", name_kz: "Табака тауығы", description_ru: "Фирменный цыпленок под прессом с чесноком", description_kz: "Сарымсақпен прессте фирмалық тауық", price: 4500, weight: "500г" },
      { id: "ch3", name_ru: "Куриные стрипсы", name_kz: "Тауық стрипстері", description_ru: "Хрустящие стрипсы с соусом BBQ", description_kz: "BBQ соусымен қытырлақ стрипстер", price: 2800, weight: "280г" },
    ]
  },
  {
    id: "fish",
    items: [
      { id: "f1", name_ru: "Лосось-гриль", name_kz: "Гриль лосось", description_ru: "Стейк лосося с лимонно-каперсовым соусом", description_kz: "Лимон-каперс соусымен лосось стейкі", price: 5800, weight: "280г" },
      { id: "f2", name_ru: "Дорадо на гриле", name_kz: "Гриль дорадо", description_ru: "Целая рыба с прованскими травами", description_kz: "Прованс шөптермен тұтас балық", price: 6200, weight: "400г" },
      { id: "f3", name_ru: "Морской сет", name_kz: "Теңіз сеті", description_ru: "Лосось + дорадо + тигровые креветки", description_kz: "Лосось + дорадо + жолбарыс асшаяны", price: 9800, weight: "600г", featured: true },
    ]
  },
  {
    id: "fast_food",
    items: [
      { id: "ff1", name_ru: "Бургер KANZAS", name_kz: "KANZAS бургері", description_ru: "200г говяжья котлета, чеддер, BBQ соус", description_kz: "200г сиыр котлеті, чеддер, BBQ соус", price: 3600, weight: "450г", featured: true },
      { id: "ff2", name_ru: "Смоки Бургер", name_kz: "Смоки Бургер", description_ru: "Двойная котлета с копчёным беконом", description_kz: "Ысталған бэконмен қос котлет", price: 4200, weight: "520г" },
      { id: "ff3", name_ru: "Хот-дог KANZAS", name_kz: "KANZAS хот-догы", description_ru: "С говяжьей сосиской и домашними соусами", description_kz: "Сиыр шұжығы мен үй соустарымен", price: 2400, weight: "280г" },
      { id: "ff4", name_ru: "Клаб-сэндвич", name_kz: "Клаб-сэндвич", description_ru: "С куриным филе, беконом и авокадо", description_kz: "Тауық филе, бэкон мен авокадомен", price: 2800, weight: "320г" },
    ]
  },
  {
    id: "pizza",
    items: [
      { id: "pz1", name_ru: "Мясная BBQ", name_kz: "Ет BBQ", description_ru: "Говядина, бекон, сосиски, соус BBQ", description_kz: "Сиыр еті, бэкон, шұжық, BBQ соус", price: 4800, weight: "500г" },
      { id: "pz2", name_ru: "Стейк Пицца", name_kz: "Стейк Пицца", description_ru: "Слайсы говядины с карамелизированным луком", description_kz: "Карамелизирленген пиязбен сиыр еті тілімдері", price: 5200, weight: "520г" },
      { id: "pz3", name_ru: "Пепперони Classic", name_kz: "Пепперони Классик", description_ru: "Классика с пепперони и сыром", description_kz: "Пепперони мен ірімшікпен классика", price: 4200, weight: "480г" },
    ]
  },
  {
    id: "sets",
    items: [
      { id: "se1", name_ru: "Мясной сет", name_kz: "Ет сеті", description_ru: "Платтер из стейков и BBQ на компанию (2-3 человека)", description_kz: "Компанияға стейктер мен BBQ платтері (2-3 адам)", price: 22000, weight: "1500г", featured: true },
      { id: "se2", name_ru: "Морской сет", name_kz: "Теңіз сеті", description_ru: "Лосось, дорадо, тигровые креветки, устрицы", description_kz: "Лосось, дорадо, жолбарыс асшаяны, устрица", price: 18000, weight: "1200г", featured: true },
      { id: "se3", name_ru: "KANZAS Ultimate Set", name_kz: "KANZAS Ultimate Сеті", description_ru: "Рибай + BBQ ребра + стрипсы + гарнир (3-4 чел)", description_kz: "Рибай + BBQ қабырғалары + стрипстер + гарнир (3-4 адам)", price: 35000, weight: "2000г", badge: "Bestseller" },
    ]
  },
  {
    id: "desserts",
    items: [
      { id: "d1", name_ru: "Шоколадный фонтан", name_kz: "Шоколад фонтаны", description_ru: "Горячий шоколадный торт с мороженым", description_kz: "Балмұздақпен ыстық шоколад торты", price: 2200, weight: "180г" },
      { id: "d2", name_ru: "Чизкейк New York", name_kz: "Нью-Йорк чизкейкі", description_ru: "Классический нью-йоркский чизкейк", description_kz: "Классикалық нью-йорктік чизкейк", price: 1800, weight: "180г" },
      { id: "d3", name_ru: "Крем-брюле", name_kz: "Крем-брюле", description_ru: "Классический с карамельной корочкой", description_kz: "Карамель қабықшамен классикалық", price: 1600, weight: "150г" },
    ]
  },
  {
    id: "drinks",
    items: [
      { id: "dr1", name_ru: "Лимонад домашний", name_kz: "Үй лимонады", description_ru: "Свежевыжатый с имбирём и мятой", description_kz: "Зімбірмен жаңа сығылған мята", price: 1200, weight: "400мл" },
      { id: "dr2", name_ru: "Морс ягодный", name_kz: "Жидек морсы", description_ru: "Из свежих ягод", description_kz: "Жаңа жидектерден", price: 1000, weight: "400мл" },
      { id: "dr3", name_ru: "Кофе эспрессо", name_kz: "Эспрессо кофе", description_ru: "Двойной эспрессо", description_kz: "Қос эспрессо", price: 800, weight: "60мл" },
      { id: "dr4", name_ru: "Американо", name_kz: "Американо", price: 900, weight: "200мл" },
      { id: "dr5", name_ru: "Чай", name_kz: "Шай", description_ru: "Чёрный, зелёный, фруктовый", description_kz: "Қара, жасыл, жемісті", price: 700, weight: "400мл" },
    ]
  }
];

export const featuredItems = menuData.flatMap(cat => cat.items.filter(item => item.featured));
