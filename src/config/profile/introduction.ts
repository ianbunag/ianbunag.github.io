/**
 * Separated to own module so that it may be imported from nuxt config without
 *  module aliasing
 */

const constant =
  'I am a software engineer with six years of production experience building scalable systems, now pursuing an M.S. in Software Engineering (Cloud & Cybersecurity) at San José State University. I am seeking a Summer 2027 internship in Software Engineering, Application Security, or Cloud Security and DevSecOps.'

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
