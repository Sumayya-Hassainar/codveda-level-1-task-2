
const fs = require("fs/promises");
const path = require("path");

const dataFile = path.join(
  __dirname,
  "..",
  "data",
  "products.json"
);

// Read products
async function readProducts() {
  const content = await fs.readFile(dataFile, "utf8");
  return JSON.parse(content);
}

// Write products
async function writeProducts(products) {
  await fs.writeFile(
    dataFile,
    JSON.stringify(products, null, 2),
    "utf8"
  );
}

module.exports = {
  readProducts,
  writeProducts
};
