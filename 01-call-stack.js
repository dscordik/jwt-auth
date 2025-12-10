import { Logger } from './loger.js';

/**
 * Демонстрация Call Stack
 * Показывает, как функции добавляются и удаляются из стека вызовов
 */

Logger.separator('ДЕМОНСТРАЦИЯ CALL STACK');

// // Пример 1: Базовый Call Stack
// Logger.section('Пример 1: Базовый Call Stack');
//
// function first() {
//   Logger.log('1. В функции first()', 'sync');
//   second();
//   Logger.log('5. Вернулись в first()', 'sync');
// }
//
// function second() {
//   Logger.log('2. В функции second()', 'sync');
//   third();
//   Logger.log('4. Вернулись в second()', 'sync');
// }
//
// function third() {
//   Logger.log('3. В функции third()', 'sync');
//   // Здесь стек: [third, second, first, main]
// }
//
// Logger.log('Вызов first()...', 'info');
// first();
// Logger.log('6. Код завершён', 'sync');
//
// Logger.separator();

// // Пример 2: Визуализация Call Stack с трассировкой
// Logger.section('Пример 2: Визуализация Call Stack с трассировкой');
//
// let callStack = [];
//
// function traceCall(fnName) {
//   callStack.push(fnName);
//   Logger.log(`→ Вход в ${fnName}. Стек: [${callStack.join(', ')}]`, 'sync');
// }
//
// function traceReturn(fnName) {
//   callStack.pop();
//   Logger.log(`← Выход из ${fnName}. Стек: [${callStack.join(', ')}]`, 'sync');
// }
//
// function factorial(n) {
//   traceCall(`factorial(${n})`);
//   if (n <= 1) {
//     traceReturn(`factorial(${n})`);
//     return 1;
//   }
//   const result = n * factorial(n - 1);
//   traceReturn(`factorial(${n})`);
//   return result;
// }
//
// Logger.log('Вычисление факториала 3...', 'info');
// const result = factorial(3);
// Logger.log(`Результат: ${result}`, 'info');
//
// Logger.separator();

// // Пример 3: Рекурсия и переполнение стека
// Logger.section('Пример 3: Глубокая рекурсия');
//
// function deepRecursion(depth, maxDepth) {
//   if (depth >= maxDepth) {
//     Logger.log(`Достигнута глубина ${depth}`, 'sync');
//     return depth;
//   }
//   return deepRecursion(depth + 1, maxDepth);
// }
//
// try {
//   Logger.log('Попытка глубокой рекурсии (безопасная)...', 'info');
//   deepRecursion(0, 5);
//   Logger.success('Рекурсия завершена успешно');
// } catch (error) {
//   Logger.error(`Переполнение стека: ${error.message}`);
// }
//
// Logger.separator();
//
// // Пример 4: Асинхронный код не блокирует стек
// Logger.section('Пример 4: Асинхронный код и Call Stack');
//
// Logger.log('1. Синхронный код', 'sync');
//
// setTimeout(() => {
//   Logger.log('2. Асинхронный код (setTimeout)', 'macro');
//   // Этот код выполнится ПОСЛЕ того, как основной стек очистится
// }, 0);
//
// Logger.log('3. Синхронный код продолжается', 'sync');
// Logger.log('4. Стек очищен, Event Loop может обработать макрозадачи', 'info');
//
// Logger.separator();
