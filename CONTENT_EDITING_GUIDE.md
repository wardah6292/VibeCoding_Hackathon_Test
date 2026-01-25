# Content Editing Guide

This guide explains how to edit and add content to your personalized academic website.

---

## Image Upload Instructions

### 1. Add Images to the Website

**Location:** Place images in `/images/` folder

```
images/
├── projects/
│   ├── project-1.jpg
│   ├── project-2.png
│   └── screenshot.jpg
├── cv/
│   ├── cv-visual.png
│   └── cv-header.jpg
└── posts/
    ├── 2024-research-fig1.png
    └── results.jpg
```

### 2. Reference Images in Content

**In Markdown files:**
```markdown
![Project screenshot]({{ site.baseurl }}/images/projects/project-1.jpg)

![CV Section]({{ site.baseurl }}/images/cv/cv-visual.png)
```

**In YAML front matter (for cards):**
```yaml
---
title: "My Project"
image: "/images/projects/project-1.jpg"  # Thumbnail for cards
---
```

**Image Best Practices:**
- JPG for photographs and complex images (smaller file size)
- PNG for screenshots and diagrams (lossless)
- Keep file sizes under 500KB (compress before uploading)
- Use descriptive filenames: `project-name-date.jpg` (not `image1.jpg`)
- Recommended sizes:
  - Project thumbnails: 400×300px
  - Hero images: 1200×600px
  - CV visual: 600×800px
  - Portfolio images: 600×400px

---

## Module 1: Theme System

**No content editing needed** - System is automated.

To customize colors, edit: `_sass/theme/_playful_light.scss` and `_sass/theme/_playful_dark.scss`

---

## Module 2: Hero Landing Page

**File to edit:** `index.md`

```markdown
---
layout: splash
permalink: /
is_home: true
hero_title: "Your Name"
hero_subtitle: "Academic Title or Role"
hero_description: "Brief description of your work and research interests"
hero_cta_1:
  label: "View My CV"
  url: "/cv/"
hero_cta_2:
  label: "Read My Publications"
  url: "/publications/"
hero_cta_3:
  label: "See My Projects"
  url: "/portfolio/"
---

Optional content below the hero section
```

**Edit these fields:**
- `hero_title` - Your name
- `hero_subtitle` - Title/position
- `hero_description` - Summary of your work
- `hero_cta_*` - Button labels and links

---

## Module 3: CV Hub

### 3A: Text CV

**File to edit:** `_pages/cv.md`

**Current structure:**
```markdown
---
title: "Curriculum Vitae"
layout: single
permalink: /cv/
---

{% include cv-hub.html %}
```

**To edit CV content, edit the file:** `_includes/cv-hub.html`

Find the text CV section:
```html
<div class="cv-text" id="text-cv">
  <section class="cv-section">
    <h2>Education</h2>
    <ul>
      <li>
        <strong>Ph.D. in Computer Science</strong><br>
        University Name • Year
      </li>
      <!-- Add more degrees -->
    </ul>
  </section>
  
  <section class="cv-section">
    <h2>Experience</h2>
    <!-- Similar structure -->
  </section>
</div>
```

**Edit by adding/removing `<li>` items:**
```html
<li>
  <strong>Position Title</strong><br>
  Organization • Start Year – End Year<br>
  Description of role and achievements
</li>
```

### 3B: Visual CV

**File to upload:** `files/VISUAL_CV.pdf` or image files

**Steps:**
1. Create your visual CV (use Canva, Adobe, Figma, or PowerPoint)
2. Export as PDF or JPG
3. Place in `/files/` folder
4. Edit `_includes/cv-hub.html` to reference it:

```html
<div class="cv-visual" id="visual-cv">
  <img src="{{ site.baseurl }}/files/VISUAL_CV.jpg" 
       alt="Visual CV showing experience timeline">
</div>
```

### 3C: Audio CV

**File to upload:** MP3 audio file

**Steps:**
1. Record your audio CV (use GarageBand, Audacity, or voice memo app)
2. Export as MP3 format
3. Place in `/files/` folder (e.g., `files/cv-audio.mp3`)
4. Edit `_includes/cv-hub.html`:

```html
<div class="cv-audio" id="audio-cv">
  <p><em>Listen to my audio CV introduction:</em></p>
  <audio controls aria-label="Audio CV recording">
    <source src="{{ site.baseurl }}/files/cv-audio.mp3" type="audio/mpeg">
    Your browser does not support the audio element.
  </audio>
  
  <details>
    <summary>View Transcript</summary>
    <p>
      Paste the full transcript of your audio CV here.
      This helps people who are deaf or hard of hearing.
    </p>
  </details>
</div>
```

---

## Module 4: Interactive Papers

**Location:** `_publications/` folder

### Add a New Publication

**Create file:** `_publications/YYYY-MM-DD-paper-title.md`

Example: `_publications/2024-12-15-deep-learning-vision.md`

**Content template:**
```yaml
---
title: "Paper Title Goes Here"
collection: publications
permalink: /publication/2024-12-15-paper-title
excerpt: "Brief summary of the paper (1-2 sentences)"
date: 2024-12-15
venue: "Journal of Machine Learning"
authors: "Your Name, Co-Author 1, Co-Author 2"
category: "Machine Learning"
volume: "42"
issue: "3"
pages: "123-145"
paperurl: "https://link-to-pdf.pdf"
arxiv_url: "https://arxiv.org/abs/1234.5678"
doi_url: "https://doi.org/10.1234/example"
github_url: "https://github.com/yourusername/project-repo"
---

Optional: Abstract or full text can go here (shown on individual paper page).
```

**Required fields:**
- `title` - Paper title
- `collection: publications` - Must say "publications"
- `permalink` - URL path
- `excerpt` - Short summary
- `date` - Publication date (YYYY-MM-DD format)
- `venue` - Where it was published
- `authors` - All authors (comma-separated)
- `category` - Paper category (e.g., "Machine Learning", "NLP", "Vision")

**Optional fields:**
- `paperurl` - Link to PDF
- `arxiv_url` - arXiv link
- `doi_url` - DOI link
- `github_url` - GitHub repo with code
- `volume`, `issue`, `pages` - Journal metadata

**Example with all fields:**
```yaml
---
title: "Attention is All You Need: Transformers in Computer Vision"
collection: publications
permalink: /publication/2024-06-01-transformers-vision
excerpt: "We explore how transformer architectures, originally developed for NLP, can be applied to computer vision tasks with state-of-the-art results."
date: 2024-06-01
venue: "International Conference on Computer Vision (ICCV)"
authors: "Jane Researcher, John Scholar, Alice Academician"
category: "Vision"
volume: "45"
issue: "2"
pages: "234-250"
paperurl: "https://example.com/paper.pdf"
arxiv_url: "https://arxiv.org/abs/2406.00001"
doi_url: "https://doi.org/10.1234/iccv.2024"
github_url: "https://github.com/researcher/transformers-vision"
---

Our abstract goes here. This section is optional.

You can include citations, figures, and more detailed information.
```

---

## Module 5: Interactive Projects

**Location:** `_portfolio/` folder

### Add a New Project

**Create file:** `_portfolio/YYYY-project-name.md`

Example: `_portfolio/2024-ai-chatbot.md`

**Content template:**
```yaml
---
title: "Project Title"
collection: portfolio
permalink: /portfolio/2024-ai-chatbot
excerpt: "Short description of what the project does (shown on project card)"
date: 2024-06-15
status: "Completed"
technologies: ["Python", "TensorFlow", "React"]
outcomes: 
  - "Achieved 95% accuracy on test dataset"
  - "Deployed to production serving 10,000+ users"
  - "Published findings in conference paper"
image: "/images/projects/chatbot-demo.png"
image_alt: "Screenshot of AI chatbot interface"
docs_url: "https://link-to-documentation"
github_url: "https://github.com/yourusername/project-repo"
live_url: "https://deployed-project-url.com"
---

# Project Details

## Overview
Detailed description of your project. Explain the problem, your approach, and results.

## Key Achievements
- Achievement 1
- Achievement 2
- Achievement 3

## Technical Stack
- Technology 1
- Technology 2
- Technology 3

## What I Learned
Description of lessons learned and skills gained.
```

**Required fields:**
- `title` - Project name
- `collection: portfolio` - Must say "portfolio"
- `permalink` - URL path
- `excerpt` - Short description
- `date` - Project date (YYYY-MM-DD format)
- `image` - Path to project image

**Recommended fields:**
- `status` - "Completed", "In Progress", "Archived"
- `technologies` - List of tech used (appears as tags)
- `outcomes` - List of key results (shown as bullet points)
- `image_alt` - Alt text for image (accessibility)
- `github_url` - Link to code
- `live_url` - Link to deployed project
- `docs_url` - Link to documentation

**Full example:**
```yaml
---
title: "Real-time Emotion Recognition System"
collection: portfolio
permalink: /portfolio/2024-emotion-recognition
excerpt: "Deep learning system that recognizes emotions from facial expressions in real-time video feeds with 94% accuracy."
date: 2024-09-20
status: "Completed"
technologies: ["Python", "OpenCV", "PyTorch", "Flask", "Docker"]
outcomes:
  - "Achieved 94% accuracy on custom emotion dataset"
  - "Deployed as real-time API with sub-100ms latency"
  - "Integrated into accessibility tool for user interaction feedback"
image: "/images/projects/emotion-recognition.png"
image_alt: "Demo showing face with emotion labels and confidence scores"
docs_url: "https://emotion-recognition-docs.readthedocs.io"
github_url: "https://github.com/yourusername/emotion-recognition"
live_url: "https://emotion-api.example.com"
---

## Problem Statement
Our research aimed to create an accurate, real-time emotion recognition system...

## Solution
We trained a convolutional neural network on the FER2013 dataset and optimized it for edge deployment...

## Results
- 94% accuracy on validation set
- <100ms inference time per frame
- Successfully integrated into accessibility application

## Technologies Used
- PyTorch for deep learning
- OpenCV for video processing
- Flask for REST API
- Docker for containerization
```

---

## Module 6: Navigation & Information Architecture

**File to edit:** `_data/navigation.yml`

**Current structure:**
```yaml
main:
  - title: "Home"
    url: /
  - title: "CV"
    url: /cv/
  - title: "Publications"
    url: /publications/
  - title: "Projects"
    url: /portfolio/
  - title: "Talks"
    url: /talks/
  - title: "Teaching"
    url: /teaching/
  - title: "Blog"
    url: /blog/
```

**To change the menu:**
1. Reorder items (move items up/down)
2. Add new items: `- title: "Name" | url: /path/`
3. Remove items: Delete the entire line
4. Rebuild Jekyll: `bundle exec jekyll build`

---

## Module 7: Blog/Posts

**Location:** `_posts/` folder

### Add a New Blog Post

**Create file:** `_posts/YYYY-MM-DD-post-title.md`

Example: `_posts/2024-12-15-research-findings.md`

**Content template:**
```yaml
---
title: "Blog Post Title"
date: 2024-12-15
categories: [research, machine-learning]
tags: [deep-learning, neural-networks]
excerpt: "Short summary of the blog post that appears in post listings"
---

# Main Heading

Start writing your blog post here. You can use Markdown formatting:

## Subheading

**Bold text** and *italic text* are supported.

- List item 1
- List item 2

```

**To include images in posts:**
```markdown
![Image description]({{ site.baseurl }}/images/posts/image-name.png)
```

---

## Quick Editing Workflow

### 1. Make Changes
- Edit files in your text editor (VS Code recommended)
- Save the file

### 2. Preview Changes
```bash
cd /Users/wardarashid/Documents/hackathon/VibeCoding_Hackathon_Test
bundle exec jekyll serve
```

Open `http://127.0.0.1:3000` in your browser to see changes live.

### 3. Upload Images
1. Create `images/projects/`, `images/cv/`, etc. folders as needed
2. Drag and drop image files into appropriate folder
3. Reference in Markdown: `![alt text]({{ site.baseurl }}/images/folder/filename.jpg)`

### 4. Rebuild and Deploy
```bash
bundle exec jekyll build
```

Then commit and push to GitHub for live deployment.

---

## File Naming Conventions

### Publications
- `YYYY-MM-DD-short-title.md`
- Example: `2024-06-15-deep-learning-survey.md`

### Projects
- `YYYY-project-name.md`
- Example: `2024-ai-chatbot.md`

### Blog Posts
- `YYYY-MM-DD-post-title.md`
- Example: `2024-12-15-research-findings.md`

### Images
- Use lowercase with hyphens: `project-name-screenshot.jpg`
- Include date for time-sensitive images: `2024-06-15-demo.png`

---

## Markdown Reference

```markdown
# H1 Heading
## H2 Heading
### H3 Heading

**Bold text**
*Italic text*
***Bold and italic***

- Bullet list
- Another item

1. Numbered list
2. Another item

[Link text](https://example.com)

![Image alt text](image-path.jpg)

> Blockquote for emphasis

`inline code`

```code block```

| Header 1 | Header 2 |
|----------|----------|
| Cell 1   | Cell 2   |
```

---

## Front Matter Fields Reference

### Publications
```yaml
title: string
collection: publications
permalink: /publication/YYYY-MM-DD-slug
excerpt: string
date: YYYY-MM-DD
venue: string
authors: comma-separated string
category: string (e.g., "Machine Learning", "NLP")
volume: string
issue: string
pages: string
paperurl: URL
arxiv_url: URL
doi_url: URL
github_url: URL
```

### Projects
```yaml
title: string
collection: portfolio
permalink: /portfolio/YYYY-slug
excerpt: string
date: YYYY-MM-DD
status: string (e.g., "Completed", "In Progress")
technologies: [list, of, strings]
outcomes: [list, of, strings]
image: /images/path/to/image.jpg
image_alt: string (accessibility)
docs_url: URL
github_url: URL
live_url: URL
```

### Posts
```yaml
title: string
date: YYYY-MM-DD
categories: [category1, category2]
tags: [tag1, tag2]
excerpt: string
```

---

## Troubleshooting

**Images not showing?**
- Check the image file exists in `/images/` folder
- Verify the path includes `{{ site.baseurl }}/` prefix
- Check file extension is lowercase: `.jpg` not `.JPG`

**New content not appearing?**
- Rebuild Jekyll: `bundle exec jekyll build`
- Check file naming convention matches
- Verify YAML front matter is correct (watch for spacing)

**Changes not reflecting in browser?**
- Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
- Clear browser cache
- Stop Jekyll server and restart

---

## Next Steps

1. **Add your CV content** - Edit `_includes/cv-hub.html` with your info
2. **Add your publications** - Create files in `_publications/`
3. **Add your projects** - Create files in `_portfolio/`
4. **Upload project images** - Place in `images/projects/`
5. **Customize home page** - Edit `hero_title`, `hero_subtitle` in `index.md`
6. **Test everything** - Run `bundle exec jekyll serve` and preview

Enjoy your new academic website!
