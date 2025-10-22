const fs = require("fs");
const path = require("path");

// Пример стандартных манипуляций с файлами

filepath = path.join(__dirname, "sandbox", "example.json");

// Create: Создание файла ЛИБО ПЕРЕЗАПИСЬ содержимого, если файл уже существует
try {
  fs.writeFileSync(
    filepath,
    JSON.stringify({ name: "John Doe", age: 30 }, null, 2)
  );
  console.log("Файл успешно создан. Данные записаны");
} catch (error) {
  console.error("Ошибка при создании файла:", error);
}

// Read: Чтение данных из файла
try {
  let data = fs.readFileSync(filepath, "utf8");
  console.log("Прочитанные данные:", JSON.parse(data));
} catch (error) {
  if (error.code === "ENOENT") {
    console.log("Файл не существует");
    return null;
  }
  console.error("Ошибка при чтении файла:", error);
}

// Update: Обновление данных в файле
try {
  let existingData = fs.readFileSync(filepath, "utf8");
  existingData = JSON.parse(existingData);
  if (existingData) {
    const updatedData = { ...existingData, ...{ age: 31, city: "New York" } };
    fs.writeFileSync(filepath, JSON.stringify(updatedData, null, 2));
    console.log("Данные в файле успешно обновлены");
  } else {
    console.log("Файл не существует.");
  }
} catch (error) {
  console.error("Ошибка при обновлении файла:", error);
}
const updatedData = fs.readFileSync(filepath, "utf8");
console.log("Обновленные данные:", updatedData);

// Delete: Удаление файла
try {
  fs.rmSync(filepath);
  console.log("Файл успешно удален");
} catch (error) {
  if (error.code === "ENOENT") {
    console.log("Файл не существует");
  } else {
    console.error("Ошибка при удалении файла:", error);
  }
}
