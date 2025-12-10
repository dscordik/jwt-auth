import { Logger } from '../utils/logger.js';

/**
 * Полная демонстрация Event Loop
 * Комплексный пример, показывающий работу всех компонентов вместе
 */

Logger.separator('ПОЛНАЯ ДЕМОНСТРАЦИЯ EVENT LOOP');

Logger.section('Демонстрация всех компонентов Event Loop');

Logger.log('1. Синхронный код выполнен', 'sync');

// Макрозадачи
setTimeout(() => {
  Logger.log('2. Макрозадача 1 (setTimeout)', 'macro');
}, 0);

setTimeout(() => {
  Logger.log('3. Макрозадача 2 (setTimeout)', 'macro');
}, 0);

// Микрозадачи
Promise.resolve().then(() => {
  Logger.log('4. Микрозадача 1 (Promise)', 'micro');
});

// API запрос (возвращает Promise = микрозадача)
fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(res => res.json())
  .then(data => {
    Logger.log(`5. API ответ получен: ${data.title}`, 'api');
  })
  .catch(error => {
    Logger.error(`Ошибка API: ${error.message}`);
  });

// Ещё микрозадачи
queueMicrotask(() => {
  Logger.log('6. Микрозадача 2 (queueMicrotask)', 'micro');
});

Promise.resolve().then(() => {
  Logger.log('7. Микрозадача 3 (Promise)', 'micro');
});

Logger.log('8. Конец синхронного кода', 'sync');
Logger.info('Ожидаемый порядок: 1, 8, 4, 6, 7, 5, 2, 3');

// Дополнительная демонстрация
setTimeout(() => {
  Logger.separator();

  Logger.section('Дополнительная демонстрация: Вложенные задачи');

  Logger.log('A. Начало', 'sync');

  setTimeout(() => {
    Logger.log('B. Макрозадача 1', 'macro');

    Promise.resolve().then(() => {
      Logger.log('C. Микрозадача внутри макрозадачи 1', 'micro');

      setTimeout(() => {
        Logger.log('D. Макрозадача внутри микрозадачи', 'macro');
      }, 0);
    });
  }, 0);

  Promise.resolve().then(() => {
    Logger.log('E. Микрозадача 1', 'micro');

    setTimeout(() => {
      Logger.log('F. Макрозадача внутри микрозадачи 1', 'macro');
    }, 0);
  });

  Logger.log('G. Конец синхронного кода', 'sync');
  Logger.info('Порядок: A, G, E, B, C, F, D');

  setTimeout(() => {
    Logger.separator();

    Logger.section('Демонстрация: async/await с API');

    async function asyncAPIDemo() {
      Logger.log('1. Начало async функции', 'sync');

      try {
        Logger.log('2. Перед await', 'sync');
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        Logger.log('3. После await (ответ получен)', 'api');

        const user = await response.json();
        Logger.log(`4. Данные обработаны: ${user.name}`, 'api');

        // Ещё один запрос
        const postsResponse = await fetch('https://jsonplaceholder.typicode.com/posts?userId=1');
        const posts = await postsResponse.json();
        Logger.log(`5. Посты получены: ${posts.length} шт.`, 'api');
      } catch (error) {
        Logger.error(`Ошибка: ${error.message}`);
      }
    }

    Logger.log('0. До вызова async функции', 'sync');
    asyncAPIDemo();
    Logger.log('6. После вызова async функции', 'sync');
    Logger.info('async/await разворачивается в Promise цепочку');

    setTimeout(() => {
      Logger.separator();
      Logger.success('Демонстрация завершена!');
      Logger.info('Изучите порядок вывода, чтобы понять работу Event Loop');
    }, 3000);
  }, 100);
}, 2000);










