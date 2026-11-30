import { IndustryProject } from '../../types';
import { IT_AND_ENGINEERING_PROJECTS } from './itAndEngineeringProjects';
import { COMMERCE_AND_MANAGEMENT_PROJECTS } from './commerceAndManagementProjects';
import { SCIENCE_HEALTH_AND_HUMANITIES_PROJECTS } from './scienceHealthAndHumanitiesProjects';
import { ADDITIONAL_ACADEMIC_PROJECTS } from './additionalAcademicProjects';

export {
  PROJECT_STREAMS,
  PROJECT_ACADEMIC_LEVELS,
  SAMPLE_PROJECT_DISCLAIMER,
  resolveProjectFiltersFromProfile
} from './projectTypesAndMeta';
export type { ProjectStreamConfig, ProfileProjectMatch } from './projectTypesAndMeta';

export const ALL_HANDS_ON_PROJECTS: IndustryProject[] = [
  ...IT_AND_ENGINEERING_PROJECTS,
  ...COMMERCE_AND_MANAGEMENT_PROJECTS,
  ...SCIENCE_HEALTH_AND_HUMANITIES_PROJECTS,
  ...ADDITIONAL_ACADEMIC_PROJECTS
];
