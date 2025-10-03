// Load the data files
const projectData = require("../data/projectData");
const sectorData = require("../data/sectorData");

let projects = [];

// initialize(): Promise - resolves on success, rejects on error
function initialize() {
  return new Promise((resolve, reject) => {
    try {
      projects = [];
      projectData.forEach((proj) => {
        const matchingSector = sectorData.find((sec) => sec.id === proj.sector_id);
        projects.push({
          ...proj,
          sector: matchingSector ? matchingSector.sector_name : "Unknown"
        });
      });
      resolve(`Initialized ${projects.length} projects`);  // Success message
    } catch (err) {
      reject(`Init error: ${err.message}`);
    }
  });
}

// getAllProjects(): Promise
function getAllProjects() {
  return new Promise((resolve, reject) => {
    resolve(projects);  // Always resolves (even empty array)
  });
}

// getProjectById(projectId): Promise
function getProjectById(projectId) {
  return new Promise((resolve, reject) => {
    if (projects.length === 0) return reject("Run initialize first");
    const found = projects.find((proj) => proj.id === projectId);
    if (found) resolve(found);
    else reject(`Unable to find requested project`);
  });
}

// getProjectsBySector(sector): Promise
function getProjectsBySector(sector) {
  return new Promise((resolve, reject) => {
    if (projects.length === 0) return reject("Run initialize first");
    if (!sector) return reject("Invalid sector");
    const found = projects.filter((proj) =>
      proj.sector.toLowerCase().includes(sector.toLowerCase())
    );
    if (found.length > 0) resolve(found);
    else reject("Unable to find requested projects");
  });
}

// Temporary Promise test code (chain .then() / .catch() as per study notes)
initialize()
  .then((msg) => {
    console.log("=== Init ===", msg);
    return getAllProjects();
  })
  .then((all) => {
    console.log("=== All Projects ===", `Count: ${all.length}`);
    return getProjectById(9);
  })
  .then((proj9) => {
    console.log("=== ID 9 ===", proj9.sector);
    return getProjectsBySector("agriculture");
  })
  .then((ag) => {
    console.log("=== Agriculture ===", `Count: ${ag.length}, IDs: ${ag.map(p => p.id).join(', ')}`);
  })
  .catch((err) => console.error("Test Error:", err));

// Export
module.exports = {
  initialize,
  getAllProjects,
  getProjectById,
  getProjectsBySector
};