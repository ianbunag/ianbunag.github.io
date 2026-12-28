import { icons } from '~/config/icons'

import type { Skill, Skills } from '@/config/profile'

type ReferencedSkill = Override<
  Skill,
  {
    icon: keyof typeof icons,
  }
>
type ReferencedSkills = Array<ReferencedSkill>

function mapReferencedSkills (referencedSkills: ReferencedSkills): Skills {
  return referencedSkills.map(referencedSkill => ({
    ...referencedSkill,
    icon: icons[referencedSkill.icon],
  }))
}

export const skills = mapReferencedSkills([
  {
    name: 'Full-Stack Software Engineering',
    description: 'I build scalable web applications, APIs, and distributed backend services for high-volume transaction systems. I deliver across frontend and backend stacks with automated test coverage and reliable data modeling.',
    icon: 'mdiLayersOutline',
    order: 1,
  },
  {
    name: 'Application Security',
    description: 'I embed security throughout the software lifecycle, from authentication hardening to vulnerability detection. I engineer resilient auth flows with OIDC, JWT, and MFA while building automated tools to catch web flaws early.',
    icon: 'mdiShieldLockOutline',
    order: 2,
  },
  {
    name: 'Cloud Infrastructure & DevSecOps',
    description: 'I provision multi-AZ AWS infrastructure using Terraform and Docker. I build fast, hardened CI/CD pipelines in GitHub Actions and CircleCI with secret scanning, secrets management, and production observability.',
    icon: 'mdiCloudSyncOutline',
    order: 3,
  },
])
