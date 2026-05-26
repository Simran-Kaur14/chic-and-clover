import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "https://www.thecocktaildb.com/api/json/v1/1/"; //this is the common part of all the endpoint URLS so its set as a const to avoid issues 
app.use(express.static("public")); //declaring my static files
app.set('view engine', 'ejs'); //declaring my static files again for some reason :( i wont remove this since i dont want to fuck up the whole code again
app.use(bodyParser.urlencoded({ extended: true })); // the middleware that allows Body parser to parse through incoming data
app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
//the above is the basic node server with Express, body parser and axios.


app.get("/", (req, res) => {
  res.render("index.ejs")
});
app.get("/contact", (req,res) => {
  res.render("contacts.ejs")
});

//the above two do not need axios as they do not make any requests to the Free Cocktail API and are just rendering two flat pages.



//the below three do require axios as they do make requests to the API.

  app.get("/randomcocktail", async (req, res) => {
  try {
    const response = await axios.get(API_URL + "random.php");
    const result = response.data.drinks[0]; // Passes the actual object instead of the string i had previously been putting ie just response.data. btw response.data is an array, hence the need to add the .drinks too
    res.render("random.ejs", {
      cocktail: result,
    });
  } catch (error) {
    console.log("Failed to make request:", error.message);
  }
});
//the above will only display one random recpie, there is no need for input from the user

//the GET route just renders the page first without any results
app.get("/search-by-letter", (req, res) => {
  res.render("letter.ejs", { drinks: null });
});

// this POST route handles the form submission and returns the results
app.post("/search-by-letter", async (req,res) => {
    try {
    const letter = req.body.letter;
    const response = await axios.get(API_URL + "search.php?f=" + letter); 
    const drinks = Array.isArray(response.data.drinks) ? response.data.drinks : null; // Array.isArray() checks that drinks is actually an array before passing it, if it's the string "no data found", it passes null instead, which in the EJS file 'if (drinks)' will correctly catch and show nothing
    res.render("letter.ejs", { drinks });
  } catch (error) {
    console.log("Failed to make request:", error.message);
  }
});
//the above has a form as we search for recpies by their first letter. thats why its a post request

//the get route just renders the page first without any results
app.get ("/filter-by-ingredients", (req,res) => {
  res.render("ingredients.ejs", {drinks : null});
});

// this POST route handles the form submission and returns the results
app.post("/filter-by-ingredients", async (req, res) => {
  try {
    const ingredient = req.body.ingredient;     //console.log("Searching for:", ingredient); // ← is the ingredient being received?
    const response = await axios.get(API_URL + "filter.php?i=" + ingredient);   //console.log("API response:", response.data); // ← what is the API returning?
    const drinks = Array.isArray(response.data.drinks) ? response.data.drinks : null; // Array.isArray() checks that drinks is actually an array before passing it, if it's the string "no data found", it passes null instead, which in the EJS file 'if (drinks)' will correctly catch and show nothing 
    //console.log("Drinks passed to view:", drinks); // ← what is being passed to EJS?
    res.render("ingredients.ejs", { drinks });
  } catch (error) {
    console.log("Failed to make request:", error.message);
  }
});

//the above also has a form because we search it based on the ingredient in the cocktail it will only bring one drink because we use the free version of the API, and i'm not paying unless im making this for proper use

// this is for searching a cocktail by its name

//the below renders the page with form without results
app.get("/search-by-name", (req, res) => {
  res.render("name.ejs", { drinks: null });
});

// the below POST handles form submission and returns the results
app.post("/search-by-name", async (req, res) => {
  try {
    const name = req.body.name;
    const response = await axios.get(API_URL + `search.php?s=${name}`);
    const drinks = Array.isArray(response.data.drinks) ? response.data.drinks : null;
    res.render("name.ejs", { drinks });
  } catch (error) {
    console.log("Failed to make request:", error.message);
  }
});
