import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "https://secrets-api.appbrewery.com/";


const yourUsername = "Andrew";
const yourPassword = "Vinted";
const yourAPIKey = "dfce2bb5-34fa-4862-ae4f-8be506edc9ce";
const yourBearerToken = "c5ce0fd0-dcff-4b97-8115-de7d88823d34";

app.get("/", (req, res) => {
  res.render("index.ejs", {
    content: "API Response."
  });
});

app.get("/noAuth", async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}random`);
    const result = response.data;
    res.render("index.ejs", {
      content: JSON.stringify(result)
    });
  }
  catch (error) {
    res.render("index.ejs", {
      content: error.message
    });
  }
});

app.get("/basicAuth", async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}all?page=2`, {
      auth: {
        username: yourUsername,
        password: yourPassword
      }
    });
    const result = response.data;
    res.render("index.ejs", {
      content: JSON.stringify(result)
    });
  }
  catch (error) {
    res.render("index.ejs", {
      content: error.message
    });
  }
});

app.get("/apiKey", async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}filter?score=5&apiKey=${yourAPIKey}`);
    const result = response.data;
    res.render("index.ejs", {
      content: JSON.stringify(result)
    });
  }
  catch (error) {
    res.render("index.ejs", {
      content: error.message
    });
  }
});

app.get("/bearerToken", async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}secrets/42`, {
      headers: {
        Authorization: `Bearer ${yourBearerToken}`
      }
    });
    const result = response.data;
    res.render("index.ejs", {
      content: JSON.stringify(result)
    });
  }
  catch (error) {
    res.render("index.ejs", {
      content: error.message
    });
  }

});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
