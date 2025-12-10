import { Logger } from '../utils/logger.js';

/**
 * Демонстрация Микрозадач и Макрозадач
 * Показывает порядок выполнения задач в Event Loop
 */

Logger.separator('ДЕМОНСТРАЦИЯ МИКРОЗАДАЧ И МАКРОЗАДАЧ');

// Пример 1: Базовое различие
Logger.section('Пример 1: Базовое различие между Микро- и Макрозадачами');

Logger.log('1. Синхронный код', 'sync');

setTimeout(() => {
  Logger.log('2. Макрозадача: setTimeout', 'macro');
}, 0);

Promise.resolve().then(() => {
  Logger.log('3. Микрозадача: Promise', 'micro');
});

queueMicrotask(() => {
  Logger.log('4. Микрозадача: queueMicrotask', 'micro');
});

Logger.log('5. Синхронный код', 'sync');
Logger.info('Порядок: 1, 5 (синхронный), 3, 4 (микро), 2 (макро)');

// Ждём выполнения асинхронных задач
setTimeout(() => {
  Logger.separator();

  // Пример 2: Интерактивный пример
  Logger.section('Пример 2: Интерактивный пример');

  Logger.log('A', 'sync');

  setTimeout(() => {
    Logger.log('B', 'macro');
  }, 0);

  Promise.resolve()
    .then(() => {
      Logger.log('C', 'micro');
      return Promise.resolve();
    })
    .then(() => {
      Logger.log('D', 'micro');
    });

  setTimeout(() => {
    Logger.log('E', 'macro');
  }, 0);

  Promise.resolve().then(() => {
    Logger.log('F', 'micro');
  });

  Logger.log('G', 'sync');
  Logger.info('Порядок: A, G, C, F, D, B, E');

  setTimeout(() => {
    Logger.separator();

    // Пример 3: Комплексный пример
    Logger.section('Пример 3: Комплексный пример');

    Logger.log('1', 'sync');

    setTimeout(() => {
      Logger.log('2', 'macro');
      Promise.resolve().then(() => {
        Logger.log('3', 'micro');
      });
    }, 0);

    Promise.resolve().then(() => {
      Logger.log('4', 'micro');
      setTimeout(() => {
        Logger.log('5', 'macro');
      }, 0);
    });

    Logger.log('6', 'sync');
    Logger.info('Порядок: 1, 6, 4, 2, 3, 5');

    setTimeout(() => {
      Logger.separator();

      // Пример 4: Множественные микрозадачи
      Logger.section('Пример 4: Множественные микрозадачи');

      Promise.resolve().then(() => Logger.log('Микрозадача 1', 'micro'));
      Promise.resolve().then(() => Logger.log('Микрозадача 2', 'micro'));
      Promise.resolve().then(() => Logger.log('Микрозадача 3', 'micro'));

      setTimeout(() => {
        Logger.log('Макрозадача 1', 'macro');
      }, 0);

      Promise.resolve().then(() => Logger.log('Микрозадача 4', 'micro'));

      setTimeout(() => {
        Logger.log('Макрозадача 2', 'macro');
      }, 0);

      Logger.info('Все микрозадачи выполняются перед макрозадачами');

      setTimeout(() => {
        Logger.separator();

        // Пример 5: async/await
        Logger.section('Пример 5: async/await под капотом');

        async function asyncExample() {
          Logger.log('1. В async функции', 'sync');
          await Promise.resolve();
          Logger.log('2. После await', 'micro');
        }

        Logger.log('0. До вызова async функции', 'sync');
        asyncExample();
        Logger.log('3. После вызова async функции', 'sync');
        Logger.info('async/await использует Promise = микрозадачи');

        setTimeout(() => {
          Logger.separator();
        }, 100);
      }, 100);
    }, 100);
  }, 100);
}, 100);










