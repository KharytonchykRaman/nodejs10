const fs = require("fs");
const path = require("path");

const workdir = "sandbox";
fs.mkdirSync(path.join(__dirname, workdir), { recursive: true });

function randInt(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function randSymbol() {
  return String.fromCharCode(randInt(97, 122));
}

function createString(length) {
  string = "";
  for (let i = 0; i < length; i++) string += randSymbol();

  return string;
}

// генерация случайного имени для файла
function createFileName(length, extension) {
  return `${createString(length)}.${extension}`;
}

//// Сравнение writeFile.. (перезапись) и appendFile..(ДОзапись)
try {
  const filename = "_test.txt";
  const content = "abc13";

  // ПЕРЕЗАПИСЬ файла. Если 1000 раз перезапустить - каждый раз контент будет писаться ЗАНОВО
  fs.writeFileSync(path.join(__dirname, workdir, filename), content);

  //ДОЗАПИСЬ в конец файла. Если 1000 раз перезапустить - каждый раз контент будет ДОБАВЛЯТЬСЯ в КОНЕЦ, т.е. увеличиваться в кол-ве
  // fs.appendFileSync(path.join(__dirname, workdir, filename), content); //дозапись — запишет, если файла нет
} catch (err) {
  console.log(err);
}

try {
  const filepath = path.join(__dirname, workdir, createFileName(5, "txt33"));
  const content = createString(randInt(100, 3000));

  fs.writeFileSync(filepath, content);

  // чтение файла и возврат значения в contentFromFile
  const contentFromFile = fs.readFileSync(filepath, "utf-8");
  console.log(
    `length: ${contentFromFile.length}
    stat.size: ${fs.statSync(filepath).size}\n${contentFromFile}`
  );

  //получение имени папки, затем имени файла и получения нового пути с добавлением в имя файла "13 " в начало
  const newname = path.join(
    path.dirname(filepath),
    `13 ${path.basename(filepath)}`
  );
  console.log("- - - - newname: ", newname);

  // копируем в новый файл данные с помощью метода
  fs.copyFileSync(filepath, newname);
  console.log(`stat.size: ${fs.statSync(newname).size}`);

  ///////////// копирование текстовых файлов с учётом кодировочки
  const readStream = fs.createReadStream(newname, "utf-8");
  const writeStream = fs.createWriteStream(`${newname}ext`);
  readStream.pipe(writeStream);

  writeStream.on("finish", () => {
    console.log("Копирование завершено.");
  });
} catch (err) {
  console.log(err);
}
