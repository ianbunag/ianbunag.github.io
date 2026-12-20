import { icons } from '~/config/icons'
import { createAccessibleLink } from '~/lib/config'

import type { Technology } from '@/config/technologies'

type ReferencedTechnology = Override<Technology, { icon: keyof typeof icons}>
type ReferencedTechnologyMap = Record<string, ReferencedTechnology>

function mapTechnology <Map extends ReferencedTechnologyMap> (
  map: Map,
) {
  const mapEntries = Object.entries(map)
  const mappedEntries: Array<[keyof Map, Technology]> = mapEntries
    .map(([key, { icon, ...technology }]) => {
      return [key, { ...technology, icon: icons[icon] }]
    })

  return Object.fromEntries(mappedEntries) as Record<keyof Map, Technology>
}

export const languages = mapTechnology({
  go: {
    display: 'Go',
    description: 'Expressive, concise and efficient language.',
    icon: 'mdiLanguageGo',
    logoURL: 'logos/go.svg',
    url: 'https://go.dev/',
  },
  typescript: {
    display: 'TypeScript',
    description: 'JavaScript superset with static types.',
    icon: 'mdiLanguageTypescript',
    logoURL: 'logos/typescript.svg',
    url: 'https://www.typescriptlang.org',
  },
  sass: {
    display: 'Sass',
    description: 'Style sheet language compiled to CSS.',
    icon: 'mdiSass',
    logoURL: 'logos/sass.svg',
    url: 'https://sass-lang.com',
  },
  php: {
    display: 'PHP',
    description: 'Server-side web programming language.',
    icon: 'mdiLanguagePhp',
    logoURL: 'logos/php.svg',
    url: 'https://www.php.net',
  },
  python: {
    display: 'Python',
    description: 'Developer-first programming language.',
    icon: 'mdiLanguagePython',
    logoURL: 'logos/python.svg',
    url: 'https://www.python.org',
  },
  'node-js': {
    display: 'Node.js',
    description: 'JavaScript runtime environment.',
    icon: 'mdiNodejs',
    logoURL: 'logos/node-js.svg',
    url: 'https://nodejs.org',
  },
  css: {
    display: 'CSS',
    description: 'Style sheet language for HTML.',
    icon: 'mdiLanguageCss3',
    logoURL: 'logos/css.svg',
  },
  java: {
    display: 'Java',
    description: 'Object oriented programming language.',
    icon: 'mdiLanguageJava',
    logoURL: 'logos/java.svg',
    url: 'https://www.java.com',
  },
  c: {
    display: 'C',
    description: 'General-purpose systems programming language.',
    icon: 'mdiLanguageC',
    url: 'https://www.c-language.org',
  },
  'c++': {
    display: 'C++',
    description: 'General-purpose object-oriented programming language.',
    icon: 'cpp',
    url: 'https://isocpp.org',
  },
  html: {
    display: 'HTML',
    description: 'Standard markup language of the web.',
    icon: 'mdiLanguageHtml5',
    logoURL: 'logos/html.svg',
  },
  javascript: {
    display: 'JavaScript',
    description: 'Client-side web programming language.',
    icon: 'mdiLanguageJavascript',
    logoURL: 'logos/javascript.svg',
  },
  markdown: {
    display: 'Markdown',
    description: 'Lightweight markup language.',
    icon: 'mdiLanguageMarkdownOutline',
    logoURL: 'logos/markdown.svg',
  },
})

export const developmentTools = mapTechnology({
  git: {
    display: 'Git',
    description: 'Distributed version control system.',
    icon: 'git',
    logoURL: 'logos/git.svg',
    url: 'https://git-scm.com/',
  },
  kafka: {
    display: 'Apache Kafka',
    description: 'Distributed event streaming platform.',
    icon: 'apacheKafka',
    logoURL: 'logos/apache-kafka.svg',
    url: 'https://kafka.apache.org/',
  },
  webpack: {
    display: 'Webpack',
    description: 'Module bundler for JavaScript.',
    icon: 'mdiWebpack',
    url: 'https://webpack.js.org',
  },
  eslint: {
    display: 'ESLint',
    description: 'JavaScript code analysis tool.',
    icon: 'mdiEslint',
    logoURL: 'logos/eslint.svg',
    url: 'https://eslint.org',
  },
  stylelint: {
    display: 'Stylelint',
    description: 'Style sheets analysis tool.',
    icon: 'stylelint',
    logoURL: 'logos/stylelint.svg',
    url: 'https://stylelint.io',
  },
  'ianbunag-dock': {
    display: '@ianbunag/dock',
    description: 'CLI tool for managing containerized development environments.',
    icon: 'ianbunagDock',
    url: process.env.DOCK_NPM_URL,
  },
  swagger: {
    display: 'Swagger',
    description: 'OpenAPI design and documentation tool.',
    icon: 'swagger',
    logoURL: 'logos/swagger.svg',
    url: 'https://swagger.io',
  },
  jupyter: {
    display: 'Jupyter',
    description: 'Interactive computing notebook environment.',
    icon: 'jupyter',
    url: 'https://jupyter.org',
  },
})

export const UIlibraries = mapTechnology({
  vuetify: {
    display: 'Vuetify',
    description: 'Material design framework for Vue.',
    icon: 'mdiVuetify',
    logoURL: 'logos/vuetify.svg',
    url: 'https://vuetifyjs.com',
  },
  'bootstrap-vue': {
    display: 'BootstrapVue',
    description: 'Bootstrap v4 framework for Vue.',
    icon: 'bootstrapVue',
    logoURL: 'logos/bootstrap-vue.svg',
    url: 'https://bootstrap-vue.org',
  },
  bootstrap: {
    display: 'Bootstrap',
    description: 'Front-end framework for building responsive websites.',
    icon: 'mdiBootstrap',
    url: 'https://getbootstrap.com',
  },
})

export const frontEndFrameworks = mapTechnology({
  nuxt: {
    display: 'Nuxt',
    description: 'Vue universal applications framework.',
    icon: 'mdiNuxt',
    logoURL: 'logos/nuxt.svg',
    url: 'https://nuxtjs.org',
  },
  vue: {
    display: 'Vue',
    description: 'Progressive JavaScript framework.',
    icon: 'mdiVuejs',
    logoURL: 'logos/vue.svg',
    url: 'https://vuejs.org',
  },
  react: {
    display: 'React',
    description: 'Library for building user interfaces.',
    icon: 'mdiReact',
    logoURL: 'logos/react.svg',
    url: 'https://react.dev',
  },
  reactNative: {
    display: 'React Native',
    description: 'The React Framework for mobile.',
    icon: 'reactNative',
    logoURL: 'logos/react-native.svg',
    url: 'https://reactnative.dev',
  },
  nextjs: {
    display: 'Next.js',
    description: 'The React Framework for the Web.',
    icon: 'nextjs',
    logoURL: 'logos/nextjs.svg',
    url: 'https://nextjs.org',
  },
})

export const backEndFrameworks = mapTechnology({
  fastify: {
    display: 'Fastify',
    description: 'Fast and low overhead web framework.',
    icon: 'fastify',
    logoURL: 'logos/fastify.svg',
    url: 'https://www.fastify.io',
  },
  express: {
    display: 'Express',
    description: 'Standard server framework for Node.js.',
    icon: 'express',
    logoURL: 'logos/express.svg',
    url: 'https://expressjs.com',
  },
  lumen: {
    display: 'Lumen',
    description: 'Fast micro-framework by Laravel.',
    icon: 'lumen',
    logoURL: 'logos/lumen.svg',
    url: 'https://lumen.laravel.com',
  },
  'aws-chalice': {
    display: 'AWS Chalice',
    description: 'Serverless applications framework.',
    icon: 'awsChalice',
    logoURL: 'logos/aws-chalice.svg',
    url: 'https://aws.github.io/chalice',
  },
})

export const testFrameworks = mapTechnology({
  phpunit: {
    display: 'PHPUnit',
    description: 'Unit testing framework for PHP.',
    icon: 'phpunit',
    logoURL: 'logos/phpunit.svg',
    url: 'https://phpunit.de/',
  },
  jest: {
    display: 'Jest',
    description: 'Simple JavaScript testing framework.',
    icon: 'jest',
    logoURL: 'logos/jest.svg',
    url: 'https://jestjs.io',
  },
  cypress: {
    display: 'Cypress',
    description: 'Browser testing framework.',
    icon: 'cypress',
    logoURL: 'logos/cypress.svg',
    url: 'https://www.cypress.io/',
  },
  vitest: {
    display: 'Vitest',
    description: 'Vite-native JavaScript testing framework.',
    icon: 'vitest',
    logoURL: 'logos/vitest.svg',
    url: 'https://vitest.dev/',
  },
})

export const databases = mapTechnology({
  dynamodb: {
    display: 'AWS DynamoDB',
    description: 'Managed NoSQL database service.',
    icon: 'awsDynamodb',
    logoURL: 'logos/aws-dynamodb.svg',
    url: 'https://aws.amazon.com/dynamodb/',
  },
  mysql: {
    display: 'MySQL',
    description: 'Popular open-source relational database.',
    icon: 'mysql',
    logoURL: 'logos/mysql.svg',
    url: 'https://www.mysql.com',
  },
  postgresql: {
    display: 'PostgreSQL',
    description: 'Advanced open-source relational database.',
    icon: 'postgresql',
    logoURL: 'logos/postgresql.svg',
    url: 'https://www.postgresql.org/',
  },
  redis: {
    display: 'Redis',
    description: 'In-memory data store and cache.',
    icon: 'redis',
    logoURL: 'logos/redis.svg',
    url: 'https://redis.io/',
  },
  elasticsearch: {
    display: 'Elasticsearch',
    description: 'Distributed search and analytics engine.',
    icon: 'elasticsearch',
    logoURL: 'logos/elasticsearch.svg',
    url: 'https://www.elastic.co/elasticsearch',
  },
})

export const serverManagement = mapTechnology({
  nginx: {
    display: 'NGINX',
    description: 'HTTP server and reverse proxy.',
    icon: 'nginx',
    logoURL: 'logos/nginx.svg',
    url: 'https://www.nginx.com',
  },
  xampp: {
    display: 'XAMPP',
    description: 'Web server package for local development.',
    icon: 'xampp',
    url: 'https://www.apachefriends.org/index.html',
  },
  pm2: {
    display: 'PM2',
    description: 'Process manager for Node.js.',
    icon: 'pm2',
    logoURL: 'logos/pm2.png',
    url: 'https://pm2.keymetrics.io',
  },
})

export const aiTools = mapTechnology({
  codex: {
    display: 'ChatGPT Codex',
    description: 'AI coding agent by OpenAI.',
    icon: 'chatgptCodex',
    logoURL: 'logos/chatgpt-codex.svg',
    url: 'https://openai.com/codex/',
  },
  claude: {
    display: 'Claude Code',
    description: 'AI coding agent by Anthropic.',
    icon: 'claude',
    logoURL: 'logos/claude.svg',
    url: 'https://claude.ai',
  },
  gemini: {
    display: 'Google Gemini',
    description: 'AI assistant by Google.',
    icon: 'gemini',
    logoURL: 'logos/gemini.svg',
    url: 'https://gemini.google.com',
  },
  antigravity: {
    display: 'Google Antigravity',
    description: 'Agentic AI development platform by Google.',
    icon: 'antigravity',
    logoURL: 'logos/antigravity.svg',
    url: 'https://antigravity.google',
  },
  'github-copilot': {
    display: 'GitHub Copilot',
    description: 'AI coding assistant by GitHub.',
    icon: 'githubCopilot',
    logoURL: 'logos/github-copilot.svg',
    url: 'https://github.com/features/copilot',
  },
  junie: {
    display: 'Junie',
    description: 'AI coding agent by JetBrains.',
    icon: 'junie',
    logoURL: 'logos/junie.svg',
    url: 'https://www.jetbrains.com/junie',
  },
  notebooklm: {
    display: 'Gemini Notebook',
    description: 'AI research and note-taking tool by Google.',
    icon: 'geminiNotebook',
    logoURL: 'logos/gemini-notebook.svg',
    url: 'https://notebook.google',
  },
  windsurf: {
    display: 'Windsurf',
    description: 'AI code editor by Codeium.',
    icon: 'windsurf',
    logoURL: 'logos/windsurf.svg',
    url: 'https://windsurf.com',
  },
})

export const applications = mapTechnology({
  catalyst: {
    display: 'Catalyst',
    description: 'Cybersecurity incident response platform.',
    icon: 'catalyst',
    logoURL: 'logos/catalyst.svg',
    url: 'https://catalyst.security-brewery.com',
  },
  splunk: {
    display: 'Splunk',
    description: 'Data analytics and security monitoring platform.',
    icon: 'splunk',
    logoURL: 'logos/splunk.svg',
    url: 'https://www.splunk.com/',
  },
  'vs-code': {
    display: 'Visual Studio Code',
    description: 'Code editor by Microsoft.',
    icon: 'mdiMicrosoftVisualStudioCode',
    logoURL: 'logos/vs-code.svg',
    url: 'https://code.visualstudio.com/',
  },
  docker: {
    display: 'Docker',
    description: 'Container management toolkit.',
    icon: 'mdiDocker',
    logoURL: 'logos/docker.svg',
    url: 'https://www.docker.com',
  },
  kubernetes: {
    display: 'Kubernetes',
    description: 'Container management platform.',
    icon: 'mdiKubernetes',
    logoURL: 'logos/kubernetes.svg',
    url: 'https://kubernetes.io',
  },
  photopea: {
    display: 'Photopea',
    description: 'Web-based image editing software.',
    icon: 'photopea',
    url: 'https://www.photopea.com',
  },
  'autodesk-maya': {
    display: 'Autodesk Maya',
    description: '3D modeling and animation software.',
    icon: 'autodeskMaya',
    url: 'https://www.autodesk.com/products/maya',
  },
  'adobe-photoshop': {
    display: 'Adobe Photoshop',
    description: 'Raster graphics editing software.',
    icon: 'adobePhotoshop',
    url: 'https://www.adobe.com/products/photoshop.html',
  },
  'adobe-illustrator': {
    display: 'Adobe Illustrator',
    description: 'Vector graphics editing software.',
    icon: 'adobeIllustrator',
    url: 'https://www.adobe.com/products/illustrator.html',
  },
  'adobe-premier-pro': {
    display: 'Adobe Premier Pro',
    description: 'Video editing software.',
    icon: 'adobePremierPro',
    url: 'https://www.adobe.com/products/premiere.html',
  },
  'adobe-after-effects': {
    display: 'Adobe After Effects',
    description: 'Visual effects and motion graphics software.',
    icon: 'adobeAfterEffects',
    url: 'https://www.adobe.com/products/aftereffects.html',
  },
  'adobe-audition': {
    display: 'Adobe Audition',
    description: 'Audio editing software.',
    icon: 'adobeAudition',
    url: 'https://www.adobe.com/products/audition.html',
  },
  anaconda: {
    display: 'Anaconda',
    description: 'Python distribution for data science.',
    icon: 'anaconda',
    url: 'https://www.anaconda.com',
  },
  'davinci-resolve': {
    display: 'DaVinci Resolve',
    description: 'Video editing and color grading software.',
    icon: 'davinciResolve',
    url: 'https://www.blackmagicdesign.com/products/davinciresolve',
  },
  'ns-3': {
    display: 'ns-3',
    description: 'Discrete-event network simulator.',
    icon: 'ns3',
    url: 'https://www.nsnam.org',
  },
  wireshark: {
    display: 'Wireshark',
    description: 'Network protocol analyzer.',
    icon: 'wireshark',
    url: 'https://www.wireshark.org',
  },
})

export const providers = mapTechnology({
  ec2: {
    display: 'AWS EC2',
    description: 'Scalable virtual server service.',
    icon: 'awsEc2',
    logoURL: 'logos/aws-ec2.svg',
    url: 'https://aws.amazon.com/ec2/',
  },
  lambda: {
    display: 'AWS Lambda',
    description: 'Serverless compute service.',
    icon: 'awsLambda',
    logoURL: 'logos/aws-lambda.svg',
    url: 'https://aws.amazon.com/lambda/',
  },
  s3: {
    display: 'AWS S3',
    description: 'Scalable object storage service.',
    icon: 'awsS3',
    logoURL: 'logos/aws-s3.svg',
    url: 'https://aws.amazon.com/s3/',
  },
  sqs: {
    display: 'AWS SQS',
    description: 'Managed message queue service.',
    icon: 'awsSqs',
    logoURL: 'logos/aws-sqs.svg',
    url: 'https://aws.amazon.com/sqs/',
  },
  sns: {
    display: 'AWS SNS',
    description: 'Managed publish-subscribe messaging service.',
    icon: 'awsSns',
    logoURL: 'logos/aws-sns.svg',
    url: 'https://aws.amazon.com/sns/',
  },
  rds: {
    display: 'AWS RDS',
    description: 'Managed relational database service.',
    icon: 'awsRds',
    logoURL: 'logos/aws-rds.svg',
    url: 'https://aws.amazon.com/rds/',
  },
  ecs: {
    display: 'AWS ECS',
    description: 'Managed container orchestration service.',
    icon: 'awsEcs',
    logoURL: 'logos/aws-ecs.svg',
    url: 'https://aws.amazon.com/ecs/',
  },
  cloudfront: {
    display: 'AWS CloudFront',
    description: 'Content delivery network service.',
    icon: 'awsCloudfront',
    logoURL: 'logos/aws-cloudfront.svg',
    url: 'https://aws.amazon.com/cloudfront/',
  },
  alb: {
    display: 'AWS Application Load Balancer',
    description: 'Layer 7 HTTP/HTTPS load balancing service.',
    icon: 'awsAlb',
    logoURL: 'logos/aws-alb.svg',
    url: 'https://aws.amazon.com/elasticloadbalancing/application-load-balancer/',
  },
  'secrets-manager': {
    display: 'AWS Secrets Manager',
    description: 'Managed secrets storage and rotation service.',
    icon: 'awsSm',
    logoURL: 'logos/aws-sm.svg',
    url: 'https://aws.amazon.com/secrets-manager/',
  },
  cloudflare: {
    display: 'Cloudflare',
    description: 'Cloud connectivity and security platform.',
    icon: 'cloudflare',
    logoURL: 'logos/cloudflare.svg',
    url: 'https://www.cloudflare.com/',
  },
  datadog: {
    display: 'Datadog',
    description: 'Cloud monitoring and security platform.',
    icon: 'datadog',
    logoURL: 'logos/datadog.svg',
    url: 'https://www.datadoghq.com/',
  },
  cloudwatch: {
    display: 'AWS CloudWatch',
    description: 'Monitoring and observability service.',
    icon: 'awsCloudwatch',
    logoURL: 'logos/aws-cloudwatch.svg',
    url: 'https://aws.amazon.com/cloudwatch/',
  },
  terraform: {
    display: 'Terraform',
    description: 'Infrastructure as code tool.',
    icon: 'mdiTerraform',
    logoURL: 'logos/terraform.svg',
    url: 'https://www.terraform.io/',
  },
  ansible: {
    display: 'Ansible',
    description: 'IT automation and configuration management tool.',
    icon: 'mdiAnsible',
    logoURL: 'logos/ansible.svg',
    url: 'https://www.redhat.com/en/ansible-collaborative',
  },
  github: {
    display: 'GitHub',
    description: 'Source code management platform.',
    icon: 'mdiGithub',
    logoURL: 'logos/github.svg',
    url: 'https://github.com/',
  },
  gitlab: {
    display: 'GitLab',
    description: 'Single tool for the DevOps lifecycle.',
    icon: 'mdiGitlab',
    logoURL: 'logos/gitlab.svg',
    url: 'https://gitlab.com',
  },
  'amazon-web-services': {
    display: 'Amazon Web Services',
    description: 'Cloud computing platform by Amazon.',
    icon: 'mdiAws',
    logoURL: 'logos/aws.svg',
    url: 'https://aws.amazon.com',
  },
  'google-cloud': {
    display: 'Google Cloud Platform',
    description: 'Cloud computing platform by Google.',
    icon: 'mdiGoogleCloud',
    logoURL: 'logos/google-cloud.svg',
    url: 'https://cloud.google.com',
  },
  circleci: {
    display: 'CircleCI',
    description: 'Continuous integration platform.',
    icon: 'circleCI',
    logoURL: 'logos/circle-ci.svg',
    url: 'https://circleci.com/',
  },
  npm: {
    display: 'NPM',
    description: 'Package manager for JavaScript',
    icon: 'mdiNpm',
    url: 'https://www.npmjs.com',
  },
  transifex: {
    display: 'Transifex',
    description: 'Localization platform.',
    icon: 'mdiWebPlus',
    url: 'https://transifex.com',
  },
  heap: {
    display: 'Heap',
    description: 'Product analytics platform.',
    icon: 'mdiWebPlus',
    url: 'https://heap.io',
  },
  intercom: {
    display: 'Intercom',
    description: 'Customer communication platform.',
    icon: 'mdiWebPlus',
    url: 'https://intercom.com',
  },
})

export const methodologies = mapTechnology({
  'back-end-development': {
    display: 'Back-End Development',
    description: 'Building services, APIs and data systems.',
    logoURL: 'logos/back-end-development.svg',
    icon: 'backEndDevelopment',
  },
  'front-end-development': {
    display: 'Front-End Development',
    description: 'Building accessible user interfaces.',
    logoURL: 'logos/front-end-development.svg',
    icon: 'frontEndDevelopment',
  },
  'test-driven-development': {
    display: 'Test-Driven Development (TDD)',
    description: 'Writing tests before production code.',
    logoURL: 'logos/test-driven-development.svg',
    icon: 'testDrivenDevelopment',
  },
  kanban: {
    display: 'Kanban',
    description: 'Visual workflow management method.',
    logoURL: 'logos/kanban.svg',
    icon: 'kanban',
  },
  agile: {
    display: 'Agile Methodologies',
    description: 'Iterative approach to delivering value.',
    logoURL: 'logos/agile-methodologies.svg',
    icon: 'agileMethodologies',
  },
})

export const kataProviders = mapTechnology({
  leetcode: {
    display: 'LeetCode',
    description: 'Algorithm challenge website to practice and improve skills.',
    icon: 'leetcode',
    url: 'https://leetcode.com/',
  },
  codewars: {
    display: 'Codewars',
    description: 'Coding practice website for all programming levels.',
    icon: 'codewars',
    url: 'https://www.codewars.com/',
  },
  tryhackme: {
    display: 'TryHackMe',
    description: 'Hands-on cyber security training platform.',
    icon: 'tryhackme',
    url: 'https://tryhackme.com/',
  },
})

export const technologies = {
  ...languages,
  ...developmentTools,
  ...UIlibraries,
  ...frontEndFrameworks,
  ...backEndFrameworks,
  ...testFrameworks,
  ...databases,
  ...serverManagement,
  ...aiTools,
  ...applications,
  ...providers,
  ...methodologies,
  ...kataProviders,
}

export function createTechnologyLink (
  technologyKey: keyof typeof technologies,
): string {
  const { display, url = '' } = technologies[technologyKey]

  return createAccessibleLink(display, url)
}
