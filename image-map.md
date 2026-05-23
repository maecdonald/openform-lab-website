# OPENFORM LAB Image Placement Map

This file explains where each image asset should be used in the OPENFORM LAB website.

All image paths are based on the Next.js public folder.

For example:

/public/images/01-logo/openform-lab-logo.svg

should be used in code as:

/images/01-logo/openform-lab-logo.svg

Do not use paths starting with:

/public/images/

in the actual React / Next.js code.

---

# 1. Global Assets

## Logo

Use this logo in the top-left navigation bar:

/images/01-logo/openform-lab-logo.svg

Backup black PNG logo:

/images/01-logo/openform-lab-logo-black.png

The logo should be placed in the top-left corner of the navigation bar.

Recommended visual treatment:
- Use the SVG logo if possible.
- Keep the logo small and precise.
- Do not recreate the logo with text.
- Do not stretch or distort the logo.

---

# 2. Reference Screenshots

These reference screenshots are the visual source of truth.

Use them to match:
- layout
- spacing
- typography
- sidebar structure
- navigation position
- grid background
- image placement
- visual hierarchy

## Expansion Module page reference

/images/00-reference/reference-expansion-modules.png

## Product page reference

/images/00-reference/reference-product-page.png

Important:
The website should first recreate the static layout based on these screenshots before adding complex interactions.

---

# 3. Homepage

The homepage should introduce OPENFORM LAB as a modular domestic electronics system.

## Hero Section

Use the OPENFORM LAB logo in the navigation bar:

/images/01-logo/openform-lab-logo.svg

Use this AD-1 render as the main hero product image:

/images/02-product-ad1/ad1-main-side-view-render.png

Alternative hero / secondary product image:

/images/02-product-ad1/ad1-main-perspective-view-render.png

## Modular System Section

Use this exploded render to explain the product system:

/images/02-product-ad1/exploded-render.png

Use this line drawing if a more technical visual is needed:

/images/05-technical-drawings/ad1-exploded-perspective-view-line.png

## Background

Use this dot-grid background in technical sections:

/images/06-textures-background/dot-grid-background.svg

---

# 4. Product Page / AD-1

The Product page introduces AD-1 as the first airflow product in the OPENFORM LAB system.

The page should closely follow this reference:

/images/00-reference/reference-product-page.png

---

## Product Hero

Use this image as the main product hero:

/images/02-product-ad1/ad1-main-side-view-render.png

Use this image as a secondary perspective render:

/images/02-product-ad1/ad1-main-perspective-view-render.png

---

## Product Exploded View

Use this image for the main exploded view section:

/images/02-product-ad1/ad1-exploded-side-view.png

Use this image for a more visual exploded render:

/images/02-product-ad1/exploded-render.png

---

## Technical Explanation Section

Use this AD-1 exploded technical line drawing:

/images/05-technical-drawings/ad1-exploded-perspective-view-line.png

Use this AD-1 side-view technical line drawing:

/images/05-technical-drawings/ad1-main-side-view-line.png

---

# 5. Expansion Module Page

The Expansion Module page should use a two-column layout:

- Left sidebar: expansion module cards
- Right main area: selected module introduction and technical exploded drawing

The page should closely follow this reference:

/images/00-reference/reference-expansion-modules.png

Recommended layout:
- Fixed top navigation bar
- Left sidebar module list
- Right main content area
- Thin vertical divider between sidebar and main content
- Dot-grid background in the main content area
- Large technical line drawing placed centre-right
- Intro text placed top-left
- Sidebar and main content should scroll independently if needed

---

## 5.1 Left Sidebar Card Images

Use these images for the module cards in the left sidebar.

### Air Purifier Expansion Module

Card image:

/images/03-expansion-modules/air-purifier/air-purifier-card-render.png

Card title:

Air purifier expansion module

Tags:

Tools  
New arrival

---

### Handheld Vacuum Cleaner Expansion Module

Card image:

/images/03-expansion-modules/vacuum-cleaner/vacuum-card-render.png

Card title:

Handheld vacuum cleaner expansion module

Tags:

Tools  
New arrival

---

### Nozzle 1 Module

Card image:

/images/03-expansion-modules/nozzle/nozzle-1-render.png

Card title:

Nozzle 1

Tags:

Accessory  
Airflow

---

### Nozzle 2 Module

Card image:

/images/03-expansion-modules/nozzle/nozzle-2-render.png

Card title:

Nozzle 2

Tags:

Accessory  
Airflow

---

## 5.2 Main Technical Drawing Images

When a module is selected, use the matching large technical line drawing in the main content area.

### Air Purifier Expansion Module

Main technical drawing:

/images/03-expansion-modules/air-purifier/air-purifier-main-exploded-line.png

Title:

Air purifier expansion module

Description:

The Air Purifier Expansion Module transforms AD-1 into a desktop air purifier. Remove the heating module, align the magnetic snap-fit clips with the main body, and attach the filter module to complete the installation.

Assembly steps:
1. Remove the heating module.
2. Align the air purifier expansion module with the main body.
3. Attach the module using the magnetic snap-fit clips.
4. Insert or confirm the filter module.
5. Power on the system.

---

### Handheld Vacuum Cleaner Expansion Module

Main technical drawing:

/images/03-expansion-modules/vacuum-cleaner/vacuum-cleaner-main-exploded-line.png

Title:

Handheld vacuum cleaner expansion module

Description:

The Handheld Vacuum Cleaner Expansion Module reconfigures AD-1 into a small vacuum tool. Reverse the fan direction, attach the vacuum expansion module, and rotate the handle into the correct angle.

Assembly steps:
1. Remove the nozzle or heating module.
2. Reverse the fan direction.
3. Attach the vacuum expansion module using the magnetic snap-fit clips.
4. Rotate the handle into vacuum mode.
5. Power on the system.

---

### Nozzle 1 Module

Main technical drawing:

/images/03-expansion-modules/nozzle/nozzle-1-main-exploded-line.png

Title:

Nozzle 1

Description:

Nozzle 1 is an airflow accessory designed to redirect and shape the airflow output of AD-1. It attaches using the same magnetic snap-fit interface.

Assembly steps:
1. Align the nozzle with the front airflow opening.
2. Attach the nozzle using the magnetic snap-fit clips.
3. Confirm that the airflow path is unobstructed.

---

### Nozzle 2 Module

Main technical drawing:

/images/03-expansion-modules/nozzle/nozzle-2-main-exploded-line.png

Title:

Nozzle 2

Description:

Nozzle 2 is an alternative airflow accessory for AD-1. It allows users to explore how different outlet geometries can change airflow direction and experience.

Assembly steps:
1. Remove the current nozzle module.
2. Align Nozzle 2 with the magnetic snap-fit interface.
3. Attach the nozzle to the main body.
4. Confirm the airflow output.

---

# 6. Library Page / Core Modules

The Library page should work as a component archive for OPENFORM LAB.

Use these images as module library cards.

---

## Structural Snap-fit Connector

Image:

/images/04-core-modules/connector-system.png

Category:

Structure / Interface

Function:

Shows the external structural snap-fit connection system used to attach and detach modules on OPENFORM LAB products without tools.

---

## Plug-in Terminal Connector

Image:

/images/04-core-modules/terminal-connector-system.png

Category:

Interface / Electrical

Function:

Shows the visible non-soldered plug-in terminal connector system. Allows users to connect modules without permanent wiring or hidden solder joints. Used in the AD-1 Connection System section.

---

## Fan Module

Image:

/images/04-core-modules/fan-module.png

Category:

Motion / Airflow

Function:

Generates airflow and can be reinterpreted across different product configurations.

---

## Heating Module

Image:

/images/04-core-modules/heating-module.png

Category:

Heat / Energy

Function:

Provides warm air when attached to AD-1.

---

## PCB Module

Image:

/images/04-core-modules/pcb-module.png

Category:

Control

Function:

Controls power, input, lighting, and module behaviour.

---

## RGB Light Module

Image:

/images/04-core-modules/rgb-light-module.png

Category:

Feedback

Function:

Provides visual feedback for system states and interaction.

---

## Switch Module

Image:

/images/04-core-modules/switch-module.png

Category:

User Input

Function:

Allows users to control airflow or mode selection.

---

# 7. Background Assets

Use this dot-grid background in technical archive-style pages:

/images/06-textures-background/dot-grid-background.svg

Recommended usage:
- Expansion Module page main content area
- Library page background
- Technical explanation sections
- Product archive sections

Keep the dot grid subtle and light grey.

---

# 8. Typography Instructions

Primary typeface:

Haas Grot Disp R Trial

Font stack:

"Haas Grot Disp R Trial", "Helvetica Neue", "Inter", Arial, sans-serif

Use this typeface for:
- navigation
- headings
- product names
- module names
- section labels
- short descriptions

Typography style:
- minimal
- Swiss-style
- calm
- technical
- not decorative
- avoid heavy font weights
- use light grey for secondary text
- keep generous spacing

If the custom font file is not available, use the fallback stack.

---

# 9. Visual Style Instructions

The website should feel like a technical product archive and modular product system.

It should not look like a generic e-commerce website.

Overall visual tone:
- minimal
- technical
- calm
- precise
- trustworthy
- product-system oriented
- not playful
- not toy-like
- not overly colourful

Colour use:
- White and light grey as main background colours
- Thin grey borders
- Black / dark grey text
- Accent colours only when they communicate function

Functional colour logic:
- Yellow = switch / user command
- Blue = fan / motion output
- Green = RGB light / system feedback
- Orange = heat / energy path

These colours should be used as functional signals, not decoration.

---

# 10. Navigation Structure

Main navigation items:

Product  
Expansion Module  
Library  
Story

Top navigation should include:
- OPENFORM LAB logo on the left
- Navigation items centred
- Search icon on the right
- Cart icon on the right

Active navigation item should have a subtle underline, similar to the reference screenshot.

---

# 11. Page Behaviour Instructions

First build static pages that visually match the reference screenshots.

Do not add complex interactions before the layout is accurate.

After the static layout is correct, add:
- hover states on module cards
- clickable module cards
- selected module state
- main content image changes when selecting a module
- smooth transitions
- independent scrolling for sidebar and main content

For mobile:
- sidebar can become a horizontal scroll list
- main technical drawing should scale down
- navigation can collapse if necessary

---

# 12. Important Implementation Notes

Please strictly follow this image map.

Do not use placeholder images if the matching real image exists.

Do not rename image files in code.

Use the reference screenshots in:

/images/00-reference/

as the visual source of truth.

When referencing assets in Next.js code, use paths starting with:

/images/

Do not use:

/public/images/

The Expansion Module page should closely match:

/images/00-reference/reference-expansion-modules.png

The Product page should closely match:

/images/00-reference/reference-product-page.png

Before implementing, please inspect the actual /public/images folder and confirm that all paths exist.

If an image path in this document does not match the actual file structure, follow the actual /public/images structure and report the mismatch.
