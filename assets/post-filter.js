document.addEventListener("DOMContentLoaded", () => {
  const filter = document.querySelector("[data-post-filter]");
  const list = document.querySelector("[data-post-list]");
  const pagination = document.querySelector("[data-post-pagination]");
  if (!filter || !list || !pagination) return;

  const posts = Array.from(list.querySelectorAll("[data-post-tags]"));
  const previousLink = pagination.querySelector("[data-page-previous]");
  const nextLink = pagination.querySelector("[data-page-next]");
  const counter = pagination.querySelector("[data-page-counter]");
  const emptyMessage = document.querySelector("[data-filter-empty]");
  const pageSize = 5;
  const homeUrl = new URL(pagination.dataset.homeUrl, window.location.origin);

  const readState = () => {
    const params = new URLSearchParams(window.location.search);
    const page = Number.parseInt(params.get("page") || "1", 10);
    return {
      tag: params.get("tag") || "",
      page: Number.isFinite(page) && page > 0 ? page : 1,
    };
  };

  const makePageUrl = (page, tag) => {
    const url = new URL(homeUrl);
    if (tag) url.searchParams.set("tag", tag);
    if (page > 1) url.searchParams.set("page", String(page));
    return `${url.pathname}${url.search}${url.hash}`;
  };

  const setLinkState = (link, page, tag, enabled) => {
    link.href = makePageUrl(page, tag);
    link.classList.toggle("is-disabled", !enabled);
    link.setAttribute("aria-disabled", String(!enabled));
    if (enabled) link.removeAttribute("tabindex");
    else link.setAttribute("tabindex", "-1");
  };

  const render = () => {
    const state = readState();
    filter.value = state.tag;

    const filteredPosts = posts.filter((post) => {
      return !state.tag || post.dataset.postTags.split("|").includes(state.tag);
    });
    const totalPages = Math.ceil(filteredPosts.length / pageSize);
    const currentPage = totalPages ? Math.min(state.page, totalPages) : 0;
    const start = currentPage ? (currentPage - 1) * pageSize : 0;
    const visiblePosts = new Set(filteredPosts.slice(start, start + pageSize));

    posts.forEach((post) => {
      post.hidden = !visiblePosts.has(post);
    });

    emptyMessage.hidden = filteredPosts.length > 0;
    counter.textContent = `Page ${currentPage} of ${totalPages}`;
    setLinkState(previousLink, currentPage - 1, state.tag, currentPage > 1);
    setLinkState(nextLink, currentPage + 1, state.tag, currentPage > 0 && currentPage < totalPages);
  };

  filter.addEventListener("change", () => {
    const url = new URL(window.location.href);
    if (filter.value) url.searchParams.set("tag", filter.value);
    else url.searchParams.delete("tag");
    url.searchParams.delete("page");
    window.history.pushState({}, "", url);
    render();
  });

  [previousLink, nextLink].forEach((link) => {
    link.addEventListener("click", (event) => {
      if (link.getAttribute("aria-disabled") === "true") {
        event.preventDefault();
        return;
      }
      event.preventDefault();
      const url = new URL(link.href, window.location.origin);
      window.history.pushState({}, "", url);
      render();
    });
  });

  window.addEventListener("popstate", render);
  render();
});
