const readline = require("readline");
const fs = require("fs");

// Read the category data from file
const categoryData = JSON.parse(fs.readFileSync('../assets/categoryData.json', 'utf8'));

// Print the list of categories
console.log('ID - Category name:');
categoryData.forEach((category) => {
  console.log(`${category.value} - ${category.label}`);
});

// Get the category number from user
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function getCategoryNumber() {
  return new Promise((resolve) => {
    rl.question('\nEnter the category number or 0 to create a new category: ', (categoryNumber) => {
      const selectedCategory = categoryData.find((category) => category.value === categoryNumber);

      if (selectedCategory) {
        resolve(selectedCategory);
      } else if (categoryNumber === '0') {
        createNewCategory().then((newCategory) => resolve(newCategory));
      } else {
        console.log('Invalid category number. Please try again.');
        getCategoryNumber().then((category) => resolve(category));
      }
    });
  });
}

function createNewCategory() {
  return new Promise((resolve) => {
    const newCategoryValue = parseInt(categoryData[categoryData.length - 1].value, 10) + 1;

    rl.question('\nEnter the name of the new category: ', (newCategoryLabel) => {
      const categoryExists = categoryData.some((category) => category.label.toLowerCase() === newCategoryLabel.toLowerCase());

      if (categoryExists) {
        console.log('Category already exists. Please try again.');
        createNewCategory().then((newCategory) => resolve(newCategory));
      } else {
        const newCategory = {
          label: newCategoryLabel,
          value: newCategoryValue.toString()
        };

        categoryData.push(newCategory);
        fs.writeFileSync('../assets/categoryData.json', JSON.stringify(categoryData), 'utf8');

        console.log(`New category "${newCategory.label}" created with ID "${newCategory.value}".`);
        resolve(newCategory);
      }
    });
  });
}

// Get the words from user
function getWords(category) {
  return new Promise((resolve) => {
    const existingWords = JSON.parse(fs.readFileSync('../assets/wordsData.json', 'utf8'));

    rl.question(`\nEnter words for the category "${category.label}" (separated by enter, type "end" to finish): `, (word) => {
      if (word === 'end') {
        rl.close();
        resolve();
      } else {
        const wordExists = existingWords.some((existingWord) => {
          return existingWord.label.toLowerCase() === word.toLowerCase();
        });

        if (wordExists) {
          console.log(`The word "${word}" already exists in a category. Please try again.`);
          getWords(category).then(() => resolve());
        } else {
          const newWord = {
            label: word.charAt(0).toUpperCase() + word.slice(1),
            value: (existingWords.length + 1).toString(),
            category: category.value
          };

          existingWords.push(newWord);
          fs.writeFileSync('../assets/wordsData.json', JSON.stringify(existingWords), 'utf8');

          console.log(`The word "${newWord.label}" has been added to the category "${category.label}" with value "${newWord.value}".`);
          getWords(category).then(() => resolve());
        }
      }
    });
  });
}

// Start the program by getting the category number from the user
getCategoryNumber().then((category) => {
  getWords(category);
});
