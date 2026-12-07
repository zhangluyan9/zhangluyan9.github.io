<h2 id="publications">Publications</h2>

<div class="publications">
  <p class="publication-legend"><sup>*</sup> Co-first author · <sup>†</sup> Corresponding or co-corresponding author</p>

  {% assign published_papers = site.data.publications.main | where_exp: "paper", "paper.status != 'preprint'" %}
  {% assign publication_years = published_papers | group_by: "year" | sort: "name" | reverse %}
  {% for year in publication_years %}
  <div class="publication-year-group">
  <h3 class="publication-year" id="publications-{{ year.name }}">{{ year.name }}</h3>
  <ol class="publication-list" aria-labelledby="publications-{{ year.name }}">
    {% for paper in year.items %}
    <li>
      <strong class="publication-label">[{{ paper.conference_short | escape }}’{{ year.name | slice: -2, 2 }}]</strong>
      {{ paper.authors }}.
      {{ paper.title | escape }}.
      <em>{{ paper.conference | escape }}</em>, {{ paper.year }}.
      {% if paper.notes %}<span class="publication-note">{{ paper.notes | escape }}.</span>{% endif %}
    </li>
    {% endfor %}
  </ol>
  </div>
  {% endfor %}
</div>
