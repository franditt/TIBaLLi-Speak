const fs = require('fs');

// Read the input data from a file
const jsonData = fs.readFileSync('../assets/wordsData.json', 'utf8');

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

// Convert the categories object to JSON
const jsonCategories = JSON.stringify(categories, null, 2);

// Write the JSON data to the file
fs.writeFile('../assets/wordsData-CategoryWords.json', jsonCategories, (err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('Data has been saved to the file! (location: wordsData-CategoryWords.json)');
});

