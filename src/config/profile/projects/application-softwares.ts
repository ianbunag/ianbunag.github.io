import { createUnorderedList, requireProgressiveImage } from '~/lib/config'
import { LinkName, mapReferencedProjects } from '~/lib/config/profile/projects'
import { createPeriod } from '~/lib/config/profile'

export const applicationSoftwares = mapReferencedProjects([
  {
    name: '@ianbunag/scaffold',
    key: 'ianbunag-scaffold',
    period: createPeriod(2023, 'July'),
    tags: [
      'CLI',
      'TypeScript',
      'npm',
      'software',
      'application',
      'scaffold',
      'boilerplate',
      'generator',
    ],
    description: createUnorderedList([
      'Designed a CLI tool, "Scaffold", to streamline front-end and back-end project launches with JavaScript, offering functionalities for initialization, directory structure creation, dependency installation, and configuration setup.',
      'Simplified foundational setup, enhancing coding challenge efficiency with automation tools to ensure standardized structure and offer clear documentation and tutorials.',
    ]),
    images: [
      './assets/images/projects/scaffold/initial.png',
      './assets/images/projects/scaffold/scaffolded.png',
      './assets/images/projects/scaffold/setup.png',
      './assets/images/projects/scaffold/test.png',
      './assets/images/projects/scaffold/development.png',
      './assets/images/projects/scaffold/production.png',
    ].map(requireProgressiveImage),
    technologies: ['node-js', 'npm', 'gitlab'],
    secondaryLink: {
      text: LinkName.VIEW_SOURCE,
      link: process.env.SCAFFOLD_REPOSITORY,
      linkIcon: 'mdiGitlab',
    },
    primaryLink: {
      text: LinkName.TRY_ME,
      link: process.env.SCAFFOLD_NPM_URL,
      linkIcon: 'mdiConsole',
    },
  },
  {
    name: '@ianbunag/dock',
    key: 'ianbunag-dock',
    period: createPeriod(2021, 'August'),
    featured: true,
    tags: [
      'CLI',
      'BDD',
      'TDD',
      'TypeScript',
      'docker',
      'docker-compose',
      'dock',
      'npm',
      'software',
      'application',
      'completion',
    ],
    description: createUnorderedList([
      'Created a CLI tool to optimize containerized development environment management using TypeScript and Docker.',
      'Enabled handling of multi-service containers using lightweight container orchestration tools, thereby optimizing container images, particularly for individuals facing computational constraints on their work/personal computers.',
    ]),
    images: [
      './assets/images/projects/dock/root-help.png',
      './assets/images/projects/dock/projects.png',
      './assets/images/projects/dock/build.png',
      './assets/images/projects/dock/root-command.png',
      './assets/images/projects/dock/open.png',
      './assets/images/projects/dock/run.png',
      './assets/images/projects/dock/mode.png',
    ].map(requireProgressiveImage),
    technologies: [
      'typescript',
      'jest',
      'webpack',
      'node-js',
      'docker',
      'npm',
      'gitlab',
    ],
    secondaryLink: {
      text: LinkName.VIEW_SOURCE,
      link: process.env.DOCK_REPOSITORY,
      linkIcon: 'mdiGitlab',
    },
    primaryLink: {
      text: LinkName.TRY_ME,
      link: process.env.DOCK_NPM_URL,
      linkIcon: 'mdiConsole',
    },
  },
])
