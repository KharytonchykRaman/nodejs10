const fs = require("fs");
const path = require("path");

//// __dirname — путь к папке, в которой находится файл
//// __filename — путь к файлу, в которой используется
console.log(`__dirname:${__dirname}\n__filename:${__filename}\n`);

//// переключатель между текущей папкой для анализа
// const workdir = `${__dirname}`;

//// и папкой с названием "sandbox"
const workdir = "sandbox";

//// workdir - рабочий каталог, в котором находится данный каталог
//// files - перечень файлов внутри
//// function showFilesStat(workdir, files) {
const showFilesStat = (workdir, files) => {
  for (filename of files) {
    //// формируем путь к файлу по каталогу и имени, чтобы затем по пути произвести получение его свойств
    filepath = path.join(workdir, filename);
    console.log(`filename: ${filename}\nfilepath: ${filepath}:`);

    //// получаем объект со сведениями об объекте
    let stat = fs.statSync(filepath);
    console.log(`
                .isDirectory(): ${stat.isDirectory()}
                .isFile(): ${stat.isFile()}
                .size: ${stat.size} bytes
                .birthtime (create): ${stat.birthtime}
                .mtime (modif): ${stat.mtime}
                .atime (access): ${stat.atime}
                
                `);
  }
};

try {
  //получаем перечень файлов и папок в указанном пути
  const filesInDir = fs.readdirSync(workdir);
  console.log(`--- LOG: ${filesInDir}`);

  //передаём в собственную функцию, чтобы она отобразила свойства
  showFilesStat(workdir, filesInDir);
} catch (err) {
  console.error(err);
}
