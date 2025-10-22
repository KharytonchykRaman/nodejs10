const path = require("path");

// объединение любых путей воедино
// если передаём путь без __dirname, то путь будет относительный
console.log(`.join("some", "file.mp3"): ${path.join("some", "file.mp3")}`);
// CONSOLE: some\file.mp3

// абсолютный путь к переданной папке/файлу относительно каталога, в котором располгается
// ТЕКУЩИЙ МОДУЛЬ, В КОТОРОМ МЫ ПИШЕМ ДАННЫЙ КОД
// К примеру:
console.log(`.join(__dirname,: ${path.join(__dirname, "some", "file.mp3")}`);
// CONSOLE: C:\Users\skorbilin_a\Downloads\09 10\Source\0 path\some\file.mp3

//получение пути к файлу
console.log(
  `.dirname("C:/Users/user/Downloads/09 10/Source/0 path/file.mp3"): ${path.dirname(
    "C:/Users/user/Downloads/09 10/Source/0 path/file.mp3"
  )}`
);
// CONSOLE: C:/Users/user/Downloads/09 10/Source/0 path

// Имя файла, извлечённое из пути
const fileNameOnly = path.basename(
  "C:/Users/user/Downloads/09 10/Source/0 path/file.mp3"
);
console.log("Filename:", fileNameOnly);
// CONSOLE: file.mp3

// Расширение файла, извлечённое из пути
const fileExtension = path.extname(
  "C:/Users/user/Downloads/09 10/Source/0 path/file.mp3"
);
console.log("Extension:", fileExtension);
// CONSOLE: .mp3

// - - - - - -
// Получаем абс путь, НО относительно каталога, ИЗ КОТОРОГО ЗАПУЩЕН проект,
// а НЕ относительно каталога текущего модуля, как было бы с path.join(__dirname)
console.log(".resolve: ", path.resolve("somefolder", "file.mp3"));
// если запустить из директории C:\Users\skorbilin_a\Downloads\09 10\Source через node '.\0 path\index'
// CONSOLE: C:\Users\skorbilin_a\Downloads\09 10\Source\somefolder\file.mp3

// если запустить из директории C:\Users\skorbilin_a\Downloads\09 10\Source\0 path через node index
// CONSOLE: C:\Users\skorbilin_a\Downloads\09 10\Source\0 path\somefolder\file.mp3
