import * as fs from 'fs';
import * as path from 'path';

const catalogFile = path.join(process.cwd(), 'src/data/degreeDiplomaCatalog.ts');
const catalogText = fs.readFileSync(catalogFile, 'utf8');

// Find where DEGREE_DIPLOMA_CATALOG starts and ends
const startIdx = catalogText.indexOf('export const DEGREE_DIPLOMA_CATALOG: CourseOption[] = [');
const endIdx = catalogText.indexOf('export function getCoursesByTrack(track: DegreeOrDiplomaTrack): CourseOption[] {');

if (startIdx === -1 || endIdx === -1) {
  console.error('Could not find catalog boundaries:', { startIdx, endIdx });
  process.exit(1);
}

console.log('Found boundaries at:', startIdx, endIdx);
