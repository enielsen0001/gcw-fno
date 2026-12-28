// src/sanity/lib/queries.ts
import { groq } from "next-sanity";

// Fragment for repeated card data to keep things DRY across Work grids
const WORK_CARD_FIELDS = groq`
  _id,
  "slug": slug.current,
  title,
  subtitle,
  cardDescription,
  tags,
  featuredMetric,
  context {
    role,
    industry,
    timeline
  }
`;


// Fetch all work pieces for the main portfolio index page
export const ALL_CASE_STUDIES_QUERY = groq`
  *[_type == "work"] | order(_createdAt desc) {
    ${WORK_CARD_FIELDS}
  }
`;

// Fetch a subset of work for the homepage preview layout
export const CASE_STUDIES_PREVIEW_QUERY = groq`
  *[_type == "work"] | order(_createdAt desc) [0...4] {
    ${WORK_CARD_FIELDS}
  }
`;

// Fetch a single work profile deep dive by slug
export const CASE_STUDY_BY_SLUG_QUERY = groq`
  *[_type == "work" && slug.current == $slug][0] {
    ...
  }
`;

const POST_CARD_FIELDS = groq`
  _id,
  "slug": slug.current,
  title,
  format,
  publishedAt,
  updatedAt,
  excerpt,
  featured,
  topics[] -> {
    _id,
    title,
    "slug": slug.current
  }
`;

export const ALL_POSTS_QUERY = groq`
  *[_type == "post"] | order(publishedAt desc) {
    ${POST_CARD_FIELDS}
  }
`;

export const POST_BY_SLUG_QUERY = groq`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    "slug": slug.current,
    title,
    format,
    publishedAt,
    updatedAt,
    excerpt,
    topics[] -> {
      _id,
      title,
      "slug": slug.current,
      description
    },
    body,
    relatedWork -> {
      title,
      "slug": slug.current
    },
    linkedinUrl,
    featured
  }
`;
