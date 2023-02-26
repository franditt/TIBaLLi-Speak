const fs = require('fs');

// Read the input data from a file
const jsonData = fs.readFileSync('./assets/wordsData.json', 'utf8');

// Parse the JSON data
const data = JSON.parse(jsonData);

// Group the items by category
const categories = {};

data.forEach((item) => {
  if (!categories[item.category]) {
    categories[item.category] = [];
  }
  categories[item.category].push(item);
});

console.log(categories);

