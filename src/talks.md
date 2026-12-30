---
layout: layout.liquid
title: Ujjwal's Talks
flags: true
clause: 2
---

# Talks

{%- assign all_talks = talks | allTalks -%}
{%- assign upcoming_talks = all_talks | upcomingTalks -%}
{%- assign delivered_talks = all_talks | deliveredTalks | reverse -%}
{%- assign all_flags = "" -%}
{%- for talk in delivered_talks -%}
  {%- if talk.flag != "🌐" and talk.location != "Online" -%}
    {%- assign all_flags = all_flags | append: talk.flag | append: "," -%}
  {%- endif -%}
{%- endfor -%}
{%- assign countries = all_flags | split: "," | uniq -%}
{%- assign first_year = talks | last %}

<p class="talks-summary">{{ delivered_talks.size }} talks since {{ first_year.year }}, in person in {{ countries.size }} countries: <span class="talks-flags">{{ countries | join: "" }}</span></p>

[Browse all my slide decks →](/slides/)

{%- if upcoming_talks.size > 0 %}
<h2 id="upcoming">Upcoming</h2>

{% include "talks-table.liquid", labelledby: "upcoming" %}
{%- for talk in upcoming_talks -%}
{%- include "talk-row.liquid", upcoming: true -%}
{%- endfor %}
  </tbody>
</table>
</div>
{%- endif %}

<h2 id="recorded">Recorded talks</h2>

<div class="table-wrap">
<table class="talk-table">
  <caption>Talks with a recording, newest first; each title opens the video</caption>
  <thead>
    <tr><th scope="col">Date</th><th scope="col">Talk</th><th scope="col">Place</th></tr>
  </thead>
  <tbody>
{%- for talk in delivered_talks -%}
{%- if talk.links.video %}
    <tr>
      <td class="cell-date">{{ talk.date | formatMonth }}</td>
      <td><a class="talk-title" href="{{ talk.links.video }}">{{ talk.title }}</a> <span class="talk-event">{{ talk.event }}</span></td>
      <td class="cell-place">{{ talk.flag }} {{ talk.location }}</td>
    </tr>
{%- endif -%}
{%- endfor %}
  </tbody>
</table>
</div>

## Past talks

<nav class="year-jump" aria-label="Jump to year">
  <span class="year-jump-label">Jump to year</span>
  <ul class="year-list">
  {%- for year_data in talks -%}
    {%- assign year_past = year_data.talks | pastTalks -%}
    <li data-year="{{ year_data.year }}"{% if year_past.size == 0 %} hidden{% endif %}><a href="#{{ year_data.year }}">{{ year_data.year }}</a></li>
  {%- endfor -%}
  </ul>
</nav>

{% include "talks-list.liquid" %}

## Podcasts

<div class="table-wrap">
<table class="talk-table podcast-table">
  <caption>Podcast appearances, newest first</caption>
  <thead>
    <tr><th scope="col">Date</th><th scope="col">Episode</th><th scope="col">Show</th></tr>
  </thead>
  <tbody>
{%- for podcast in podcasts reversed %}
    <tr>
      <td class="cell-date">{{ podcast.date | formatMonth }}</td>
      <td><a class="talk-title" href="{{ podcast.url }}">{{ podcast.title }}</a></td>
      <td>{{ podcast.show }}</td>
    </tr>
{%- endfor %}
  </tbody>
</table>
</div>

{% if upcoming_talks.size > 0 %}<script type="module" src="/js/upcoming.js"></script>{% endif %}
