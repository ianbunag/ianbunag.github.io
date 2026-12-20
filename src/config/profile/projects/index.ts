import { webApplications } from '~/config/profile/projects/web-applications'
import { applicationSoftwares } from '~/config/profile/projects/application-softwares'
import { coursework } from '~/config/profile/projects/coursework'
import { creativeMedia } from '~/config/profile/projects/creative-media'

import type { Projects } from '@/config/profile'

export const projects: Projects = [
  ...webApplications,
  ...applicationSoftwares,
  ...coursework,
  ...creativeMedia,
]
