import chalk from 'chalk';

/**
 * Утилиты для красивого вывода в консоль
 */

export class Logger {
    static log(message, type = 'default') {
        const timestamp = new Date().toLocaleTimeString('ru-RU');
        const prefix = `[${timestamp}]`;

        switch (type) {
            case 'sync':
                console.log(chalk.green(`${prefix} [SYNC] ${message}`));
                break;
            case 'micro':
                console.log(chalk.yellow(`${prefix} [MICRO] ${message}`));
                break;
            case 'macro':
                console.log(chalk.blue(`${prefix} [MACRO] ${message}`));
                break;
            case 'api':
                console.log(chalk.magenta(`${prefix} [API] ${message}`));
                break;
            case 'error':
                console.log(chalk.red(`${prefix} [ERROR] ${message}`));
                break;
            case 'info':
                console.log(chalk.cyan(`${prefix} [INFO] ${message}`));
                break;
            default:
                console.log(chalk.white(`${prefix} ${message}`));
        }
    }

    static separator(title = '') {
        const line = '='.repeat(60);
        if (title) {
            console.log(chalk.bold.cyan(`\n${line}`));
            console.log(chalk.bold.cyan(`  ${title}`));
            console.log(chalk.bold.cyan(`${line}\n`));
        } else {
            console.log(chalk.gray(`${line}\n`));
        }
    }

    static section(title) {
        console.log(chalk.bold.white(`\n📌 ${title}\n`));
    }

    static success(message) {
        console.log(chalk.green(`✅ ${message}`));
    }

    static warning(message) {
        console.log(chalk.yellow(`⚠️  ${message}`));
    }

    static error(message) {
        console.log(chalk.red(`❌ ${message}`));
    }

    static info(message) {
        console.log(chalk.cyan(`ℹ️  ${message}`));
    }
}
