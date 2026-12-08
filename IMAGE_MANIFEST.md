# Image Manifest - Groupe Scolaire Notre Dame du Bon Conseil

**Purpose**: Document all images used in the website prototype, including verified school photographs, images awaiting permission, and temporary placeholders. This manifest ensures accountability for image sources and permissions.

**Last Updated**: 2026-12-07
**Project**: School Website Prototype for Executive Demonstration
**Status**: Phase 2 — Asset Collection in Progress

---

## Image Directory Structure

```
/school-website/assets/images/
├── school/           # School building, exterior, campus-wide views
├── facilities/       # Laboratories, library, sports complex, other installations
├── classrooms/       # Classroom interiors, learning environments
├── activities/       # Extra-curricular activities, sports, arts, clubs
├── events/           # School events, ceremonies, celebrations
└── branding/         # School logo, brand elements, official materials
```

---

## Category 1: Verified School Photographs
*Images for which permission has been obtained or which are confirmed as school-owned and available for prototype demonstration.*

| File Name | Category | Source | Access Date | License/Permission | Notes |
|---|---|---|---|---|---|
| *(no verified photographs yet)* | N/A | N/A | N/A | N/A | Placeholder - awaiting school photograph collection |

**Status**: ⚠ No verified school photographs currently in the manifest.
**Action Required**: Obtain permission from Groupe Scolaire Notre Dame du Bon Conseil to photograph facilities, classrooms, and events, or receive official photographs from the school.

---

## Category 2: Images Awaiting Permission
*Images found in public sources that may be usable with proper authorization. Do not download or use without confirmed permission.*

| File Name | Category | Source URL | Access Date | License/Permission Status | Notes |
|---|---|---|---|---|---|
| *(no images awaiting permission documented yet)* | N/A | N/A | N/A | N/A | All images to be obtained directly from school |

**Status**: ⚠ No images currently documented as awaiting permission.
**Protocol**:
1. When public images are found during research, document them in this section
2. Contact school for confirmation of permission status
3. Do not download or use until permission is confirmed in writing
4. Document any restrictions or conditions placed on usage

**Important Reminders**:
- Do not assume that publicly visible photographs are automatically licensed for commercial use
- Do not bypass authentication, access controls, or download restrictions
- Do not scrape private accounts or restricted content
- Do not use photographs of another institution as if they belong to this school
- Do not misrepresent students, teachers, or facilities
- Because the prototype is intended for a commercial presentation, all photographs requiring permission must be flagged

---

## Category 3: Temporary Placeholders
*Images currently used in the prototype that will be replaced with authentic school photographs. These are SVG graphics demonstrating layout and function without using actual school imagery.*

### 3A: Hero Section Placeholder
| File Name | Description | Current Content | Replacement Needed |
|---|---|---|---|
| hero-image | Hero section background | SVG illustration of school building | ✅ Yes - replace with authentic school exterior photograph |

**Current Content**:
```svg
<svg width="600" height="400" viewBox="0 0 600 400" fill="none" aria-label="School building exterior">
  <rect width="600" height="400" fill="#e8f4fc"/>
  <polygon points="300,50 550,350 50,350" fill="#2563eb"/>
  <polygon points="300,50 350,150 250,150" fill="#1e40af"/>
  <circle cx="300" cy="350" r="80" fill="#bfdbfe"/>
  <text x="300" y="360" text-anchor="middle" fill="#64748b" font-size="14" dy=".3em">Bâtiment Principal</text>
  <text x="300" y="380" text-anchor="middle" fill="#64748b" font-size="12" dy=".3em">Capacité: 1200 élèves</text>
</svg>
```

**Replacement Requirements**:
- Authentic photograph of school exterior
- Must match approximately 600x400 dimensions or be scalable
- Should show the main school building(s)
- Must respect student privacy (no identifiable students or faces without consent)
- Should be optimized for web (compressed appropriately)
- File format: JPEG or PNG (base64-encoded if embedded, or local path)

---

### 3B: About Section Placeholder
| File Name | Description | Current Content | Replacement Needed |
|---|---|---|---|
| about-classroom | About section classroom image | SVG illustration of classroom | ✅ Yes - replace with authentic classroom photograph |

**Current Content**:
```svg
<svg width="500" height="350" viewBox="0 0 500 350" fill="none" aria-label="Classroom scene">
  <rect width="500" height="350" fill="#f1f5f9"/>
  <g fill="#64748b">
    <rect x="50" y="50" width "300" height "200"/>
    <circle cx="100" cy="150" r="30"/>
    <circle cx="160" cy="150" r="30"/>
    <circle cx="220" cy="150" r="30"/>
    <line x1="80" y1="250" x2="200" y2="250" stroke="#94a3b8"/>
    <line x1="230" y1="250" x2="350" y2="250" stroke="#94a3b8"/>
    <polygon points="250,200 310,300 390,200" fill="#94a3b8"/>
  </g>
  <text x="250" y="340" text-anchor="middle" fill="#64748b" font-size="12" dy=".3em">Classe moderne</text>
</svg>
```

**Replacement Requirements**:
- Authentic photograph of a classroom at the school
- Must match approximately 500x350 dimensions or be scalable
- Should show a modern, functional learning environment
- Must respect student privacy (no identifiable students or faces without consent)
- Should be optimized for web
- File format: JPEG or PNG

---

### 3C: Gallery Section Placeholders (4 images)
| File Name | Description | Current Content | Replacement Needed |
|---|---|---|---|
| gallery-1 | Gallery image 1 - classroom activity | SVG placeholder with text | ✅ Yes - replace with authentic activity photograph |
| gallery-2 | Gallery image 2 - school event | SVG placeholder with text | ✅ Yes - replace with authentic event photograph |
| gallery-3 | Gallery image 3 - school installations | SVG placeholder with text | ✅ Yes - replace with authentic installation photograph |
| gallery-4 | Gallery image 4 - students | SVG placeholder with text | ✅ Yes - replace with authentic student photograph |

**Current Content (all 4 gallery items)**:
```svg
<div class="gallery-item placeholder" aria-label="Galerie photo 1 - Activité classe">
  <svg width="400" height="300" viewBox="0 0 400 300" fill="#e2e8f0" aria-hidden="true">
    <rect width="400" height="300" fill="#e2e8f0"/>
    <text x="200" y="150" text-anchor="middle" fill="#64748b" font-size="14" dy=".3em">Image école</text>
    <text x="200" y="170" text-anchor="middle" fill="#64748b" font-size="12" dy=".3em">Remplacer par photo authentique</text>
  </svg>
</div>
```

**Replacement Requirements (for each gallery image)**:
- Authentic photograph matching the category (activity, event, installation, students)
- Must match approximately 400x300 dimensions or be scalable
- Should be high-quality representation of the school's actual activities
- Must respect student privacy (no identifiable students or faces without consent)
- Should be optimized for web (all 4 images should have consistent optimization)
- File format: JPEG or PNG
- Each image should have a descriptive `aria-label` reflecting the actual content

**Gallery Note** (from prototype HTML):
> "Note: Les images de galerie ci-dessus sont des placeholders. Remplacer par des photographies authentiques de l'école obtenues auprès de l'établissement."

---

### 3D: Facilities Icons (4 icons, already using SVGs)
| File Name | Description | Current Content | Replacement Needed |
|---|---|---|---|
| facility-classroom | Classrooms facility icon | SVG icon (building with "7 7" rects) | ❌ No - icon style, not school-specific photograph |
| facility-lab | Laboratories facility icon | SVG icon (microscope-like) | ❌ No - icon style, not school-specific photograph |
| facility-library | Library facility icon | SVG icon (stack of rectangles) | ❌ No - icon style, not school-specific photograph |
| facility-sports | Sports complex icon | SVG icon (sports equipment) | ❌ No - icon style, not school-specific photograph |

**Status**: ✅ These are generic facility icons, not school-specific photographs. They can remain as-is or be replaced with custom-designed icons that match the school's branding.

**Note**: If the school provides specific facility photographs, these icons could be replaced with actual photographs in the facility cards, but the current SVG icons function correctly and maintain the offline-first constraint.

---

### 3E: Navbar Logo and Favicon
| File Name | Description | Current Content | Replacement Needed |
|---|---|---|---|
| favicon | Browser tab icon | Referenced in HTML but not created | ⚠ Create or remove reference |
| navbar-logo | School logo in navigation | SVG wordmark "Notre Dame du Bon Conseil" | 📋 Awaiting official school logo |

**Current Favicon Reference** (in index.html):
```html
<link rel="icon" href="assets/icons/favicon.svg" type="image/svg+xml">
```

**Status**:
- `assets/icons/favicon.svg` exists as a directory but is empty
- No favicon file currently created
- **Action**: Create a simple favicon SVG or remove the `<link>` reference from HTML

**Current Navbar Logo**:
- The navbar uses text "Notre Dame du Bon Conseil" rather than an image logo
- No school logo SVG is currently embedded in the navbar
- **Action**: Obtain official school logo for potential navbar integration

**Replacement Requirements (if integrating school logo)**:
- Official school logo file (SVG preferred for scalability)
- Must work at small sizes (minimum 16x16 for favicon, 40x40 for navbar)
- Must have clear space around the mark
- Must respect any color specifications from school brand guidelines
- Must work on both light and dark backgrounds (favicon and navbar)
- SVG format preferred for infinite scalability

---

### 3F: Footer Social Icons
| File Name | Description | Current Content | Replacement Needed |
|---|---|---|---|
| social-icons | Footer social media icons | 3 inline SVGs (Twitter/X, Facebook, Instagram) | ❌ No - generic icon styles |

**Status**: ✅ These are generic social media icon representations, not school-specific. They can remain as-is.

---

## Image Collection Protocol

### Step 1: Request Photographs from School
1. Contact Groupe Scolaire Notre Dame du Bon Conseil through official channels
2. Request permission to photograph: school exterior, classrooms, laboratories, library, sports facilities, student activities, school events
3. Alternatively, request that the school provide official photographs they have already approved for public use
4. Specify intended use: prototype website demonstration, potentially commercial presentation to NeonFlow executives
5. Request timeline for photograph collection and permission confirmation

### Step 2: Document All Sources
For every image obtained:
- Record the original source (school-provided, publicly accessible with permission, etc.)
- Record the date access was granted/obtained
- Document any licensing agreements or permission terms
- Record any restrictions on usage (e.g., no student faces without consent, editorial use only, etc.)
- Record the file name and its category (verified, awaiting permission, placeholder)
- Store the manifest entry with this information

### Step 3: Verify Image Authenticity
1. Cross-reference images with school management to confirm they depict the correct institution
2. Verify that photographs are not from another school or stock imagery presented as this school
3. Confirm that using the images complies with the school's privacy policy and parental consent forms
4. Ensure no identifiable student faces are used without explicit permission

### Step 4: Optimize for Web
1. Compress images appropriately for web loading speeds
2. Use consistent dimensions across similar image types (e.g., all gallery images similar size)
3. Add descriptive `alt` text or `aria-label` for accessibility
4. Ensure images do not violate copyright or usage restrictions
5. Test that all images load correctly when network is disabled (offline-first requirement)

### Step 5: Update This Manifest
1. For each image obtained, add an entry in Category 1 (Verified)
2. Update the file name, source, access date, and license/permission
3. Remove the corresponding placeholder entry from Category 3
4. If permission was not granted for a previously-documented image, move it to Category 2 or remove it
5. Update the "Last Updated" date

---

## Offline-First Image Requirements

All images for this prototype must meet these requirements:

| Requirement | Standard | Rationale |
|---|---|---|
| **Local Storage** | All images stored in `assets/images/` directory | Ensures offline functionality |
| **No Remote URLs** | No images loaded from external domains | Critical for offline-first |
| **Web-Optimized** | Compressed for fast loading | Improves user experience |
| **Consistent Dimensions** | Within reasonable ranges per category | Maintains layout consistency |
| **Accessible** | Descriptive alt/aria-text for all images | WCAG accessibility compliance |
| **Privacy-Respecting** | No identifiable students without consent | Ethical requirement |
| **Scalable** | Vector or appropriately sized rasters | Works on mobile and desktop |
| **Brand-Consistent** | Matches school's visual identity | Professional presentation |

---

## Planned Image Count per Category

| Category | Planned Count | Current Count | Difference |
|---|---|---|---|
| **Verified School Photographs** | 20+ images total | 0 | 20+ needed |
| - School exterior | 2-3 | 0 | 2-3 needed |
| - Classrooms | 5-8 | 0 | 5-8 needed |
| - Laboratories | 2-3 | 0 | 2-3 needed |
| - Library | 1-2 | 0 | 1-2 needed |
| - Sports facilities | 2-3 | 0 | 2-3 needed |
| - Student activities | 3-5 | 0 | 3-5 needed |
| - School events | 3-5 | 0 | 3-5 needed |
| - Branding/logo | 1-2 | 0 | 1-2 needed |
| **Images Awaiting Permission** | 0 (goal) | 0 | Track until permission obtained |
| **Temporary Placeholders** | 0 (goal after replacement) | ~15 SVGs | Replace with verified photographs |

---

## Manifest Maintenance

**Responsible Party**: Project lead / website developer

**Review Frequency**:
- After each image collection session
- Before each executive demonstration
- Whenever new images are obtained or permission changes

**Update Triggers**:
- ✅ New photographs obtained from school
- ✅ Permission confirmed or denied for previously-documented images
- ✅ Placeholder images replaced with verified photographs
- ✅ Image optimization changes
- ✅ Accessibility improvements
- ✅ Prototype design changes requiring new imagery

**Last Updated**: 2026-12-07 (date of this manifest creation)

**Next Review**: After initial photograph collection from school or when 5+ verified images are obtained, whichever comes first.

---

## Ethical and Legal Compliance Statement

This manifest ensures that all images used in the Groupe Scolaire Notre Dame du Bon Conseil website prototype comply with:

1. **Copyright**: No copyrighted images used without appropriate permission
2. **Privacy**: No student photographs used without parental/guardian consent
3. **Authenticity**: All photographs either obtained from the school directly or with confirmed permission
4. **No Misrepresentation**: Images accurately represent Groupe Scolaire Notre Dame du Bon Conseil, not another institution
5. **Offline-First**: All images stored locally, no remote loading for core functionality
6. **Commercial Use Flagging**: Because the prototype is for a commercial presentation, all image permissions are documented and flagged
7. **Transparency**: This manifest provides full visibility into image sources and permission status

**Important**: Until verified school photographs are obtained, the prototype uses SVG placeholders that demonstrate layout and function without representing actual school facilities, students, or events. The prototype must be presented as "a proposed concept" with clear documentation that real photographs will replace all placeholders.

---

## Quick Reference: Image Replacement Priority

| Priority | Category | Action | Estimated Effort |
|---|---|---|---|
| **P0 - Critical** | Verified photographs | Obtain from school, document in manifest | High (depends on school cooperation) |
| **P0 - Critical** | Gallery images (4) | Replace SVGs with authentic photos | Medium (photo collection + optimization) |
| **P1 - Important** | Hero section image | Replace SVG with authentic school exterior | Medium |
| **P1 - Important** | About classroom image | Replace SVG with authentic classroom photo | Medium |
| **P2 - Moderate** | Favicon | Create or remove reference | Low (5-10 minutes) |
| **P2 - Moderate** | Facility icons | Decide if replacement needed | Low (design decision) |
| **P3 - Minor** | Social media icons | Keep as-is or update branding | Low (aesthetic decision) |

---

## Manifest Status Summary

| Metric | Value |
|---|---|
| **Total Image Entries** | 20+ (planned) + 4 placeholders + 1 favicon reference |
| **Verified Photographs** | 0 / 20+ |
| **Images Awaiting Permission** | 0 |
| **Temporary Placeholders** | 15+ SVGs (hero, about, 4 gallery, icons, navbar, favicon) |
| **Last Updated** | 2026-12-07 |
| **Next Review Date** | After initial school photograph collection |

**Critical Path**: Obtain school photographs → Update IMAGE_MANIFEST.md → Replace SVGs in index.html → Test offline functionality → Prepare for executive demonstration

---

*This manifest is a living document that will be updated as images are collected, permissions are obtained, and the prototype moves toward its demonstration phase. All changes should be recorded with dates and rationale for transparency and accountability.*