# Заняття 2 - Middleware у Express

- Що таке middleware та стек middleware
- Оголошення middlware функції `(req, req, next)`
- Метод `app.use()`
- Middleware обробки помилок з `(err, req, res, next)`
- Middleware для неіснуючих маршрутів
- Middleware із бібліотек:
  - Обробка JSON з `express.json()`
  - [cors](https://www.npmjs.com/package/cors)
  - [helmet](https://www.npmjs.com/package/helmet)
- Змінні оточення
  - [dotenv](https://www.npmjs.com/package/dotenv)
  - Прод та дев повідомлення в error middleware
