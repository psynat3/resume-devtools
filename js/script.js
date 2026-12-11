// Step 1B: load data.json in the background (AJAX) when the button is clicked

// When the button is clicked, run this function
document.querySelector('#load-data').addEventListener('click', async () => {
  const output = document.querySelector('#data-output');

  try {
    const response = await fetch('data.json'); // ask the server for the file
    const data = await response.json();        // turn the JSON text into a JavaScript object
    output.textContent = data.message;         // show the message on the page

    // Optional challenge: show the second property (author) too
    output.textContent = data.message + ' (from ' + data.author + ')';
  } catch (error) {
    // If anything goes wrong (file missing, network down), show this instead
    output.textContent = 'Sorry, the data could not be loaded.';
  }
});
