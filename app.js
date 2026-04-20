const poster = (path) => `https://image.tmdb.org/t/p/w500${path}`;

function fallbackPoster(title) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="500" height="750" viewBox="0 0 500 750">
      <rect width="500" height="750" fill="#17140f"/>
      <rect x="28" y="28" width="444" height="694" rx="24" fill="#241f14" stroke="#f7d36b" stroke-width="4"/>
      <text x="250" y="350" fill="#fff1c2" font-size="42" font-family="Arial, sans-serif" font-weight="700" text-anchor="middle">KinoRoom</text>
      <text x="250" y="412" fill="#f7d36b" font-size="28" font-family="Arial, sans-serif" font-weight="700" text-anchor="middle">Постер</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const catalogRows = [
  ["avengers-endgame", "Мстители: Финал", 2019, 181, 8.4, "Энтони и Джо Руссо", "Marvel,Боевик,Фантастика", "/or06FN3Dka5tukK1e9sl16pB3iy.jpg", "classic"],
  ["avengers-infinity-war", "Мстители: Война бесконечности", 2018, 149, 8.4, "Энтони и Джо Руссо", "Marvel,Боевик,Фантастика", "/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg", "classic"],
  ["iron-man", "Железный человек", 2008, 126, 7.9, "Джон Фавро", "Marvel,Боевик,Фантастика", "/78lPtwv72eTNqFW9COBYI0dWDJa.jpg", "classic"],
  ["iron-man-2", "Железный человек 2", 2010, 124, 6.9, "Джон Фавро", "Marvel,Боевик,Фантастика", "/6WBeq4fCfn7AN0o21W9qNcRF2l9.jpg", "bright"],
  ["iron-man-3", "Железный человек 3", 2013, 130, 7.1, "Шейн Блэк", "Marvel,Боевик,Фантастика", "/qhPtAc1TKbMPqNvcdXSOn9Bn7hZ.jpg", "bright"],
  ["thor", "Тор", 2011, 115, 7.0, "Кеннет Брана", "Marvel,Фэнтези,Боевик", "/prSfAi1xGrhLQNxVSUFh61xQ4Qy.jpg", "bright"],
  ["thor-ragnarok", "Тор: Рагнарек", 2017, 130, 7.9, "Тайка Вайтити", "Marvel,Комедия,Боевик", "/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg", "bright"],
  ["captain-america-first", "Первый мститель", 2011, 124, 6.9, "Джо Джонстон", "Marvel,Боевик,Приключения", "/vSNxAJTlD0r02V9sPYpOjqDZXUK.jpg", "bright"],
  ["captain-america-winter", "Первый мститель: Другая война", 2014, 136, 7.8, "Энтони и Джо Руссо", "Marvel,Боевик,Триллер", "/tVFRpFw3xTedgPGqxW0AOI8Qhh0.jpg", "classic"],
  ["civil-war", "Первый мститель: Противостояние", 2016, 147, 7.8, "Энтони и Джо Руссо", "Marvel,Боевик,Драма", "/rAGiXaUfPzY7CDEyNKUofk3Kw2e.jpg", "classic"],
  ["avengers", "Мстители", 2012, 143, 8.0, "Джосс Уидон", "Marvel,Боевик,Фантастика", "/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg", "classic"],
  ["age-of-ultron", "Мстители: Эра Альтрона", 2015, 141, 7.3, "Джосс Уидон", "Marvel,Боевик,Фантастика", "/4ssDuvEDkSArWEdyBl2X5EHvYKU.jpg", "bright"],
  ["guardians", "Стражи Галактики", 2014, 121, 8.0, "Джеймс Ганн", "Marvel,Комедия,Фантастика", "/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg", "bright,classic"],
  ["guardians-2", "Стражи Галактики. Часть 2", 2017, 136, 7.6, "Джеймс Ганн", "Marvel,Комедия,Фантастика", "/y4MBh0EjBlMuOzv9axM4qJlmhzz.jpg", "bright"],
  ["guardians-3", "Стражи Галактики. Часть 3", 2023, 150, 7.9, "Джеймс Ганн", "Marvel,Комедия,Фантастика", "/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg", "bright"],
  ["doctor-strange", "Доктор Стрэндж", 2016, 115, 7.5, "Скотт Дерриксон", "Marvel,Фэнтези,Боевик", "/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg", "bright"],
  ["multiverse", "Доктор Стрэндж: Мультивселенная безумия", 2022, 126, 6.9, "Сэм Рэйми", "Marvel,Фэнтези,Боевик", "/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg", "evening"],
  ["black-panther", "Черная пантера", 2018, 134, 7.3, "Райан Куглер", "Marvel,Боевик,Фантастика", "/uxzzxijgPIY7slzFvMotPv8wjKA.jpg", "classic"],
  ["wakanda-forever", "Черная пантера: Ваканда навеки", 2022, 161, 6.7, "Райан Куглер", "Marvel,Боевик,Драма", "/sv1xJUazXeYqALzczSZ3O6nkH75.jpg", "evening"],
  ["spider-homecoming", "Человек-паук: Возвращение домой", 2017, 133, 7.4, "Джон Уоттс", "Marvel,Боевик,Приключения", "/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg", "bright"],
  ["spider-far", "Человек-паук: Вдали от дома", 2019, 129, 7.4, "Джон Уоттс", "Marvel,Боевик,Приключения", "/4q2NNj4S5dG2RLF9CpXsej7yXl.jpg", "bright"],
  ["spider-no-way", "Человек-паук: Нет пути домой", 2021, 148, 8.2, "Джон Уоттс", "Marvel,Боевик,Приключения", "/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg", "classic"],
  ["ant-man", "Человек-муравей", 2015, 117, 7.3, "Пейтон Рид", "Marvel,Комедия,Боевик", "/rQRnQfUl3kfp78nCWq8Ks04vnq1.jpg", "bright"],
  ["captain-marvel", "Капитан Марвел", 2019, 124, 6.8, "Анна Боден, Райан Флек", "Marvel,Боевик,Фантастика", "/AtsgWhDnHTq68L0lLsUrCnM7TjG.jpg", "bright"],
  ["shang-chi", "Шан-Чи и легенда десяти колец", 2021, 132, 7.4, "Дестин Дэниел Креттон", "Marvel,Боевик,Фэнтези", "/1BIoJGKbXjdFDAqUEiA2VHqkK1Z.jpg", "bright"],
  ["eternals", "Вечные", 2021, 156, 6.3, "Хлоя Чжао", "Marvel,Фантастика,Драма", "/lFByFSLV5WDJEv3KabbdAF959F2.jpg", "evening"],
  ["deadpool", "Дэдпул", 2016, 108, 8.0, "Тим Миллер", "Marvel,Комедия,Боевик", "/3E53WEZJqP6aM84D8CckXx4pIHw.jpg", "bright,classic"],
  ["deadpool-wolverine", "Дэдпул и Росомаха", 2024, 128, 7.6, "Шон Леви", "Marvel,Комедия,Боевик", "/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg", "bright"],
  ["logan", "Логан", 2017, 137, 8.1, "Джеймс Мэнголд", "Marvel,Драма,Боевик", "/fnbjcRDYn6YviCcePDnGdyAkYsB.jpg", "classic"],
  ["dark-knight", "Темный рыцарь", 2008, 152, 9.0, "Кристофер Нолан", "DC,Боевик,Драма", "/qJ2tW6WMUDux911r6m7haRef0WH.jpg", "classic"],
  ["batman-begins", "Бэтмен: Начало", 2005, 140, 8.2, "Кристофер Нолан", "DC,Боевик,Драма", "/4MpN4kIEqUjW8OPtOQJXlTdHiJV.jpg", "classic"],
  ["dark-knight-rises", "Темный рыцарь: Возрождение легенды", 2012, 165, 8.4, "Кристофер Нолан", "DC,Боевик,Драма", "/hr0L2aueqlP2BYUblTTjmtn0hw4.jpg", "classic"],
  ["man-of-steel", "Человек из стали", 2013, 143, 7.1, "Зак Снайдер", "DC,Боевик,Фантастика", "/dksTL9NXc3GqPBRHYHcy1aIwjS.jpg", "bright"],
  ["batman-v-superman", "Бэтмен против Супермена", 2016, 151, 6.5, "Зак Снайдер", "DC,Боевик,Драма", "/5UsK3grJvtQrtzEgqNlDljJW96w.jpg", "evening"],
  ["wonder-woman", "Чудо-женщина", 2017, 141, 7.4, "Пэтти Дженкинс", "DC,Боевик,Фэнтези", "/imekS7f1OuHyUP2LAiTEM0zBzUz.jpg", "bright"],
  ["justice-league", "Лига справедливости", 2017, 120, 6.1, "Зак Снайдер", "DC,Боевик,Фантастика", "/eifGNCSDuxJeS1loAXil5bIGgvC.jpg", "bright"],
  ["aquaman", "Аквамен", 2018, 143, 6.8, "Джеймс Ван", "DC,Боевик,Фэнтези", "/xLPffWMhMj1l50ND3KchMjYoKmE.jpg", "bright"],
  ["shazam", "Шазам!", 2019, 132, 7.0, "Дэвид Ф. Сандберг", "DC,Комедия,Боевик", "/xnopI5Xtky18MPhK40cZAGAOVeV.jpg", "bright"],
  ["joker", "Джокер", 2019, 122, 8.4, "Тодд Филлипс", "DC,Драма,Триллер", "/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg", "classic"],
  ["the-batman", "Бэтмен", 2022, 176, 7.8, "Мэтт Ривз", "DC,Детектив,Драма", "/74xTEgt7R36Fpooo50r9T25onhq.jpg", "evening"],
  ["suicide-squad", "Отряд самоубийц: Миссия навылет", 2021, 132, 7.2, "Джеймс Ганн", "DC,Комедия,Боевик", "/kb4s0ML0iVZlG6wAKbbs9NAm6X.jpg", "bright"],
  ["watchmen", "Хранители", 2009, 162, 7.6, "Зак Снайдер", "DC,Драма,Фантастика", "/aVURelN3pM56lFM7Dgfs5TixcIf.jpg", "evening"],
  ["flash", "Флэш", 2023, 144, 6.7, "Энди Мускетти", "DC,Боевик,Фантастика", "/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg", "bright"],
  ["blue-beetle", "Синий Жук", 2023, 127, 6.7, "Анхель Мануэль Сото", "DC,Боевик,Фантастика", "/mXLOHHc1Zeuwsl4xYKjKh2280oL.jpg", "bright"],
  ["peacemaker", "Миротворец", 2022, 46, 8.3, "Джеймс Ганн", "DC,Комедия,Сериал", "/hE3LRZAY84fG19a18pzpkZERjTE.jpg", "bright"],
  ["hp-1", "Гарри Поттер и философский камень", 2001, 152, 7.6, "Крис Коламбус", "Гарри Поттер,Фэнтези,Приключения", "/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg", "bright,classic"],
  ["hp-2", "Гарри Поттер и Тайная комната", 2002, 161, 7.4, "Крис Коламбус", "Гарри Поттер,Фэнтези,Приключения", "/sdEOH0992YZ0QSxgXNIGLq1ToUi.jpg", "bright"],
  ["hp-3", "Гарри Поттер и узник Азкабана", 2004, 142, 7.9, "Альфонсо Куарон", "Гарри Поттер,Фэнтези,Приключения", "/aWxwnYoe8p2d2fcxOqtvAtJ72Rw.jpg", "classic"],
  ["hp-4", "Гарри Поттер и Кубок огня", 2005, 157, 7.7, "Майк Ньюэлл", "Гарри Поттер,Фэнтези,Приключения", "/fECBtHlr0RB3foNHDiCBXeg9Bv9.jpg", "bright"],
  ["hp-5", "Гарри Поттер и Орден Феникса", 2007, 138, 7.5, "Дэвид Йейтс", "Гарри Поттер,Фэнтези,Приключения", "/5aOyriWkPec0zUDxmHFP9qMmBaj.jpg", "evening"],
  ["hp-6", "Гарри Поттер и Принц-полукровка", 2009, 153, 7.6, "Дэвид Йейтс", "Гарри Поттер,Фэнтези,Драма", "/z7uo9zmQdQwU5ZJHFpv2Upl30i1.jpg", "evening"],
  ["hp-7", "Гарри Поттер и Дары Смерти: Часть 1", 2010, 146, 7.7, "Дэвид Йейтс", "Гарри Поттер,Фэнтези,Драма", "/iGoXIpQb7Pot00EEdwpwPajheZ5.jpg", "evening"],
  ["hp-8", "Гарри Поттер и Дары Смерти: Часть 2", 2011, 130, 8.1, "Дэвид Йейтс", "Гарри Поттер,Фэнтези,Приключения", "/c54HpQmuwXjHq2C9wmoACjxoom3.jpg", "classic"],
  ["fantastic-beasts", "Фантастические твари и где они обитают", 2016, 133, 7.2, "Дэвид Йейтс", "Гарри Поттер,Фэнтези,Приключения", "/fLsaFKExQt05yqjoAvKsmOMYvJR.jpg", "bright"],
  ["fantastic-beasts-2", "Фантастические твари: Преступления Грин-де-Вальда", 2018, 134, 6.5, "Дэвид Йейтс", "Гарри Поттер,Фэнтези,Приключения", "/fMMrl8fD9gRCFJvsx0SuFwkEOop.jpg", "evening"],
  ["fantastic-beasts-3", "Фантастические твари: Тайны Дамблдора", 2022, 142, 6.2, "Дэвид Йейтс", "Гарри Поттер,Фэнтези,Приключения", "/jrgifaYeUtTnaH7NF5Drkgjg2MB.jpg", "evening"],
  ["game-of-thrones", "Игра престолов", 2011, 57, 9.2, "Дэвид Бениофф, Д. Б. Уайсс", "Игра престолов,Фэнтези,Сериал,Драма", "/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg", "classic"],
  ["house-of-dragon", "Дом Дракона", 2022, 60, 8.4, "Райан Кондал", "Игра престолов,Фэнтези,Сериал,Драма", "/z2yahl2uefxDCl0nogcRBstwruJ.jpg", "classic"],
  ["the-boys", "Пацаны", 2019, 60, 8.7, "Эрик Крипке", "Пацаны,Сериал,Боевик,Комедия", "/stTEycfG9928HYGEISBFaG1ngjM.jpg", "classic"],
  ["gen-v", "Поколение V", 2023, 50, 7.7, "Крейг Розенберг", "Пацаны,Сериал,Боевик,Комедия", "/uuot1N5AgZ7xRCKgm4ZCwOhgIJu.jpg", "bright"],
  ["lotr-1", "Властелин колец: Братство кольца", 2001, 178, 8.9, "Питер Джексон", "Фэнтези,Приключения,Властелин колец", "/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg", "classic"],
  ["lotr-2", "Властелин колец: Две крепости", 2002, 179, 8.8, "Питер Джексон", "Фэнтези,Приключения,Властелин колец", "/5VTN0pR8gcqV3EPUHHfMGnJYN9L.jpg", "classic"],
  ["lotr-3", "Властелин колец: Возвращение короля", 2003, 201, 9.0, "Питер Джексон", "Фэнтези,Приключения,Властелин колец", "/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg", "classic"],
  ["hobbit-1", "Хоббит: Нежданное путешествие", 2012, 169, 7.8, "Питер Джексон", "Фэнтези,Приключения,Властелин колец", "/yHA9Fc37VmpUA5UncTxxo3rTGVA.jpg", "bright"],
  ["hobbit-2", "Хоббит: Пустошь Смауга", 2013, 161, 7.8, "Питер Джексон", "Фэнтези,Приключения,Властелин колец", "/xQYiXsheRCDBA39DOrmaw1aSpbk.jpg", "bright"],
  ["hobbit-3", "Хоббит: Битва пяти воинств", 2014, 144, 7.4, "Питер Джексон", "Фэнтези,Приключения,Властелин колец", "/xT98tLqatZPQApyRmlPL12LtiWp.jpg", "bright"],
  ["star-wars-4", "Звездные войны: Новая надежда", 1977, 121, 8.6, "Джордж Лукас", "Star Wars,Фантастика,Приключения", "/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg", "classic"],
  ["star-wars-5", "Звездные войны: Империя наносит ответный удар", 1980, 124, 8.7, "Ирвин Кершнер", "Star Wars,Фантастика,Приключения", "/2l05cFWJacyIsTpsqSgH0wQXe4V.jpg", "classic"],
  ["star-wars-6", "Звездные войны: Возвращение джедая", 1983, 131, 8.3, "Ричард Маркуанд", "Star Wars,Фантастика,Приключения", "/jQYlydvHm3kUix1f8prMucrplhm.jpg", "classic"],
  ["star-wars-1", "Звездные войны: Скрытая угроза", 1999, 136, 6.5, "Джордж Лукас", "Star Wars,Фантастика,Приключения", "/6wkfovpn7Eq8dYNKaG5PY3q2oq6.jpg", "bright"],
  ["star-wars-2", "Звездные войны: Атака клонов", 2002, 142, 6.6, "Джордж Лукас", "Star Wars,Фантастика,Приключения", "/oZNPzxqM2s5DyVWab09NTQScDQt.jpg", "bright"],
  ["star-wars-3", "Звездные войны: Месть ситхов", 2005, 140, 7.6, "Джордж Лукас", "Star Wars,Фантастика,Приключения", "/xfSAoBEm9MNBjmlNcDYLvLSMlnq.jpg", "classic"],
  ["force-awakens", "Звездные войны: Пробуждение силы", 2015, 138, 7.8, "Джей Джей Абрамс", "Star Wars,Фантастика,Приключения", "/wqnLdwVXoBjKibFRR5U3y0aDUhs.jpg", "bright"],
  ["last-jedi", "Звездные войны: Последние джедаи", 2017, 152, 6.9, "Райан Джонсон", "Star Wars,Фантастика,Приключения", "/kOVEVeg59E0wsnXmF9nrh6OmWII.jpg", "evening"],
  ["rise-skywalker", "Звездные войны: Скайуокер. Восход", 2019, 142, 6.5, "Джей Джей Абрамс", "Star Wars,Фантастика,Приключения", "/db32LaOibwEliAmSL2jjDF6oDdj.jpg", "bright"],
  ["rogue-one", "Изгой-один: Звездные войны. Истории", 2016, 134, 7.8, "Гарет Эдвардс", "Star Wars,Фантастика,Боевик", "/i0yw1mFbB7sNGHCs7EXZPzFkdA1.jpg", "classic"],
  ["mandalorian", "Мандалорец", 2019, 40, 8.6, "Джон Фавро", "Star Wars,Сериал,Фантастика", "/eU1i6eHXlzMOlEq0ku1Rzq7Y4wA.jpg", "classic"],
  ["andor", "Андор", 2022, 50, 8.4, "Тони Гилрой", "Star Wars,Сериал,Триллер", "/khZqmwHQicTYoS7Flreb9EddFZC.jpg", "classic"],
  ["breaking-bad", "Во все тяжкие", 2008, 49, 9.5, "Винс Гиллиган", "Сериал,Драма,Криминал", "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg", "classic"],
  ["better-call-saul", "Лучше звоните Солу", 2015, 46, 9.0, "Винс Гиллиган, Питер Гулд", "Сериал,Драма,Криминал", "/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg", "classic"],
  ["stranger-things", "Очень странные дела", 2016, 50, 8.7, "Братья Даффер", "Сериал,Фантастика,Ужасы", "/49WJfeN0moxb9IPfGn8AIqMGskD.jpg", "classic"],
  ["witcher", "Ведьмак", 2019, 60, 8.0, "Лорен Шмидт Хиссрич", "Сериал,Фэнтези,Приключения", "/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg", "evening"],
  ["last-of-us", "Одни из нас", 2023, 55, 8.7, "Крейг Мейзин, Нил Дракманн", "Сериал,Драма,Фантастика", "/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg", "classic"],
  ["wednesday", "Уэнсдэй", 2022, 45, 8.1, "Альфред Гоф, Майлз Миллар", "Сериал,Комедия,Фэнтези", "/9PFonBhy4cQy7Jz20NpMygczOkv.jpg", "bright"],
  ["loki", "Локи", 2021, 50, 8.2, "Майкл Уолдрон", "Marvel,Сериал,Фантастика", "/voHUmluYmKyleFkTu3lOXQG702u.jpg", "classic"],
  ["wandavision", "Ванда/Вижн", 2021, 35, 7.9, "Жак Шеффер", "Marvel,Сериал,Драма", "/glKDfE6btIRcVB5zrjspRIs4r52.jpg", "evening"],
  ["arcane", "Аркейн", 2021, 41, 9.0, "Кристиан Линке, Алекс Йи", "Сериал,Анимация,Фэнтези", "/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg", "classic"],
  ["sherlock", "Шерлок", 2010, 88, 9.1, "Стивен Моффат, Марк Гэтисс", "Сериал,Детектив,Драма", "/7WTsnHkbA0FaG6R9twfFde0I9hl.jpg", "classic"],
  ["chernobyl", "Чернобыль", 2019, 60, 9.3, "Крейг Мейзин", "Сериал,Драма,История", "/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg", "classic"],
  ["true-detective", "Настоящий детектив", 2014, 60, 8.9, "Ник Пиццолатто", "Сериал,Детектив,Криминал", "/cuV2O5ZyDLHSOWzg3nLVljp1ubw.jpg", "classic"],
  ["walking-dead", "Ходячие мертвецы", 2010, 45, 8.1, "Фрэнк Дарабонт", "Сериал,Ужасы,Драма", "/xf9wuDcqlUPWABZNeDKPbZUjWx0.jpg", "evening"],
  ["supernatural", "Сверхъестественное", 2005, 44, 8.4, "Эрик Крипке", "Сериал,Фэнтези,Ужасы", "/KoYWXbnYuS3b0GyQPkbuexlVK9.jpg", "classic"],
  ["inception", "Начало", 2010, 148, 8.8, "Кристофер Нолан", "Фантастика,Триллер,Драма", "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg", "classic"],
  ["interstellar", "Интерстеллар", 2014, 169, 8.7, "Кристофер Нолан", "Фантастика,Драма,Приключения", "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", "classic"],
  ["matrix", "Матрица", 1999, 136, 8.7, "Лана и Лилли Вачовски", "Фантастика,Боевик", "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg", "classic"],
  ["dune", "Дюна", 2021, 155, 8.0, "Дени Вильнев", "Фантастика,Приключения,Драма", "/d5NXSklXo0qyIYkgV94XAgMIckC.jpg", "classic"],
  ["dune-two", "Дюна: Часть вторая", 2024, 166, 8.5, "Дени Вильнев", "Фантастика,Приключения,Драма", "/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", "classic"],
  ["oppenheimer", "Оппенгеймер", 2023, 180, 8.3, "Кристофер Нолан", "Драма,История,Триллер", "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg", "classic"],
  ["barbie", "Барби", 2023, 114, 6.8, "Грета Гервиг", "Комедия,Приключения", "/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg", "bright"],
  ["john-wick-4", "Джон Уик 4", 2023, 169, 7.7, "Чад Стахелски", "Боевик,Триллер", "/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg", "bright"],
  ["top-gun-maverick", "Топ Ган: Мэверик", 2022, 131, 8.2, "Джозеф Косински", "Боевик,Драма", "/62HCnUTziyWcpDaBO2i1DX17ljH.jpg", "classic"],
  ["avatar", "Аватар", 2009, 162, 7.9, "Джеймс Кэмерон", "Фантастика,Приключения", "/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg", "classic"],
  ["avatar-way-water", "Аватар: Путь воды", 2022, 192, 7.6, "Джеймс Кэмерон", "Фантастика,Приключения", "/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg", "bright"],
  ["titanic", "Титаник", 1997, 194, 7.9, "Джеймс Кэмерон", "Драма,Романтика", "/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg", "classic"],
  ["fight-club", "Бойцовский клуб", 1999, 139, 8.8, "Дэвид Финчер", "Драма,Триллер", "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg", "classic"],
  ["pulp-fiction", "Криминальное чтиво", 1994, 154, 8.9, "Квентин Тарантино", "Криминал,Драма", "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg", "classic"],
  ["shawshank", "Побег из Шоушенка", 1994, 142, 9.3, "Фрэнк Дарабонт", "Драма,Криминал", "/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg", "classic"],
  ["godfather", "Крестный отец", 1972, 175, 9.2, "Фрэнсис Форд Коппола", "Криминал,Драма", "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg", "classic"],
  ["parasite", "Паразиты", 2019, 132, 8.5, "Пон Чжун Хо", "Триллер,Драма", "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg", "classic"],
  ["lalaland", "Ла-Ла Ленд", 2016, 128, 8.0, "Дэмьен Шазелл", "Мюзикл,Романтика", "/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg", "bright,classic"],
];

const movies = catalogRows.map(([id, title, year, duration, rating, director, genres, posterPath, mood, videoUrl = ""]) => ({
  id,
  title,
  year,
  duration,
  rating,
  director,
  genres: genres.split(","),
  mood: mood.split(",").filter(Boolean),
  image: poster(posterPath),
  fallbackImage: fallbackPoster(title),
  videoUrl,
  description: `${title} - популярный проект для каталога KinoRoom. Жанры: ${genres.replaceAll(",", ", ")}.`,
}));

const featuredIds = [
  "breaking-bad",
  "chernobyl",
  "shawshank",
  "game-of-thrones",
  "godfather",
  "dark-knight",
  "lotr-3",
  "arcane",
  "the-boys",
  "hp-8",
];

const heroMovies = featuredIds
  .map((id) => movies.find((movie) => movie.id === id))
  .filter(Boolean);

const searchInput = document.querySelector("#searchInput");
const genreMenuButton = document.querySelector("#genreMenuButton");
const closeGenreMenu = document.querySelector("#closeGenreMenu");
const genreDrawer = document.querySelector("#genreDrawer");
const drawerBackdrop = document.querySelector("#drawerBackdrop");
const genreList = document.querySelector("#genreList");
const movieGrid = document.querySelector("#movieGrid");
const pagination = document.querySelector("#pagination");
const watchlistGrid = document.querySelector("#watchlistGrid");
const movieCount = document.querySelector("#movieCount");
const averageRating = document.querySelector("#averageRating");
const favoriteCount = document.querySelector("#favoriteCount");
const resultText = document.querySelector("#resultText");
const clearFavorites = document.querySelector("#clearFavorites");
const featuredButton = document.querySelector("#featuredButton");
const spotlightImage = document.querySelector("#spotlightImage");
const spotlightPoster = document.querySelector("#spotlightPoster");
const spotlightTitle = document.querySelector("#spotlightTitle");
const spotlightText = document.querySelector("#spotlightText");
const spotlight = document.querySelector(".spotlight");
const movieDialog = document.querySelector("#movieDialog");
const dialogContent = document.querySelector("#dialogContent");
const closeDialog = document.querySelector("#closeDialog");
const playerDialog = document.querySelector("#playerDialog");
const playerContent = document.querySelector("#playerContent");
const closePlayer = document.querySelector("#closePlayer");

let activeCollection = "";
let activeGenre = "all";
let currentHeroIndex = 0;
let heroTimer = 0;
let currentPage = 1;
const moviesPerPage = 24;
let favorites = JSON.parse(localStorage.getItem("kinoroom-favorites") || "[]");

function init() {
  fillGenres();
  bindEvents();
  updateSpotlight(heroMovies[currentHeroIndex]);
  startHeroRotation();
  render();
}

function fillGenres() {
  const genres = [...new Set(movies.flatMap((movie) => movie.genres))].sort((a, b) =>
    a.localeCompare(b, "ru"),
  );
  const allGenres = ["all", ...genres];

  genreList.append(...allGenres.map(createGenreButton));
}

function createGenreButton(genre) {
  const count = genre === "all" ? movies.length : movies.filter((movie) => movie.genres.includes(genre)).length;
  const button = document.createElement("button");

  button.className = "genre-choice";
  button.type = "button";
  button.dataset.genre = genre;
  button.innerHTML = `
    <span>${genre === "all" ? "Все жанры" : genre}</span>
    <small>${count}</small>
  `;

  button.addEventListener("click", () => {
    activeGenre = genre;
    activeCollection = "";
    currentPage = 1;
    closeDrawer();
    render();
    document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
  });

  return button;
}

function bindEvents() {
  searchInput.addEventListener("input", () => {
    activeCollection = "";
    currentPage = 1;
    render();
  });

  genreMenuButton.addEventListener("click", openDrawer);
  closeGenreMenu.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDrawer();
  });

  clearFavorites.addEventListener("click", () => {
    favorites = [];
    saveFavorites();
    render();
  });

  featuredButton.addEventListener("click", () => openMovie(heroMovies[currentHeroIndex].id));
  closeDialog.addEventListener("click", () => movieDialog.close());
  movieDialog.addEventListener("click", (event) => {
    if (event.target === movieDialog) movieDialog.close();
  });
  closePlayer.addEventListener("click", closePlayerDialog);
  playerDialog.addEventListener("click", (event) => {
    if (event.target === playerDialog) closePlayerDialog();
  });

  document.querySelectorAll(".collection").forEach((button) => {
    button.addEventListener("click", () => {
      activeCollection = button.dataset.collection;
      searchInput.value = "";
      activeGenre = "all";
      currentPage = 1;
      document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
      render();
    });
  });
}

function openDrawer() {
  genreDrawer.classList.add("open");
  drawerBackdrop.classList.add("open");
  genreMenuButton.setAttribute("aria-expanded", "true");
}

function closeDrawer() {
  genreDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
  genreMenuButton.setAttribute("aria-expanded", "false");
}

function startHeroRotation() {
  window.clearInterval(heroTimer);
  heroTimer = window.setInterval(() => {
    changeHero(currentHeroIndex + 1, false);
  }, 4200);
}

function changeHero(index, shouldRestartTimer) {
  currentHeroIndex = (index + heroMovies.length) % heroMovies.length;
  updateSpotlight(heroMovies[currentHeroIndex]);

  if (shouldRestartTimer) {
    startHeroRotation();
  }
}

function render() {
  const filteredMovies = getFilteredMovies();
  renderMovies(filteredMovies);
  renderWatchlist();
  renderStats(filteredMovies);
  renderGenreState();
}

function renderGenreState() {
  genreList.querySelectorAll(".genre-choice").forEach((button) => {
    button.classList.toggle("active", button.dataset.genre === activeGenre);
  });
}

function getFilteredMovies() {
  const query = searchInput.value.trim().toLowerCase();

  return movies
    .filter((movie) => {
      const haystack = [
        movie.title,
        movie.director,
        movie.year,
        movie.genres.join(" "),
        movie.description,
      ]
        .join(" ")
        .toLowerCase();

      const matchesQuery = !query || haystack.includes(query);
      const matchesGenre = activeGenre === "all" || movie.genres.includes(activeGenre);
      const matchesCollection = !activeCollection || movie.mood.includes(activeCollection);

      return matchesQuery && matchesGenre && matchesCollection;
    })
    .sort((a, b) => b.rating - a.rating);
}

function renderMovies(items) {
  movieGrid.innerHTML = "";
  pagination.innerHTML = "";

  if (items.length === 0) {
    movieGrid.innerHTML = '<p class="empty">Ничего не нашлось. Попробуй другой жанр или запрос.</p>';
    resultText.textContent = "Нет результатов";
    return;
  }

  const totalPages = Math.max(1, Math.ceil(items.length / moviesPerPage));
  currentPage = Math.min(currentPage, totalPages);

  const start = (currentPage - 1) * moviesPerPage;
  const pageItems = items.slice(start, start + moviesPerPage);

  resultText.textContent = `Найдено: ${items.length} · Страница ${currentPage} из ${totalPages}`;
  movieGrid.append(...pageItems.map(createMovieCard));
  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  if (totalPages <= 1) return;

  const buttons = [
    createPageButton("Назад", currentPage - 1, currentPage === 1),
    ...Array.from({ length: totalPages }, (_, index) => {
      const page = index + 1;
      return createPageButton(String(page), page, false, page === currentPage);
    }),
    createPageButton("Вперед", currentPage + 1, currentPage === totalPages),
  ];

  pagination.append(...buttons);
}

function createPageButton(label, page, isDisabled, isActive = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.disabled = isDisabled;
  button.className = isActive ? "active" : "";

  button.addEventListener("click", () => {
    currentPage = page;
    render();
    document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
  });

  return button;
}

function renderWatchlist() {
  const items = movies.filter((movie) => favorites.includes(movie.id));
  watchlistGrid.innerHTML = "";

  if (items.length === 0) {
    watchlistGrid.innerHTML = '<p class="empty">Здесь появятся фильмы из твоего списка.</p>';
    return;
  }

  watchlistGrid.append(...items.map(createMovieCard));
}

function createMovieCard(movie) {
  const article = document.createElement("article");
  article.className = "movie-card";
  article.tabIndex = 0;
  article.setAttribute("role", "button");
  article.setAttribute("aria-label", `Открыть ${movie.title}`);
  article.innerHTML = `
    <div class="poster-button">
      <img src="${movie.image}" alt="${movie.title}" loading="lazy" data-poster="${movie.id}">
      <span class="rating">${movie.rating.toFixed(1)}</span>
    </div>
    <div class="movie-info">
      <div>
        <h3>${movie.title}</h3>
        <p class="meta">${movie.year} · ${movie.duration} мин · ${movie.director}</p>
      </div>
      <div class="tag-row">
        ${movie.genres.map((genre) => `<span class="tag">${genre}</span>`).join("")}
      </div>
    </div>
  `;

  const posterImage = article.querySelector("[data-poster]");
  posterImage.addEventListener("error", () => {
    posterImage.src = movie.fallbackImage;
  }, { once: true });

  article.addEventListener("click", () => openMovie(movie.id));
  article.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openMovie(movie.id);
    }
  });

  return article;
}

function renderStats(items) {
  const average = movies.reduce((sum, movie) => sum + movie.rating, 0) / movies.length;
  movieCount.textContent = String(items.length);
  averageRating.textContent = average.toFixed(1);
  favoriteCount.textContent = String(favorites.length);
}

function openMovie(id) {
  const movie = movies.find((item) => item.id === id);
  if (!movie) return;

  const heroIndex = heroMovies.findIndex((item) => item.id === id);
  if (heroIndex >= 0) {
    currentHeroIndex = heroIndex;
  }

  updateSpotlight(movie);
  dialogContent.innerHTML = `
    <div class="dialog-layout">
      <img src="${movie.image}" alt="${movie.title}" data-dialog-poster>
      <div class="dialog-copy">
        <p class="eyebrow">${movie.genres.join(" · ")}</p>
        <h2>${movie.title}</h2>
        <p class="meta">${movie.year} · ${movie.duration} мин · ${movie.director} · рейтинг ${movie.rating.toFixed(1)}</p>
        <p class="description">${movie.description}</p>
        <button class="watch-button" type="button" data-dialog-watch="${movie.id}">Смотреть</button>
      </div>
    </div>
  `;

  const dialogPoster = dialogContent.querySelector("[data-dialog-poster]");
  dialogPoster.addEventListener("error", () => {
    dialogPoster.src = movie.fallbackImage;
  }, { once: true });

  dialogContent.querySelector("[data-dialog-watch]").addEventListener("click", () => openPlayer(movie.id));

  if (!movieDialog.open) {
    movieDialog.showModal();
  }
}

function openPlayer(id) {
  const movie = movies.find((item) => item.id === id);
  if (!movie) return;

  playerContent.innerHTML = movie.videoUrl
    ? `
      <div class="player-layout">
        <h2>${movie.title}</h2>
        <video controls autoplay playsinline poster="${movie.image}">
          <source src="${movie.videoUrl}">
          Твой браузер не поддерживает видео.
        </video>
      </div>
    `
    : `
      <div class="player-layout player-empty">
        <h2>${movie.title}</h2>
        <p>Видео для этого фильма еще не подключено.</p>
        <p>Добавь легальную ссылку на файл в поле <code>videoUrl</code> внутри <code>catalogRows</code>.</p>
      </div>
    `;

  if (!playerDialog.open) {
    playerDialog.showModal();
  }
}

function closePlayerDialog() {
  playerDialog.close();
  playerContent.innerHTML = "";
}

function updateSpotlight(movie) {
  spotlight.classList.remove("switching");
  void spotlight.offsetWidth;
  spotlight.classList.add("switching");
  spotlightImage.onerror = () => {
    spotlightImage.onerror = null;
    spotlightImage.src = movie.fallbackImage;
  };
  spotlightPoster.onerror = () => {
    spotlightPoster.onerror = null;
    spotlightPoster.src = movie.fallbackImage;
  };
  spotlightImage.src = movie.image;
  spotlightPoster.src = movie.image;
  spotlightImage.alt = movie.title;
  spotlightPoster.alt = movie.title;
  spotlightTitle.textContent = movie.title;
  spotlightText.textContent = movie.description;

  window.setTimeout(() => {
    spotlight.classList.remove("switching");
  }, 780);
}

function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter((favoriteId) => favoriteId !== id)
    : [...favorites, id];
  saveFavorites();
  render();
}

function saveFavorites() {
  localStorage.setItem("kinoroom-favorites", JSON.stringify(favorites));
}

init();
