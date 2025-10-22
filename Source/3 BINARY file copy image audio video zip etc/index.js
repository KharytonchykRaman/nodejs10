const fs = require("fs");
const path = require("path");

const workdir = "sandbox";
fs.mkdirSync(path.join(__dirname, workdir), { recursive: true });

try {
  ///////////// Копирование бинарных файлов (адуио, видео, изображения и т.п.)

  const readStream = fs.createReadStream(
    path.join(__dirname, "./secure-rest-api-in-nodejs.png")
  );
  const writeStream = fs.createWriteStream(
    path.join(__dirname, workdir, "./example13.jpg")
  );
  readStream.pipe(writeStream);

  //// если необходимо, можем отследить завершение копирования
  writeStream.on("finish", () => {
    console.log("Копирование завершено.");
  });
} catch (err) {
  console.log(err);
}
