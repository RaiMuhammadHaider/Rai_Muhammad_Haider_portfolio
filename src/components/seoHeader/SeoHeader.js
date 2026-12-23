import React from "react";
import { Helmet } from "react-helmet";
import {
  greeting,
  seo,
  socialMediaLinks,
  experience,
  contactPageData,
  certifications,
} from "../../portfolio.js";

const SITE_URL = (seo?.og?.url || "https://raimhaider.vercel.app").replace(
  /\/$/,
  ""
);
const SITE_NAME = "Rai Muhammad Haider";
const IMAGE_URL = `${SITE_URL}/icons/desc.png`;

// Page-specific head data. Every description uses only facts from portfolio.js.
const PAGES = {
  "/": {
    title: seo.title,
    description: seo.description,
    name: "Home",
  },
  "/experience": {
    title: "Experience | Rai Muhammad Haider, Full Stack Developer",
    description:
      "Work experience of Rai Muhammad Haider: full stack development with React, Next.js, TypeScript, NestJS and PostgreSQL, plus open source and community work.",
    name: "Experience",
  },
  "/education": {
    title: "Education and Certifications | Rai Muhammad Haider",
    description:
      "Education and certifications of Rai Muhammad Haider, including a BSCS from the University of Agriculture Faisalabad.",
    name: "Education",
  },
  "/projects": {
    title: "Projects | Rai Muhammad Haider, Full Stack Developer",
    description:
      "Featured full stack projects by Rai Muhammad Haider: a URL shortener API with Node.js, Express and PostgreSQL, an AI writing app, and more.",
    name: "Projects",
  },
  "/opensource": {
    title: "Open Source Contributions | Rai Muhammad Haider",
    description:
      "Open source contributions and organizations of Rai Muhammad Haider, with pull requests and issues on GitHub.",
    name: "Open Source",
  },
  "/contact": {
    title: "Contact | Hire Rai Muhammad Haider, Full Stack Developer",
    description:
      "Contact Rai Muhammad Haider about full stack development work. Email, LinkedIn and GitHub links and a contact form.",
    name: "Contact",
  },
  "/resume": {
    title: "Resume | Rai Muhammad Haider",
    description:
      "Resume of Rai Muhammad Haider, Full Stack Developer, with experience, education and skills.",
    name: "Resume",
  },
};

function currentPage() {
  const path = (window.location.pathname || "/").replace(/\/$/, "") || "/";
  return { path, data: PAGES[path] || PAGES["/"] };
}

function SeoHeader() {
  const { path, data: page } = currentPage();
  const canonical = `${SITE_URL}${path === "/" ? "/" : path}`;

  let sameAs = [];
  socialMediaLinks
    .filter(
      (media) =>
        !(media.link.startsWith("tel") || media.link.startsWith("mailto"))
    )
    .forEach((media) => {
      sameAs.push(media.link);
    });

  let mail = socialMediaLinks
    .find((media) => media.link.startsWith("mailto"))
    .link.substring("mailto:".length);
  let job = experience.sections
    ?.find((section) => section.work)
    ?.experiences?.at(0);

  const credentials = certifications.certifications.map((certification) => ({
    "@type": "EducationalOccupationalCredential",
    url: certification.certificate_link,
    name: certification.title,
    description: certification.subtitle,
  }));

  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: greeting.title,
    url: SITE_URL,
    image: IMAGE_URL,
    email: mail,
    ...(contactPageData.phoneSection?.subtitle
      ? { telephone: contactPageData.phoneSection.subtitle }
      : {}),
    sameAs: sameAs,
    jobTitle: job?.title,
    worksFor: job?.company
      ? { "@type": "Organization", name: job.company }
      : undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: contactPageData.addressSection?.locality,
      addressRegion: contactPageData.addressSection?.region,
      addressCountry: contactPageData.addressSection?.country,
      postalCode: contactPageData.addressSection?.postalCode,
      streetAddress: contactPageData.addressSection?.streetAddress,
    },
    hasCredential: credentials,
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#person` },
  };

  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${canonical}#profilepage`,
    url: canonical,
    name: page.title,
    description: page.description,
    dateModified: "2026-12-23",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: { "@id": `${SITE_URL}/#person` },
  };

  const breadcrumbs =
    path === "/"
      ? undefined
      : {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            {
              "@type": "ListItem",
              position: 2,
              name: page.name,
              item: canonical,
            },
          ],
        };

  const graph = [person, website, profilePage, breadcrumbs].filter(Boolean);
  const data = { "@context": "https://schema.org", "@graph": graph };

  return (
    <Helmet>
      <html lang="en" />
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={IMAGE_URL} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={IMAGE_URL} />
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}

export default SeoHeader;
