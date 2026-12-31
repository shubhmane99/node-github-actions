const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Welcome to CodeGuruCool DevOps! thanks");
});

app.get("/health", (req, res) => {
    res.send("Welcome to CodeGuruCool health api! thanks");
});

app.get("/health", (req, res) => {
    res.send("Healthy");
});

app.listen(3000, "0.0.0.0", () => {
    console.log("Server version 2 running on port 3000");
});