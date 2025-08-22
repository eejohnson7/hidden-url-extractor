const fs = require('fs');
const { JSDOM } = require('jsdom');

// Function to find and extract the pattern
function extractPattern(htmlString) {
  const dom = new JSDOM(htmlString);
  const document = dom.window.document;

  // Select the pattern
  const pattern = document.querySelectorAll('section[data-id^="92"] article[data-class$="45"] div[data-tag*="78"] b.ref[value="VALID_CHARACTER"]');

  // Initialize an array to store the matched elements
  let matchedElements = [];

  // Iterate over each matched element and extract the outer HTML
  pattern.forEach(element => {
    matchedElements.push(element.outerHTML);
  });

  // Join the matched elements into one string
  return matchedElements.join('\n');
}

// Read the original HTML file
fs.readFile('input.html', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }

  // Extract the pattern
  const result = extractPattern(data);

  // Write the result to a new file
  fs.writeFile('output.html', result, 'utf8', (err) => {
    if (err) {
      console.error('Error writing file:', err);
      return;
    }
    console.log('File has been saved with the extracted pattern.');
  });
});