import { z, defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "src/data/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    date: z.string().date(),
    image: z.string().optional(),
    tags: z.array(z.string()),
  }),
});

const Basics = z.object({
  name: z.string().trim().min(1, { message: "Name is Required" }),
  label: z.string().trim().min(1, { message: "Label is Required" }),
  image: z.string(),
  email: z
    .string()
    .trim()
    .min(1, { message: "Email is Required" })
    .email("Invalid Email"),
  phone: z.string(),
  url: z.string(),
  summary: z.string(),
  location: z.object({
    address: z.string(),
    postalCode: z.string(),
    city: z.string(),
    countryCode: z.string(),
    region: z.string(),
  }),
  profiles: z.array(
    z.object({
      network: z.string(),
      username: z.string(),
      url: z.string(),
    })
  ),
});

const Work = z.array(
  z.object({
    // id: z.string(),
    organization: z.string().trim().min(1, { message: "Name is Required" }),
    location: z.string().optional(),
    description: z.string().optional(),
    position: z.string(),
    url: z.string(),
    startDate: z.string(),
    // isWorkingHere: z.boolean(),
    endDate: z.union([z.string(), z.null()]),
    summary: z.string(),
    // years: z.string(),
    highlights: z.array(z.string()),
    skills: z.array(z.string()).optional(),
  })
);

const Volunteer = z.array(
  z.object({
    // id: z.string(),
    organization: z.string().trim().min(1, { message: "Name is Required" }),
    position: z.string().trim().min(1, { message: "Position is Required" }),
    url: z.string(),
    startDate: z.string(),
    // isVolunteerHere: z.boolean().optional(),
    endDate: z.union([z.string(), z.null()]),
    summary: z.string().optional(),
    highlights: z.array(z.string()).optional(),
    skills: z.array(z.string()).optional(),
  })
);

const Education = z.array(
  z.object({
    // id: z.string(),
    institution: z.string().trim().min(1, { message: "Name is Required" }),
    url: z.string(),
    area: z.string(),
    studyType: z.string(),
    startDate: z.string(),
    // isStudyingHere: z.boolean(),
    endDate: z.union([z.string(), z.null()]),
    score: z.string(),
    courses: z.array(z.string().optional()).optional(),
  })
);

const Awards = z.array(
  z.object({
    // id: z.string(),
    title: z.string().trim().min(1, { message: "Title is Required" }),
    date: z.string(),
    awarder: z.string(),
    summary: z.string().optional(),
    url: z.string().optional(),
  })
);

const Certificates = z.array(
  z.object({
    // id: z.string(),
    name: z.string().trim().min(1, { message: "Name is Required" }),
    date: z.string(),
    issuer: z.string(),
    url: z.string().optional(),
  })
);

const Skills = z.array(
  z.object({
    // id: z.string(),
    name: z.string().trim().min(1, { message: "Name is Required" }),
    level: z.string(),
    keywords: z.array(z.string()),
  })
);

const Interests = z.array(
  z.object({
    // id: z.string(),
    name: z.string().trim().min(1, { message: "Name is Required" }),
    summary: z.string().optional(),
    keywords: z.array(z.string()),
    })
);

const References = z.array(
  z.object({
    // id: z.string(),
    name: z.string().trim().min(1, { message: "Name is Required" }),
    reference: z.string().trim().min(1, { message: "Reference is Required" }),
  })
);

const Projects = z.array(
  z.object({
    // id: z.string(),
    name: z.string().trim().min(1, { message: "Name is Required" }),
    startDate: z.string(),
    endDate: z.union([z.string(), z.null()]),
    description: z.string(),
    highlights: z.array(z.string()),
    url: z.string(),
  })
);

/* --- */
const ProfileSchema = z.object({
  network: z.string(),
  username: z.string(),
  url: z.string().url(),
});

const LocationSchema = z.object({
  address: z.string(),
  postalCode: z.string(),
  city: z.string(),
  countryCode: z.string(),
  region: z.string(),
});

const BasicsSchema = z.object({
  name: z.string(),
  label: z.string(),
  image: z.string().optional(), // You can add .url() if it's a URL
  email: z.string().email(),
  phone: z.string(),
  url: z.string().url(),
  summary: z.string(),
  location: LocationSchema,
  profiles: z.array(ProfileSchema),
});

const WorkSchema = z.object({
  name: z.string(),
  position: z.string(),
  startDate: z.string().refine(date => !isNaN(Date.parse(date)), {
    message: "Invalid start date format"
  }),
  endDate: z.string().refine(date => !isNaN(Date.parse(date)), {
    message: "Invalid end date format"
  }),
});

const ResumeSchema = z.object({
  // basics: BasicsSchema.optional(),
  work: z.array(z.object({
    name: z.string(),
    position: z.string(),
    startDate: z.string().refine(date => !isNaN(Date.parse(date)), {
      message: "Invalid start date format"
    }),
    endDate: z.string().refine(date => !isNaN(Date.parse(date)), {
      message: "Invalid end date format"
    }),
  })),
});
/* --- */

const cvBasics = defineCollection({
  loader: file("src/data/cv/resume2.json",
    { parser: (text) => JSON.parse(text).basics })
})


// const cv = defineCollection({
//   loader: file("src/data/cv/resume2.json"),
//   schema: z.object({
//     // basics: BasicsSchema,
//     WorkSchema,
//     // work: Work.optional(),
//     // volunteer: Volunteer.optional(),
//     // education: Education.optional(),
//     // awards: Awards.optional(),
//     // certificates: Certificates.optional(),
//     // skills: Skills.optional(),
//     // technical_skills: Skills.optional(),
//     // interests: Interests.optional(),
//     // references: References.optional(),
//     // projects: Projects.optional(),
//   }),
// });

// Expose your defined collection to Astro
// with the `collections` export
export const collections = { blog, cvBasics };