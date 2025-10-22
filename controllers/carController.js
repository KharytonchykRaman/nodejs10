const fs = require("fs");
const url = require("url");
const fileManager = require("../data/fileManager");
const dataManager = require("../data/dataManager");

const dumpFilePath = fileManager.dumpFilePath;

const getAllCars = (req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(dataManager.list));
};

const getFilteredCars = (req, res) => {
  const queryObj = url.parse(req.url, true).query;

  const filteredCars = dataManager.getFilteredCars(queryObj);

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(filteredCars));
};

const getAllCarsDump = (req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
    "Content-Disposition": "attachment; filename=cars.json",
  });

  fs.createReadStream(dumpFilePath).pipe(res);
};

const getFilteredCarsDump = (req, res) => {
  const queryObj = url.parse(req.url, true).query;

  const filteredCars = dataManager.getFilteredCars(queryObj);
  const jsonData = JSON.stringify(filteredCars, null, "\t");

  res.writeHead(200, {
    "Content-Type": "application/json",
    "Content-Disposition": "attachment; filename=filtered_cars.json",
  });

  res.end(jsonData);
};

const add = (req, res) => {
  let data = "";
  req.on("data", (chunk) => {
    data += chunk;
  });

  req.on("end", () => {
    const clientData = JSON.parse(data);

    if (dataManager.list.some((car) => car.number === clientData.number)) {
      res.writeHead(409, { "Content-Type": "text/plain" });
      return res.end("Car with such number already exists!");
    }

    dataManager.list.push(clientData);
    fileManager.saveDataInJSON(dataManager.list);

    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("New car information added!");
  });
};

const edit = (req, res) => {
  let data = "";
  req.on("data", (chunk) => {
    data += chunk;
  });

  req.on("end", () => {
    const clientData = JSON.parse(data);

    if (!dataManager.list.some((car) => car.number === clientData.number)) {
      res.writeHead(409, { "Content-Type": "text/plain" });
      return res.end("Car with such number doesn't exist!");
    }

    const carIndex = dataManager.list.findIndex(
      (car) => car.number === clientData.number
    );
    dataManager.list[carIndex] = clientData;

    fileManager.saveDataInJSON(dataManager.list);

    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Car information edited!");
  });
};

const remove = (req, res) => {
  const carNumber = url.parse(req.url, true).query.number;

  const carIndex = dataManager.list.findIndex((car) => car.number === carNumber);

  if (carIndex === -1) {
    res.writeHead(409, { "Content-Type": "text/plain" });
    return res.end("Car with such number doesn't exist!");
  }

  dataManager.deleteCar(carIndex);

  fileManager.saveDataInJSON(dataManager.list);

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Car deleted!");
};

module.exports = {
  getAllCars,
  getFilteredCars,
  getAllCarsDump,
  getFilteredCarsDump,
  add,
  edit,
  remove,
};
