const translate = require('google-translate-api-x');

// The English phrase we want to translate
const englishText = "Hello, how are you doing today? Welcome to our website.";

console.log("Sending text to Google Translate...");

translate(englishText, { from: 'en', to: 'ms' })
  .then(res => {
    console.log("\n--- Translation Success ---");
    console.log("Original (EN):", englishText);
    console.log("Translated (MS):", res.text); 
    // Expected output: "Hello, apa khabar anda hari ini? Selamat datang ke laman web kami."
    
    console.log("\nDetected Source Language:", res.from.language.iso); 
  })
  .catch(err => {
    console.error("\n--- Translation Error ---");
    console.error("Something went wrong:", err.message);
  });