const fs = require("fs");
const path = require("path");

const dumpFilePath = path.join(__dirname, "cars.json");

const getCarsListFromFile = () => {
    return [
        ...JSON.parse(fs.readFileSync(path.join(__dirname, "cars.json")))
    ];
}

const saveDataInJSON = (data) => {
    fs.writeFileSync(dumpFilePath, JSON.stringify(data, null, "\t"));
}

const start = () => {

  try {
    fs.accessSync(dumpFilePath, fs.constants.W_OK);
  } catch (err) {
    fs.writeFileSync(dumpFilePath, '[]', 'utf8');
  }

  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  const logsDir = path.join(__dirname, 'logs', String(year));
  try {
    fs.mkdirSync(logsDir, { recursive: true });
  } catch (err) {
    console.error('Не удалось создать директорию логов:', err);
    return;
  }

  const logFileName = `${month}-${day}.log`;
  const logFilePath = path.join(logsDir, logFileName);

  try {
    fs.accessSync(logFilePath, fs.constants.W_OK);
  } catch (err) {
    fs.writeFileSync(logFilePath, '', 'utf8');
  }

  const backupDir = path.join(__dirname, 'backup', String(year));
  try {
    fs.mkdirSync(backupDir, { recursive: true });
  } catch (err) {
    console.error('Не удалось создать директорию бэкапов:', err);
  }
};

start();

module.exports = { dumpFilePath, getCarsListFromFile, saveDataInJSON }