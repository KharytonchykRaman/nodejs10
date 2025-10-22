const fs = require("fs");
const path = require("path");

//создание ДИРЕКТОРИЙ С УЧЁТОМ ВЛОЖЕННОСТИ, т.е. создаются папки внутри папок внутри других папок
// если передать, к примеру, путь ./newFolder/newSubFolder/newSubSubFolder/etc
{
  const dirname = "sandbox 13";
  const pathRecursive = path.join(
    dirname,
    "subfolder13",
    "subfolder example",
    "subfolder"
  );
  console.log(pathRecursive);
  fs.mkdirSync(pathRecursive, { recursive: true });
}

// F_OK — существование файла/каталог без проверки прав доступа;
// R_OK — может ли файл/каталог быть прочитан текущим процессом;
// W_OK — может ли файл/каталог быть записан текущим процессом;

//создание папки, если её не существует.
// Если существует, будет собщение об этом
{
  // function createFolder(dirname) {
  const createFolder = (dirname) => {
    try {
      console.log(dirname);
      //узнаём, доступен ли ресурс по заданному пути для записи и чтения
      // Проверяет, существует ли путь и есть ли доступ (чтение, запись, выполнение).
      // Может выбросить исключение, если доступа нет.
      // Подходит для проверки: "можно ли читать/писать/исполнять?"
      fs.accessSync(dirname, fs.constants.W_OK | fs.constants.R_OK);
      console.log(`accessSync доступ есть == папка(и) существуют`);

      //аналогичный способ узнать, существует ли ресурс, но без проверки на доступ
      // Проверяет, существует ли путь (файл или папка).
      // Не проверяет права доступа.
      // Подходит для простой проверки: "существует ли файл/папка?"
      if (fs.existsSync(dirname)) {
        console.log(`existSync папка(и) существуют`);
      }
      console.log("\n\n");
    } catch (err) {
      // console.error(err);
      //сюда мы попадём, если на строке fs.accessSync(dirname,..)  выбросится исключение из-за отсутствия доступа
      console.log(
        "fs.accessSync(dirname,..) выбросил исключение, поэтому мы попали сюда и создаём папку\n"
      );
      fs.mkdirSync(dirname, { recursive: true });
    }
  };

  const dirname = "sandbox";
  for (let i = 0; i < 13; i++) {
    createFolder(path.join(__dirname, dirname, `${i}. test dir`));
  }
}

// // Удаляем папку со всем вложенным в неё
// // без флага recursive: true при наличии внутри папки чего-либо будет ошибка
{
  // fs.rmSync(path.join(__dirname, "sandbox"), {
  //   recursive: true,
  // });
}
