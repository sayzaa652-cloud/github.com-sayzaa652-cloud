import * as fs from 'fs';
import * as path from 'path';

// Load existing catalog from src/data/degreeDiplomaCatalog.ts to preserve guidance metadata
const existingCatalogContent = fs.readFileSync(path.join(process.cwd(), 'src/data/degreeDiplomaCatalog.ts'), 'utf8');

// Build the generator script
const scriptContent = `
import * as fs from 'fs';

// Helper to construct guidance
const makeGuidance = (skills, topics, activities, projects, career, steps) => ({
  skillsToDevelop: skills,
  suggestedTopics: topics,
  practicalActivities: activities,
  projectSuggestions: projects,
  careerRelevance: career,
  roadmapSteps: steps
});

console.log("Writing full catalog data...");
`;

fs.writeFileSync('/tmp/test_runner.js', scriptContent, 'utf8');
console.log("Setup ready");
