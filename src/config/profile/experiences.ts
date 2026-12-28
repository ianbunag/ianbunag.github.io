import { associations } from '~/config/associations'
import { createUnorderedList } from '~/lib/config'
import { createPeriod } from '~/lib/config/profile'

import { ExperienceType } from '@/config/profile'

import type { Experience, Experiences } from '@/config/profile'

type ReferencedExperience = Override<
  Experience,
  {
    association: keyof typeof associations,
    intermediary?: keyof typeof associations,
  }
>
type ReferencedExperiences = Array<ReferencedExperience>

function mapReferencedExperiences (
  referencedExperiences: ReferencedExperiences,
): Experiences {
  return referencedExperiences.map((referencedExperience) => {
    const {
      association,
      intermediary,
      ...experience
    } = referencedExperience

    return {
      ...experience,
      association: associations[association],
      intermediary: intermediary ? associations[intermediary] : undefined,
    }
  })
}

export const experiences = mapReferencedExperiences([
  {
    role: 'Master of Science in Software Engineering | GPA: 3.9',
    type: ExperienceType.STUDIES,
    association: 'sjsu',
    period: {
      start: createPeriod(2026, 'January'),
    },
    description: createUnorderedList(['Relevant Coursework: Software Systems Engineering, Enterprise Software Platforms, Virtualization Technologies, Computer Network Design, Software Security Technologies, Data Mining.']),
  },
  {
    role: 'Senior Software Developer',
    type: ExperienceType.FULL_TIME_JOB,
    association: 'lightspeed',
    intermediary: 'inform-group',
    period: {
      start: createPeriod(2025, 'January'),
      end: createPeriod(2025, 'December'),
    },
    description: createUnorderedList([
      'Engineered a PHP store credit feature using Redis idempotency keys and PostgreSQL transactions to prevent race conditions, shipping with zero double-spend incidents.',
      'Modernized the React and PHP authentication flow for 10,000+ accounts using feature flags and Datadog monitoring, resolving an OTP bypass with a Redis state machine and shipping TOTP and email MFA with zero rollbacks.',
    ]),
  },
  {
    role: 'Software Developer II',
    type: ExperienceType.FULL_TIME_JOB,
    association: 'lightspeed',
    intermediary: 'inform-group',
    period: {
      start: createPeriod(2023, 'April'),
      end: createPeriod(2024, 'December'),
    },
    description: createUnorderedList([
      'Cut back-office migration time from 3 days to 30 minutes for Implementation Specialists by building an in-memory pipeline with TypeScript, Node.js, Next.js, and Docker, using OIDC authentication and PostgreSQL for safe retries and audit logs.',
      'Shipped a React Native mobile app for 5,000+ global restaurant managers, integrating and updating Java and Python REST APIs to serve aggregated analytics.',
    ]),
  },
  {
    role: 'Software Developer I',
    type: ExperienceType.FULL_TIME_JOB,
    association: 'lightspeed',
    intermediary: 'inform-group',
    period: {
      start: createPeriod(2021, 'November'),
      end: createPeriod(2023, 'March'),
    },
    description: createUnorderedList([
      'Implemented serverless GraphQL APIs and event-driven AWS workflows (Lambda, SQS, RDS, S3, Secrets Manager) in TypeScript and Terraform for an inventory platform serving 15,000+ restaurants to automate stock tracking and supply ordering.',
      'Reduced Cypress end-to-end test runtime from 45 to 15 minutes in the CircleCI CI/CD pipeline using parallel sharding.',
    ]),
  },
  {
    role: 'Full Stack Engineer',
    type: ExperienceType.FULL_TIME_JOB,
    association: 'importgenius',
    intermediary: 'code-ninja',
    period: {
      start: createPeriod(2019, 'June'),
      end: createPeriod(2021, 'July'),
    },
    description: createUnorderedList([
      'Migrated 2,000+ enterprise clients across 20 legacy and current plans from PHP/MySQL to Recurly in Node.js with zero billing downtime, syncing subscription state via webhooks.',
      'Developed Express APIs and Elasticsearch queries powering global trade search in Vue and Nuxt.',
    ]),
  },
  {
    role: 'Full Stack Engineering Intern',
    type: ExperienceType.INTERNSHIP,
    association: 'importgenius',
    intermediary: 'code-ninja',
    period: {
      start: createPeriod(2018, 'September'),
      end: createPeriod(2018, 'December'),
    },
    description: '',
  },
  {
    role: 'Bachelor of Science in Information Technology',
    type: ExperienceType.STUDIES,
    association: 'feu-tech',
    period: {
      start: createPeriod(2014, 'July'),
      end: createPeriod(2019, 'March'),
    },
    description: '',
  },
])
