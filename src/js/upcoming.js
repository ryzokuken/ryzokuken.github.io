// The build decides which talks are upcoming. A visitor may arrive in a later
// month than the last build, so this moves on any talk whose month has ended
// since. Loaded only on pages that list an upcoming talk.

import { isMonthOver } from "./month.js";

const now = new Date();
const isOver = (element) => isMonthOver(element.dataset.talkMonth, now);

function updateHome(items) {
  const next = items.find((item) => !isOver(item));
  const shown = next ?? items.at(-1);
  for (const item of items) item.hidden = item !== shown;
  if (next) return;

  shown.querySelector("dt").textContent = "Latest talk";
  shown.querySelector("a").href = `/talks/#${shown.dataset.talkMonth.slice(0, 4)}`;
}

function updateTalks(rows) {
  for (const row of rows.filter(isOver)) {
    const year = row.dataset.talkMonth.slice(0, 4);
    document.querySelector(`section[data-year="${year}"] tbody`).append(row);
    for (const element of document.querySelectorAll(`[data-year="${year}"]`)) {
      element.hidden = false;
    }
  }

  if (rows.every(isOver)) {
    const empty = document.createElement("p");
    empty.textContent = "Nothing scheduled right now.";
    document.querySelector("#upcoming + .table-wrap").replaceWith(empty);
  }
}

const homeItems = Array.from(document.querySelectorAll(".recent-item[data-talk-month]"));
if (homeItems.length > 0) updateHome(homeItems);

const talkRows = Array.from(document.querySelectorAll("tr[data-talk-month]"));
if (talkRows.length > 0) updateTalks(talkRows);
