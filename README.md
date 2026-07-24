# Rai Muhammad Haider Portfolio

A responsive React portfolio website for Rai Muhammad Haider, built to present personal information, skills, experience, education, projects, resume details, and contact options in a polished, modern layout.

## Overview

This repository contains a personal portfolio application created with React and Create React App. The app is driven primarily by `src/portfolio.js`, which defines the site content such as the greeting section, social profiles, resume link, skills, experience, education, projects metadata, and contact information.

The application uses route-based navigation to render separate pages for the home experience, open source work, education, resume, projects, and contact section.

## Features

- Responsive portfolio homepage with introduction and social media links
- Skills section with categorized technology highlights
- Projects page that renders GitHub repository cards from local JSON data
- Open source metrics page powered by GitHub GraphQL data fetched through the included script
- Resume page with a local PDF viewer
- Contact form submission using Web3Forms
- Theme-based styling through a centralized theme configuration

## Technology Stack

The current project uses the following libraries and tools that are present in the repository:

- React
- React Router
- Styled Components
- Base Web / Styletron
- React Reveal
- React Bootstrap
- Chart.js and `react-chartjs-2`
- `react-pdf` and `pdfjs-dist`
- Apollo Boost and GraphQL
- `node-fetch`
- `react-scripts`

## Project Structure

- `src/portfolio.js` — main content source for the portfolio data
- `src/pages/` — application pages such as home, resume, projects, contact, and education
- `src/containers/` — organized page sections and layout containers
- `src/components/` — reusable UI components like header, footer, buttons, cards, and social media
- `src/shared/opensource/` — generated GitHub data JSON files used by the open source sections
- `git_data_fetcher.mjs` — script used to fetch GitHub GraphQL data and write the local JSON files
- `public/` — static site assets and metadata
- `src/assets/docs/` — local resume material

## Installation

### Prerequisites

- Node.js
- npm

### Install dependencies

```bash
npm install
```

## Environment Configuration

The app relies on environment variables for GitHub data fetching and the contact form.

1. Copy the example environment file:

```bash
cp env.example .env
```

2. Update `.env` with the required values:

```env
GITHUB_TOKEN=your_github_token
GITHUB_USERNAME=your_github_username
REACT_APP_WEB3FORMS_API_KEY=your_web3forms_access_key
```

### Notes

- `GITHUB_TOKEN` and `GITHUB_USERNAME` are used by `git_data_fetcher.mjs`.
- `REACT_APP_WEB3FORMS_API_KEY` is used by the contact form.
- Keep these values private and do not commit them to version control.

## Running the Project

Start the development server:

```bash
npm start
```

Create a production build:

```bash
npm run build
```

## Refreshing GitHub Data

To regenerate the repository, issue, organization, and pinned project data used by the portfolio, run:

```bash
node git_data_fetcher.mjs
```

This writes updated JSON under `src/shared/opensource/`.

## Open Source Contributions

This project is open to community contributions. Bug fixes, new features, documentation improvements, UI/UX enhancements, performance work, and code-quality improvements are all welcome.

## Author

Name: Rai Muhammad Haider

GitHub: [https://github.com/RaiMuhammadHaider](https://github.com/RaiMuhammadHaider)

LinkedIn: [https://www.linkedin.com/in/raimuahmmadhaider/](https://www.linkedin.com/in/raimuahmmadhaider/)

Email: [raimuhammadalihaider@gmail.com](mailto:raimuhammadalihaider@gmail.com)

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
