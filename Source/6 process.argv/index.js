////// если запустим через команду:
//////  node index 1 2 hello arg13 privet medeved hell,13
console.log(process.argv);
// CONSOLE:
// [
//   'C:\\Program Files\\nodejs\\node.exe',
//   'C:\\Users\\user\\Downloads\\Source\\6. argv\\index',
//   '1',
//   '2',
//   'hello',
//   'arg13',
//   'privet',
//   'medeved',
//   'hell,13'
// ]

let nodePath = process.argv[0]; //ВСЕГДА путь к node
let appPath = process.argv[1]; //ВСЕГДА путь к скрипту, который вы запустили

////// дополнительные параметры, которых по умолчанию нет
////// параметры передаются при запуске приложения
////// все параметры перечисляются через пробел

////// если запустим через команду:
//////  node index 1 2 hello arg13 privet medeved hell,13
let someParamA = process.argv[2]; // 1 [string]
let someParamB = process.argv[3]; // 2 [string]
let someParamC = process.argv[4]; // hello [string]
////// etc.

//привычная нам последовательность (массив), с которой соответствующим образом можем работать
console.log(`
            argv length: ${process.argv.length}

            nodePath: ${nodePath}
            appPath: ${appPath}

            someParamA: ${someParamA}
            someParamB: ${someParamB}`);

process.argv.forEach((el, index) => {
  console.log(`${index}: ${el} [${typeof el}]`);
});

//  node '.\g. argv.js' 1 2 hello arg13 privet medeved hell,13

// [
//   'C:\\Program Files\\nodejs\\node.exe',
//   'C:\\Users\\user\\Downloads\\06. fs, path, argv\\Sync\\g. argv.js',
//   '1',
//   '2',
//   'hello',
//   'arg13',
//   'privet',
//   'medeved',
//   'hell,13'
// ]

//             argv length: 9

//             nodePath: C:\Program Files\nodejs\node.exe
//             appPath: C:\\Users\\user\\Downloads\\06. fs, path, argv\\Sync\\g. argv.js

//             someParamA: 1
//             someParamB: 2
// 0: C:\Program Files\nodejs\node.exe [string]
// 1: C:\\Users\\user\\Downloads\\06. fs, path, argv\\Sync\\g. argv.js [string]
// 2: 1 [string]
// 3: 2 [string]
// 4: hello [string]
// 5: arg13 [string]
// 6: privet [string]
// 7: medeved [string]
// 8: hell,13 [string]
