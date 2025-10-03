/******************************************************************************** 
 *  WEB322 – Assignment 01 
 *  
 *  I declare that this assignment is my own work in accordance with Seneca's 
 *  Academic Integrity Policy: 
 *  
 *  https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html 
 *  
 *  Name: [ OM RAKESHKUMAR PATEL] Student ID: [177-151-230] Date: October 02, 2025
 * 
 ********************************************************************************/ 

const express = require("express");
const projectService = require("./modules/projects");  // Your module from Part 3

const HTTP_PORT = 3000;
const app = express();

// Load data before starting server
projectService.initialize()
  .then(() => {
    app.listen(HTTP_PORT, () => {
      console.log(`Server listening on: http://localhost:${HTTP_PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to initialize projects:", err);
  });

// Route 1: Root - Static text
app.get("/", (req, res) => {
  res.send("Assignment 1: student name: OM RAKESHKUMAR PATEL - Student ID: 177151203");
});

// Route 2: All projects
app.get("/solutions/projects", (req, res) => {
  projectService.getAllProjects()
    .then((data) => res.json(data))
    .catch((err) => res.send(err));
});

// Route 3: Demo by ID (9)
app.get("/solutions/projects/id-demo", (req, res) => {
  projectService.getProjectById(9)
    .then((data) => res.json(data))
    .catch((err) => res.send(err));
});

// Route 4: Demo by sector ("agriculture")
app.get("/solutions/projects/sector-demo", (req, res) => {
  projectService.getProjectsBySector("agriculture")
    .then((data) => res.json(data))
    .catch((err) => res.send(err));
}); 