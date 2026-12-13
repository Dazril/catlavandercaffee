const CATALOG = {
    "hot-coffee": {
      mainTitle: "АСОРТИМЕНТ",
      secondaryTitle: "OUR SPECIAL DESSERT",
      mainItems: [
        {
          id: "hc-1",
          name: "Лавандовий Раф",
          category: "hot-coffee",
          categoryLabel: "Гаряча кава",
          price: 115,
          desc: "Оксамитовий еспресо з вершками та тонким ароматом сушеної лаванди.",
          details: ["Об'єм: 250 мл", "Обсмаження: середнє", "Подача: гаряча з лавандовим цукром"],
          img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "hc-2",
          name: "Класичний Капучино",
          category: "hot-coffee",
          categoryLabel: "Гаряча кава",
          price: 85,
          desc: "Подвійний еспресо з ніжною мікропіною збитого молока.",
          details: ["Об'єм: 200 мл", "Сорт: 100% Арабіка", "Пінка: шовковиста мікропіна"],
          img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "hc-3",
          name: "Пряний Гарбузовий Латте",
          category: "hot-coffee",
          categoryLabel: "Гаряча кава",
          price: 110,
          desc: "Пряне гарбузове пюре, кориця, мускатний горіх та тепле молоко.",
          details: ["Об'єм: 300 мл", "Спеції: кориця, гвоздика, імбир", "Подача: з легкою збитою пінкою"],
          img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "hc-4",
          name: "Флет Вайт",
          category: "hot-coffee",
          categoryLabel: "Гаряча кава",
          price: 90,
          desc: "Насичений рістрето з тонким шаром глянцевого молока.",
          details: ["Об'єм: 180 мл", "Інтенсивність: висока", "Смак: смажений горіх і темний шоколад"],
          img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "hc-5",
          name: "Мока з Темним Шоколадом",
          category: "hot-coffee",
          categoryLabel: "Гаряча кава",
          price: 105,
          desc: "Поєднання еспресо, бельгійського темного шоколаду та гарячого молока.",
          details: ["Об'єм: 280 мл", "Какао: 70% темний шоколад", "Подача: з какао-пудрою"],
          img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "hc-6",
          name: "Кардамоновий Американо",
          category: "hot-coffee",
          categoryLabel: "Гаряча кава",
          price: 75,
          desc: "Чистий еспресо з гарячою водою та легкою східною ноткою кардамону.",
          details: ["Об'єм: 220 мл", "Профіль: цитрус та прянощі", "Без цукру"],
          img: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?auto=format&fit=crop&w=800&q=80"
        }
      ],
      secondaryItems: [
        {
          id: "hcd-1",
          name: "Чизкейк Баскський",
          category: "hot-coffee",
          categoryLabel: "Гаряча кава",
          price: 135,
          desc: "Карамелізована скоринка та кремова серединка, що ідеально пасує до гарячої кави.",
          details: ["Вага: 150 г", "Основа: вершковий сир та ваніль", "Подача: кімнатної температури"],
          img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "hcd-2",
          name: "Мигдальний Круасан",
          category: "hot-coffee",
          categoryLabel: "Гаряча кава",
          price: 95,
          desc: "Хрустке листкове тісто з мигдальним франжипаном і пелюстками мигдалю.",
          details: ["Вага: 110 г", "Випічка: зранку у власній пекарні", "Алергени: глютен, горіхи, яйця"],
          img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "hcd-3",
          name: "Тірамісу Класичне",
          category: "hot-coffee",
          categoryLabel: "Гаряча кава",
          price: 130,
          desc: "Савоярді у кавовому просоченні з ніжним кремом маскарпоне.",
          details: ["Вага: 160 г", "Крем: маскарпоне та жовтки", "Посипка: натуральне какао"],
          img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "hcd-4",
          name: "Фісташковий Рулет",
          category: "hot-coffee",
          categoryLabel: "Гаряча кава",
          price: 140,
          desc: "Повітряний бісквіт з фісташковим кремом та малиновим акцентом.",
          details: ["Вага: 145 г", "Начинка: 100% сицилійська фісташка", "Подача: охолоджений"],
          img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "hcd-5",
          name: "Брауні з Волоським Горіхом",
          category: "hot-coffee",
          categoryLabel: "Гаряча кава",
          price: 105,
          desc: "Вологий шоколадний брауні з хрусткими шматочками горіхів.",
          details: ["Вага: 130 г", "Шоколад: 64% какао", "Смак: глибокий шоколадний"],
          img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
  
    "cold-coffee": {
      mainTitle: "ХОЛОДНА КАВА",
      secondaryTitle: "ОСВІЖАЮЧІ НАПОЇ ТА ДЕСЕРТИ",
      mainItems: [
        {
          id: "cc-1",
          name: "Айс Лате Карамель",
          category: "cold-coffee",
          categoryLabel: "Холодна кава",
          price: 110,
          desc: "Холодне молоко, лід, подвійний еспресо та солоний карамельний сироп.",
          details: ["Об'єм: 350 мл", "Температура: +4°C", "Топінг: солодка карамель"],
          img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "cc-2",
          name: "Колд Брю Ваніль",
          category: "cold-coffee",
          categoryLabel: "Холодна кава",
          price: 105,
          desc: "Кава холодного настоювання протягом 18 годин із краплею натуральної ванілі.",
          details: ["Об'єм: 300 мл", "Настоювання: 18 годин у холодній воді", "Кислотність: м'яка"],
          img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "cc-3",
          name: "Еспресо Тонік Лайм",
          category: "cold-coffee",
          categoryLabel: "Холодна кава",
          price: 115,
          desc: "Освіжаючий тонік, крижаний еспресо та цедра свіжого лайму.",
          details: ["Об'єм: 330 мл", "Смак: цитрусова свіжість і гірчинка", "Подача: з кубиками льоду"],
          img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "cc-4",
          name: "Фрапе Кокосове",
          category: "cold-coffee",
          categoryLabel: "Холодна кава",
          price: 120,
          desc: "Збита в блендері холодна кава на кокосовому молоці з крижаною крихтою.",
          details: ["Об'єм: 360 мл", "Молоко: кокосове рослинне", "Текстура: густа фрапе-піна"],
          img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "cc-5",
          name: "Айс Матча Лате",
          category: "cold-coffee",
          categoryLabel: "Холодна кава",
          price: 125,
          desc: "Японський зелений чай матча поверх холодного молока та льоду.",
          details: ["Об'єм: 320 мл", "Чай: церемонна матча", "Ефект: м'який тонус"],
          img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80"
        }
      ],
      secondaryItems: [
        {
          id: "ccd-1",
          name: "Лимонний Тарт з Меренгою",
          category: "cold-coffee",
          categoryLabel: "Холодна кава",
          price: 115,
          desc: "Кисло-солодкий лимонний курд у пісочному кошику під ніжною меренгою.",
          details: ["Вага: 135 г", "Смак: яскравий лимон", "Подача: охолоджений"],
          img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "ccd-2",
          name: "Ягідна Панакота",
          category: "cold-coffee",
          categoryLabel: "Холодна кава",
          price: 110,
          desc: "Вершкова італійська панакота з кисло-солодким соусом із лісових ягід.",
          details: ["Вага: 150 г", "Топінг: малина, ожина, лохина", "Текстура: ніжна та легка"],
          img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "ccd-3",
          name: "Макаронс Лаванда-Чорниця",
          category: "cold-coffee",
          categoryLabel: "Холодна кава",
          price: 85,
          desc: "Хрусткі мигдальні кришечки з чорнично-лавандовим ганашем.",
          details: ["Вага: 65 г", "Смак: ягоди та лаванда", "Без глютену"],
          img: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "ccd-4",
          name: "М'ятний Тарт з Шоколадом",
          category: "cold-coffee",
          categoryLabel: "Холодна кава",
          price: 120,
          desc: "Шоколадний ганаш з освіжаючою м'ятною нотою на хрусткій основі.",
          details: ["Вага: 140 г", "Смак: шоколад та свіжа м'ята", "Подача: охолоджений"],
          img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
  
    "desserts": {
      mainTitle: "АВТОРСЬКІ ДЕСЕРТИ",
      secondaryTitle: "СОЛОДКА ВИПІЧКА ДО КАВИ",
      mainItems: [
        {
          id: "ds-1",
          name: "Меренговий Рулет з Малиною",
          category: "desserts",
          categoryLabel: "Десерти",
          price: 130,
          desc: "Хрустка ззовні та м'яка всередині меренга з маскарпоне і свіжою малиною.",
          details: ["Вага: 155 г", "Ягоди: свіжа малина", "Крем: вершковий сир"],
          img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "ds-2",
          name: "Медівник Сметанковий",
          category: "desserts",
          categoryLabel: "Десерти",
          price: 115,
          desc: "Тонкі медові коржі, просочені ніжним сметанковим кремом.",
          details: ["Вага: 165 г", "Мед: квітковий натуральний", "Крем: домашня сметана"],
          img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "ds-3",
          name: "Червоний Оксамит",
          category: "desserts",
          categoryLabel: "Десерти",
          price: 135,
          desc: "Яскравий бісквіт з легкою какао-ноткою та крем-чизом.",
          details: ["Вага: 160 г", "Крем: крем-чиз на вершках", "Подача: порційний шматочок"],
          img: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "ds-4",
          name: "Шу з Заварним Кремом",
          category: "desserts",
          categoryLabel: "Десерти",
          price: 90,
          desc: "Тістечко шу з хрустким кракеліном і ванільним заварним кремом.",
          details: ["Вага: 95 г", "Крем: ванільний патісьєр", "Подача: охолоджене"],
          img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "ds-5",
          name: "Яблучний Штрудель",
          category: "desserts",
          categoryLabel: "Десерти",
          price: 110,
          desc: "Тонке витяжне тісто з соковитими яблуками, родзинками та корицею.",
          details: ["Вага: 150 г", "Начинка: яблука, кориця, родзинки", "Подача: теплий"],
          img: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=800&q=80"
        }
      ],
      secondaryItems: [
        {
          id: "dsd-1",
          name: "Печиво Шоколадна Крихта",
          category: "desserts",
          categoryLabel: "Десерти",
          price: 65,
          desc: "М'яке всередині печиво з великими шматочками молочного та темного шоколаду.",
          details: ["Вага: 80 г", "Шоколад: два види", "Смак: ваніль та карамель"],
          img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "dsd-2",
          name: "Кекс Лимон-Мак",
          category: "desserts",
          categoryLabel: "Десерти",
          price: 75,
          desc: "Ароматний кекс з цедрою лимона, хрустким маком та глазур'ю.",
          details: ["Вага: 110 г", "Складники: лимон, мак, вершкове масло", "Подача: до чаю або кави"],
          img: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "dsd-3",
          name: "Пончик Глазурований",
          category: "desserts",
          categoryLabel: "Десерти",
          price: 70,
          desc: "Пухкий пончик у ніжній глазурі з кольоровим декором.",
          details: ["Вага: 85 г", "Глазур: білий шоколад", "Подача: свіжий"],
          img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "dsd-4",
          name: "Еклер Ванільний",
          category: "desserts",
          categoryLabel: "Десерти",
          price: 85,
          desc: "Класичний заварний еклер з ванільним кремом та шоколадною помадкою.",
          details: ["Вага: 95 г", "Крем: натуральна ваніль", "Покриття: шоколадна глазур"],
          img: "https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
  
    "cats": {
      mainTitle: "НАШІ КОТИКИ",
      secondaryTitle: "ПУХНАСТІ ГОСПОДАРІ ЗАЛУ",
      mainItems: [
        {
          id: "cat-1",
          name: "Лаванда",
          category: "cats",
          categoryLabel: "Котики",
          isCat: true,
          breed: "Британська короткошерста",
          desc: "Спокійна сіро-лілова красуня, яка любить дрімати біля вікна та спостерігати за гостями.",
          details: ["Характер: лагідна, спокійна", "Вік: 2 роки", "Улюблена зона: м'який пуф біля вікна"],
          img: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "cat-2",
          name: "Персик",
          category: "cats",
          categoryLabel: "Котики",
          isCat: true,
          breed: "Шотландська висловуха",
          desc: "Допитливий рудий котик із кумедними складеними вушками та гучним муркотінням.",
          details: ["Характер: грайливий, дружелюбний", "Вік: 1.5 року", "Улюблена іграшка: вудка з пір'ям"],
          img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "cat-3",
          name: "Мурчик",
          category: "cats",
          categoryLabel: "Котики",
          isCat: true,
          breed: null,
          desc: "Врятований домашній улюбленець без породи — винятковий мрійник, який обожнює теплі пледи та тихі розмови.",
          details: ["Характер: ніжний, вдячний", "Вік: 3 роки", "Особливість: приходить муркотіти до читачів"],
          img: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "cat-4",
          name: "Зефір",
          category: "cats",
          categoryLabel: "Котики",
          isCat: true,
          breed: "Регдол",
          desc: "Білосніжний пухнастий котик із блакитними очима, який розслабляється на руках, як м'яка іграшка.",
          details: ["Характер: дуже лагідний, терплячий", "Вік: 2.5 роки", "Улюблена справа: ніжне розчісування"],
          img: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "cat-5",
          name: "Тінь",
          category: "cats",
          categoryLabel: "Котики",
          isCat: true,
          breed: null,
          desc: "Непородистий чорний красень із блискучою шерстю та бурштиновими очима — спритний мисливець за сонячними зайчиками.",
          details: ["Характер: активний, кмітливий", "Вік: 2 роки", "Улюблена зона: верхня полиця"],
          img: "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?auto=format&fit=crop&w=800&q=80"
        }
      ],
      secondaryItems: [
        {
          id: "catd-1",
          name: "Іскра",
          category: "cats",
          categoryLabel: "Котики",
          isCat: true,
          breed: "Бенгальська",
          desc: "Енергійна плямиста кішка з граційною ходою та яскравим темпераментом.",
          details: ["Характер: рухлива, допитлива", "Вік: 1 рік", "Улюблена гра: наздоганялки за м'ячиком"],
          img: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "catd-2",
          name: "Карамелька",
          category: "cats",
          categoryLabel: "Котики",
          isCat: true,
          breed: null,
          desc: "Домашня триколірна кішечка без породи — спокійна мудра гостя залу, яка любить сидіти поруч за столиком.",
          details: ["Характер: врівноважена, ласкава", "Вік: 4 роки", "Особливість: приносить удачу"],
          img: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "catd-3",
          name: "Сніжок",
          category: "cats",
          categoryLabel: "Котики",
          isCat: true,
          breed: "Сибірська",
          desc: "Густошерстий красень, готовий скласти компанію кожному, хто завітав на каву.",
          details: ["Характер: відданий, спокійний", "Вік: 3 роки", "Шерсть: густа, пухнаста"],
          img: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "catd-4",
          name: "Плюша",
          category: "cats",
          categoryLabel: "Котики",
          isCat: true,
          breed: "Мейн-кун",
          desc: "Велична та водночас ніжна киця з китицями на вушках і довгим пухнастим хвостом.",
          details: ["Характер: доброзичлива, велична", "Вік: 2.5 роки", "Улюблена зона: велика лежанка"],
          img: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=80"
        }
      ]
    }
  };
  
  let currentCategory = "hot-coffee";
  let mainOffset = 0;
  let secOffset = 0;
  let favorites = new Set();
  let cart = [];
  
  const mainTrack = document.getElementById("mainTrack");
  const secTrack = document.getElementById("secTrack");
  const mainHeading = document.getElementById("mainHeading");
  const secondaryHeading = document.getElementById("secondaryHeading");
  const searchDrawer = document.getElementById("searchDrawer");
  const searchToggleBtn = document.getElementById("searchToggleBtn");
  const searchCloseBtn = document.getElementById("searchCloseBtn");
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  const searchResultsArea = document.getElementById("searchResultsArea");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartToggleBtn = document.getElementById("cartToggleBtn");
  const cartCloseBtn = document.getElementById("cartCloseBtn");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartTotalAmount = document.getElementById("cartTotalAmount");
  const cartBadge = document.getElementById("cartBadge");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const checkoutMessage = document.getElementById("checkoutMessage");
  const orderNowHeroBtn = document.getElementById("orderNowHeroBtn");
  const detailModalBackdrop = document.getElementById("detailModalBackdrop");
  const detailModalClose = document.getElementById("detailModalClose");
  const detailModalBody = document.getElementById("detailModalBody");
  
  function getAllCatalogItems() {
    const all = [];
    Object.values(CATALOG).forEach(catObj => {
      all.push(...catObj.mainItems, ...catObj.secondaryItems);
    });
    return all;
  }
  
  function getVisibleCount() {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 960) return 2;
    return 4;
  }
  
  function getSlice(items, offset) {
    const count = Math.min(getVisibleCount(), items.length);
    const result = [];
    for (let i = 0; i < count; i++) {
      result.push(items[(offset + i) % items.length]);
    }
    return result;
  }
  
  function createCardElement(item) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.id = item.id;
  
    const isFav = favorites.has(item.id);
    const catMetaHtml = item.isCat
      ? `<div class="card-subtitle-meta">${item.breed ? `Порода: ${item.breed}` : "Домашній котик (без породи)"}</div>`
      : "";
  
    const bottomHtml = item.isCat
      ? `<span class="cat-badge-label">Лише перегляд</span>`
      : `<span class="card-price">${item.price} грн</span>
         <button type="button" class="card-order-btn" data-order-id="${item.id}">Order Now</button>`;
  
    card.innerHTML = `
      <div class="card-image-box">
        <img src="${item.img}" alt="${item.name}">
        <button type="button" class="fav-btn ${isFav ? "active" : ""}" data-fav-id="${item.id}" aria-label="Вподобати">${isFav ? "♥" : "♡"}</button>
      </div>
      <div>
        <h3 class="card-title">${item.name}</h3>
        ${catMetaHtml}
        <p class="card-desc">${item.desc}</p>
      </div>
      <div class="card-bottom">
        ${bottomHtml}
      </div>
    `;
  
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-fav-id]")) {
        e.stopPropagation();
        toggleFavorite(item.id);
        return;
      }
      if (e.target.closest("[data-order-id]")) {
        e.stopPropagation();
        addToCart(item.id);
        return;
      }
      openDetailModal(item);
    });
  
    return card;
  }
  
  function renderCarousels() {
    const catData = CATALOG[currentCategory];
    mainHeading.textContent = catData.mainTitle;
    secondaryHeading.textContent = catData.secondaryTitle;
  
    mainTrack.innerHTML = "";
    getSlice(catData.mainItems, mainOffset).forEach(item => {
      mainTrack.appendChild(createCardElement(item));
    });
  
    secTrack.innerHTML = "";
    getSlice(catData.secondaryItems, secOffset).forEach(item => {
      secTrack.appendChild(createCardElement(item));
    });
  }
  
  function shiftCarousel(which, delta) {
    const catData = CATALOG[currentCategory];
    if (which === "main") {
      const len = catData.mainItems.length;
      mainOffset = (mainOffset + delta + len) % len;
    } else {
      const len = catData.secondaryItems.length;
      secOffset = (secOffset + delta + len) % len;
    }
    renderCarousels();
  }
  
  function attachSwipe(trackEl, which) {
    let startX = 0;
    let isDragging = false;
  
    trackEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      startX = e.clientX;
      isDragging = true;
      trackEl.classList.add("swiping");
    });
  
    window.addEventListener("pointerup", (e) => {
      if (!isDragging) return;
      isDragging = false;
      trackEl.classList.remove("swiping");
      const diffX = e.clientX - startX;
      if (Math.abs(diffX) > 45) {
        shiftCarousel(which, diffX < 0 ? 1 : -1);
      }
    });
  }
  
  document.querySelectorAll(".category-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".category-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentCategory = tab.dataset.category;
      mainOffset = 0;
      secOffset = 0;
      renderCarousels();
    });
  });
  
  document.getElementById("mainPrevBtn").addEventListener("click", () => shiftCarousel("main", -1));
  document.getElementById("mainNextBtn").addEventListener("click", () => shiftCarousel("main", 1));
  document.getElementById("secPrevBtn").addEventListener("click", () => shiftCarousel("sec", -1));
  document.getElementById("secNextBtn").addEventListener("click", () => shiftCarousel("sec", 1));
  
  attachSwipe(mainTrack, "main");
  attachSwipe(secTrack, "sec");
  
  orderNowHeroBtn.addEventListener("click", () => {
    document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
  });
  
  function toggleFavorite(id) {
    if (favorites.has(id)) {
      favorites.delete(id);
    } else {
      favorites.add(id);
    }
    renderCarousels();
  }
  
  function openDetailModal(item) {
    const detailsHtml = item.details.map(d => `<li>• ${d}</li>`).join("");
  
    let breedOrPriceHtml = "";
    let actionHtml = "";
  
    if (item.isCat) {
      breedOrPriceHtml = item.breed
        ? `<div class="modal-breed">Порода: ${item.breed}</div>`
        : "";
      actionHtml = `
        <div class="modal-action-bar">
          <span class="modal-cat-note">Котиків не можна замовити — лише знайомство та перегляд інформації.</span>
        </div>
      `;
    } else {
      actionHtml = `
        <div class="modal-action-bar">
          <span class="modal-price">${item.price} грн</span>
          <button type="button" class="modal-order-btn" id="modalOrderBtn">Замовити</button>
        </div>
      `;
    }
  
    detailModalBody.innerHTML = `
      <div class="modal-img-wrap">
        <img src="${item.img}" alt="${item.name}">
      </div>
      <div class="modal-info">
        <div>
          <span class="modal-tag">${item.categoryLabel}</span>
          <h2 class="modal-title" id="modalTitle">${item.name}</h2>
          ${breedOrPriceHtml}
          <p class="modal-desc">${item.desc}</p>
          <ul class="modal-details-list">${detailsHtml}</ul>
        </div>
        ${actionHtml}
      </div>
    `;
  
    detailModalBackdrop.classList.add("open");
  
    const modalOrderBtn = document.getElementById("modalOrderBtn");
    if (modalOrderBtn) {
      modalOrderBtn.addEventListener("click", () => {
        addToCart(item.id);
        closeDetailModal();
        openCart();
      });
    }
  }
  
  function closeDetailModal() {
    detailModalBackdrop.classList.remove("open");
  }
  
  detailModalClose.addEventListener("click", closeDetailModal);
  detailModalBackdrop.addEventListener("click", (e) => {
    if (e.target === detailModalBackdrop) closeDetailModal();
  });
  
  searchToggleBtn.addEventListener("click", () => {
    searchDrawer.classList.toggle("open");
    if (searchDrawer.classList.contains("open")) {
      searchInput.focus();
    }
  });
  
  searchCloseBtn.addEventListener("click", () => {
    searchDrawer.classList.remove("open");
  });
  
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      searchResultsArea.innerHTML = `<p class="search-status">Введіть слово для пошуку (наприклад: лате, чизкейк, лаванда або регдол).</p>`;
      return;
    }
  
    const matches = getAllCatalogItems().filter(item => {
      const haystack = [
        item.name,
        item.desc,
        item.categoryLabel,
        item.breed || "",
        ...(item.details || [])
      ].join(" ").toLowerCase();
      return haystack.includes(query);
    });
  
    if (!matches.length) {
      searchResultsArea.innerHTML = `<p class="search-status">За запитом «${searchInput.value}» нічого не знайдено.</p>`;
      return;
    }
  
    searchResultsArea.innerHTML = `
      <p class="search-status">Знайдено позицій: ${matches.length}</p>
      <div class="search-results-grid" id="searchGrid"></div>
    `;
  
    const grid = document.getElementById("searchGrid");
    matches.forEach(item => {
      const card = document.createElement("div");
      card.className = "search-result-card";
      const extra = item.isCat
        ? (item.breed ? item.breed : "Котик")
        : `${item.price} грн`;
      card.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="search-result-info">
          <h4>${item.name}</h4>
          <span>${item.categoryLabel} • ${extra}</span>
        </div>
      `;
      card.addEventListener("click", () => {
        openDetailModal(item);
      });
      grid.appendChild(card);
    });
  });
  
  function addToCart(id) {
    const item = getAllCatalogItems().find(i => i.id === id);
    if (!item || item.isCat) return;
  
    checkoutMessage.textContent = "";
    const existing = cart.find(c => c.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        img: item.img,
        categoryLabel: item.categoryLabel,
        qty: 1
      });
    }
    updateCartUI();
  }
  
  function changeQty(id, delta) {
    const entry = cart.find(c => c.id === id);
    if (!entry) return;
    entry.qty += delta;
    if (entry.qty <= 0) {
      cart = cart.filter(c => c.id !== id);
    }
    updateCartUI();
  }
  
  function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    updateCartUI();
  }
  
  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  
    cartBadge.textContent = totalCount;
    cartTotalAmount.textContent = `${totalPrice} грн`;
  
    if (!cart.length) {
      cartItemsContainer.innerHTML = `<p class="cart-empty">Кошик порожній. Оберіть каву або десерт із меню.</p>`;
      return;
    }
  
    cartItemsContainer.innerHTML = "";
    cart.forEach(item => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-meta">${item.categoryLabel} • ${item.price} грн за шт.</div>
          <div class="cart-item-controls">
            <button type="button" class="qty-btn" data-dec="${item.id}">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-inc="${item.id}">+</button>
            <button type="button" class="remove-item-btn" data-del="${item.id}">Видалити</button>
          </div>
        </div>
      `;
  
      row.querySelector("[data-dec]").addEventListener("click", () => changeQty(item.id, -1));
      row.querySelector("[data-inc]").addEventListener("click", () => changeQty(item.id, 1));
      row.querySelector("[data-del]").addEventListener("click", () => removeFromCart(item.id));
      cartItemsContainer.appendChild(row);
    });
  }
  
  function openCart() {
    cartDrawer.classList.add("open");
    cartBackdrop.classList.add("open");
  }
  
  function closeCart() {
    cartDrawer.classList.remove("open");
    cartBackdrop.classList.remove("open");
  }
  
  cartToggleBtn.addEventListener("click", openCart);
  cartCloseBtn.addEventListener("click", closeCart);
  cartBackdrop.addEventListener("click", closeCart);
  
  checkoutBtn.addEventListener("click", () => {
    if (!cart.length) {
      checkoutMessage.style.color = "#b41f46";
      checkoutMessage.textContent = "Додайте хоча б одну позицію перед оплатою.";
      return;
    }
    const sum = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    cart = [];
    updateCartUI();
    checkoutMessage.style.color = "#2e7d32";
    checkoutMessage.textContent = `Замовлення на суму ${sum} грн успішно оформлено! Муррр`;
  });
  
  window.addEventListener("resize", renderCarousels);
  
  renderCarousels();
  updateCartUI();