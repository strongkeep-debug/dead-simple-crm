import { formatUpdatedDate, paginateContacts, sortContacts } from "./contact-utils.js";

const contacts = [
  { name: "Maya Patel", email: "maya@northstar.dev", company: "Northstar Labs", lastUpdated: "2026-05-26T14:05:00Z" },
  { name: "Jon Bell", email: "jon@quietcrm.co", company: "Quiet CRM", lastUpdated: "2026-05-24T10:30:00Z" },
  { name: "Sofia Chen", email: "sofia@ledgerloop.io", company: "LedgerLoop", lastUpdated: "2026-05-28T18:15:00Z" },
  { name: "Arun Desai", email: "arun@fieldbase.ai", company: "Fieldbase", lastUpdated: "2026-05-22T09:45:00Z" },
  { name: "Elena Torres", email: "elena@dockwise.app", company: "Dockwise", lastUpdated: "2026-05-21T16:20:00Z" },
  { name: "Nate Brooks", email: "nate@signalforge.dev", company: "Signal Forge", lastUpdated: "2026-05-20T11:00:00Z" },
  { name: "Priya Rao", email: "priya@brightstack.co", company: "Brightstack", lastUpdated: "2026-05-27T12:10:00Z" },
  { name: "Theo Martin", email: "theo@yardbird.tools", company: "Yardbird Tools", lastUpdated: "2026-05-19T08:25:00Z" },
  { name: "Grace Okafor", email: "grace@orbitnotes.com", company: "Orbit Notes", lastUpdated: "2026-05-23T13:35:00Z" },
  { name: "Iris Walker", email: "iris@cloverbase.io", company: "Cloverbase", lastUpdated: "2026-05-25T15:50:00Z" },
  { name: "Sam Rivera", email: "sam@tinyops.dev", company: "TinyOps", lastUpdated: "2026-05-18T17:05:00Z" },
  { name: "Leah Kim", email: "leah@humblepipeline.com", company: "Humble Pipeline", lastUpdated: "2026-05-29T07:40:00Z" }
];

const state = {
  page: 1,
  pageSize: 5,
  sortKey: "lastUpdated",
  sortDirection: "desc"
};

const contactsBody = document.querySelector("#contacts-body");
const pageSizeSelect = document.querySelector("#page-size");
const pageText = document.querySelector("#page-text");
const rangeText = document.querySelector("#range-text");
const previousButton = document.querySelector("#prev-page");
const nextButton = document.querySelector("#next-page");
const sortButtons = [...document.querySelectorAll(".sort-button")];

function render() {
  const sortedContacts = sortContacts(contacts, state.sortKey, state.sortDirection);
  const pageData = paginateContacts(sortedContacts, state.page, state.pageSize);
  state.page = pageData.page;

  contactsBody.innerHTML = pageData.rows
    .map(
      (contact) => `
        <tr>
          <td>
            <strong>${contact.name}</strong>
          </td>
          <td><a href="mailto:${contact.email}">${contact.email}</a></td>
          <td>${contact.company}</td>
          <td><time datetime="${contact.lastUpdated}">${formatUpdatedDate(contact.lastUpdated)}</time></td>
        </tr>
      `
    )
    .join("");

  pageText.textContent = `Page ${pageData.page} of ${pageData.totalPages}`;
  rangeText.textContent = `Showing ${pageData.rangeStart}-${pageData.rangeEnd} of ${pageData.totalRows} contacts`;
  previousButton.disabled = pageData.page === 1;
  nextButton.disabled = pageData.page === pageData.totalPages;

  sortButtons.forEach((button) => {
    const icon = button.querySelector("span");
    const isActive = button.dataset.sortKey === state.sortKey;
    button.setAttribute("aria-sort", isActive ? state.sortDirection : "none");
    icon.textContent = isActive ? (state.sortDirection === "asc" ? "↑" : "↓") : "";
  });
}

sortButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextKey = button.dataset.sortKey;
    state.sortDirection = state.sortKey === nextKey && state.sortDirection === "asc" ? "desc" : "asc";
    state.sortKey = nextKey;
    state.page = 1;
    render();
  });
});

pageSizeSelect.addEventListener("change", (event) => {
  state.pageSize = Number(event.target.value);
  state.page = 1;
  render();
});

previousButton.addEventListener("click", () => {
  state.page -= 1;
  render();
});

nextButton.addEventListener("click", () => {
  state.page += 1;
  render();
});

render();
