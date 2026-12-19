---
layout: page
title: Explore
permalink: /explore/
description: Projects, publications, writing, and external links.
nav: true
nav_order: 4
dropdown: true
# Child titles must match each page's `title` exactly so the active state highlights correctly.
children:
  - title: Projects
    permalink: /projects/
  - title: Publications
    permalink: /publications/
  - title: divider
  - title: Blog
    permalink: /blog/
  - title: Notes
    permalink: /notes/
  - title: divider
  - title: Links
    permalink: /links/
---

<!-- Fallback page for /explore/; the navbar shows these as a dropdown. -->
<ul>
{% for child in page.children %}
  {% unless child.title == 'divider' %}
  <li><a href="{{ child.permalink | relative_url }}">{{ child.title }}</a></li>
  {% endunless %}
{% endfor %}
</ul>
