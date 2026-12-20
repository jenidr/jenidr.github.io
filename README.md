# From Complexity to Clarity

Personal portfolio of a Technical Business Analyst with a background in Quality Analysis, exploring product thinking, developer experience, internal platforms and data-informed decisions.

**Website:** https://jenidr.github.io/

## About This Website

This portfolio shares professional case studies, personal reflections and learning experiments.

It is built with Jekyll and GitHub Pages, using Markdown, HTML, CSS and vanilla JavaScript.

The website aims to be accessible, responsive and easy to maintain.

## Website Structure

| Location | Purpose |
| --- | --- |
| `index.md` | Homepage |
| `about.md` | About Me |
| `ai-transparency.md` | AI use and transparency |
| `_case_studies/` | Individual case studies |
| `_insights/` | Articles and reflections |
| `case-studies/index.md` | Case studies landing page |
| `ideas-and-insights/index.md` | Ideas & Insights landing page |
| `_layouts/` | Shared page layouts |
| `_includes/` | Reusable Jekyll components |
| `assets/style.css` | Website styling |
| `assets/js/` | Interactive functionality |
| `assets/images/` | Images and charts |
| `assets/files/` | Public downloadable files |

## Run Locally

Requirements:

- Ruby (see `.ruby-version`)
- Bundler

Install dependencies:

    bundle install

Start the local development server:

    bundle exec jekyll serve

Open:

http://localhost:4000/

Jekyll generates the website in `_site/`. This folder is not intended to be tracked in Git.

## Updating the Website

### Add a Case Study

1. Create a Markdown file inside `_case_studies/`.
2. Add front matter with a title, summary, topic, permalink and order.
3. Write the content using the existing case studies as a reference.
4. The case study appears automatically on the collection page.

### Add an Article

1. Create a Markdown file inside `_insights/`.
2. Include title, summary, topic, publication date and permalink in its front matter.
3. Add the article content.
4. The article appears automatically on Ideas & Insights.

### Update the CV

Replace the existing public CV PDF in `assets/files/`, keeping its current filename.

The website links to that file, so no page edits are needed when the PDF is replaced.

### Update Styles or Behaviour

- Edit `assets/style.css` for visual changes.
- Edit `assets/js/` for interactive behaviour.
- Use `_includes/` for reusable elements.

Avoid duplicating styles or functionality unnecessarily.

## Accessibility

Accessibility is a core consideration of this portfolio.

The website aims to meet WCAG 2.2 AA requirements and strives towards AAA where practical.

Key considerations include:

- Semantic HTML
- Keyboard navigation and visible focus indicators
- High-contrast text and controls
- Responsive layouts and readable typography
- Accessible tables, images and charts
- Clear link descriptions

Accessibility should be reviewed whenever new content or functionality is introduced.

## AI Use & Transparency

AI tools have supported aspects of writing, learning, analysis and website development.

Professional experiences and contributions are distinguished from synthetic examples and learning exercises.

See the [AI Use & Transparency page](https://jenidr.github.io/ai-transparency/) for more information.
