const fs = require('fs');
const { JSDOM } = require('jsdom');

// Function to find and link values of <b> elements
function extractBValues(htmlString) {
  const dom = new JSDOM(htmlString);
  const document = dom.window.document;

  // Select all <b> elements
  const bElements = document.querySelectorAll('b');

  // Initialize an array to store the values
  let values = [];

  // Iterate over each <b> element and extract the value attribute
  bElements.forEach(element => {
    const value = element.getAttribute('value');
    if (value) {
      values.push(value);
    }
  });

  // Join the values into one string
  return values.join('');
}

// Read the input HTML file
fs.readFile('input.html', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }

  // Extract the values
  const result = extractBValues(data);

  // Log the result
  console.log(result); // Output the concatenated values
});