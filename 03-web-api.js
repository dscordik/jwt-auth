import { Logger } from '../utils/logger.js';
import axios from 'axios';

/**
 * Демонстрация Web API и асинхронных запросов
 * Показывает, как работают HTTP запросы с Event Loop
 */

Logger.separator('ДЕМОНСТРАЦИЯ WEB API И АСИНХРОННЫХ ЗАПРОСОВ');

// Пример 1: Базовый fetch
Logger.section('Пример 1: Базовый fetch');

Logger.log('1. Начало', 'sync');

fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => {
    Logger.log('2. Получен ответ', 'api');
    return response.json();
  })
  .then(data => {
    Logger.log(`3. Данные обработаны: ${data.title}`, 'api');
  })
  .catch(error => {
    Logger.error(`Ошибка: ${error.message}`);
  });

Logger.log('4. Код после fetch', 'sync');
Logger.info('Порядок: 1, 4, 2, 3');

// Ждём выполнения запроса
setTimeout(async () => {
  Logger.separator();

  // Пример 2: Последовательные запросы
  Logger.section('Пример 2: Последовательные запросы');

  try {
    Logger.log('1. Запрос пользователя 1', 'sync');

    const userResponse = await fetch('https://jsonplaceholder.typicode.com/users/1');
    const user = await userResponse.json();
    Logger.log(`2. Пользователь получен: ${user.name}`, 'api');

    const postsResponse = await fetch('https://jsonplaceholder.typicode.com/posts?userId=1');
    const posts = await postsResponse.json();
    Logger.log(`3. Посты получены: ${posts.length} шт.`, 'api');

    Logger.log('4. Все данные готовы', 'api');
  } catch (error) {
    Logger.error(`Ошибка: ${error.message}`);
  }

  setTimeout(() => {
    Logger.separator();

    // Пример 3: Параллельные запросы
    Logger.section('Пример 3: Параллельные запросы');

    Logger.log('1. Начало параллельных запросов', 'sync');

    const promises = [1, 2, 3].map(userId =>
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
        .then(res => res.json())
        .then(user => {
          Logger.log(`2. Пользователь ${userId} получен: ${user.name}`, 'api');
          return user;
        })
    );

    Promise.all(promises).then(users => {
      Logger.log(`3. Все пользователи получены: ${users.length}`, 'api');
    });

    setTimeout(() => {
      Logger.separator();

      // Пример 4: Комбинация микро- и макрозадач с API
      Logger.section('Пример 4: Микро + Макро + API');

      Logger.log('1. Синхронный код', 'sync');

      setTimeout(async () => {
        Logger.log('2. Внутри setTimeout (макрозадача)', 'macro');

        try {
          const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
          const data = await response.json();
          Logger.log(`3. Данные из API: ${data.title}`, 'api');

          Promise.resolve().then(() => {
            Logger.log('4. Микрозадача после API запроса', 'micro');
          });
        } catch (error) {
          Logger.error(`Ошибка: ${error.message}`);
        }
      }, 0);

      Promise.resolve().then(async () => {
        Logger.log('5. Внутри Promise (микрозадача)', 'micro');

        try {
          const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
          const user = await response.json();
          Logger.log(`6. Пользователь из API: ${user.name}`, 'api');
        } catch (error) {
          Logger.error(`Ошибка: ${error.message}`);
        }
      });

      Logger.log('7. Синхронный код', 'sync');
      Logger.info('Порядок: 1, 7, 5, 6, 2, 3, 4');

      setTimeout(() => {
        Logger.separator();

        // Пример 5: Использование axios
        Logger.section('Пример 5: Использование axios');

        Logger.log('1. Начало запроса через axios', 'sync');

        axios.get('https://jsonplaceholder.typicode.com/posts/1')
          .then(response => {
            Logger.log(`2. Данные получены: ${response.data.title}`, 'api');
          })
          .catch(error => {
            Logger.error(`Ошибка: ${error.message}`);
          });

        Logger.log('3. Код после axios запроса', 'sync');

        setTimeout(() => {
          Logger.separator();

          // Пример 6: Разные тестовые API
          Logger.section('Пример 6: Разные тестовые API');

          async function testDifferentAPIs() {
            try {
              // JSONPlaceholder
              const post = await fetch('https://jsonplaceholder.typicode.com/posts/1')
                .then(res => res.json());
              Logger.log(`JSONPlaceholder: ${post.title}`, 'api');

              // HTTPBin
              const httpbin = await fetch('https://httpbin.org/json')
                .then(res => res.json());
              Logger.log(`HTTPBin: ${JSON.stringify(httpbin).substring(0, 50)}...`, 'api');

              // ReqRes
              const user = await fetch('https://reqres.in/api/users/1')
                .then(res => res.json());
              Logger.log(`ReqRes: ${user.data.first_name} ${user.data.last_name}`, 'api');
            } catch (error) {
              Logger.error(`Ошибка: ${error.message}`);
            }
          }

          testDifferentAPIs();

          setTimeout(() => {
            Logger.separator();
          }, 2000);
        }, 100);
      }, 100);
    }, 2000);
  }, 2000);
}, 2000);










