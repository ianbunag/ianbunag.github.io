/**
 * Separated to own module so that it may be imported from nuxt config without
 *  module aliasing
 */

const constant =
  'I am a software engineer with six years of experience building scalable applications, currently pursuing a Master of Science in Software Engineering at San José State University with a specialization in Cloud and Cybersecurity. My focus is embedding security throughout the software lifecycle with expertise in application security, container hardening, and DevSecOps pipelines for high-volume transaction systems. Drawing from my full-stack background architecting cloud-native platforms and optimizing CI/CD pipelines, I am actively seeking a Summer 2027 internship in Application Security, DevSecOps, Cloud Security, or Secure Software Engineering to protect and scale enterprise cloud infrastructure.'

function dynamic (): string {
  // const yearsOfExperience = moment()
  //   .diff(moment('June 01, 2019'), 'years', false)
  //   .toFixed(0)

  return constant
}

export const introduction = {
  constant,
  dynamic,
}
