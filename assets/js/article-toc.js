document.addEventListener("DOMContentLoaded", () => {
  const layout = document.querySelector(".article-layout");
  const article = document.querySelector(".article-body");
  const sidebar = document.querySelector(".article-sidebar");
  const toc = document.getElementById("markdown-toc");

  if (!layout || !article || !sidebar || !toc) return;

  const nav = sidebar.querySelector("nav");
  if (!nav) return;

  const placeholder = document.createComment("Original TOC position");
  toc.before(placeholder);

  const desktop = window.matchMedia("(min-width: 1100px)");

  const sections = [...toc.querySelectorAll('a[href^="#"]')]
    .map((link) => {
      const id = decodeURIComponent(link.hash.slice(1));
      const heading = document.getElementById(id);

      return heading ? { link, heading } : null;
    })
    .filter(Boolean);

  // Open the disclosure belonging to a selected TOC section.
  let selectedByClick = null;

  // Handle navigation to a selected section.
  sections.forEach((section) => {
    const { link, heading } = section;

    link.addEventListener("click", () => {
      selectedByClick = section;
      setActiveSection(section);

      const disclosure = heading.nextElementSibling;

      if (disclosure?.matches("details.case-disclosure")) {
        disclosure.open = true;
      }
    });
  });

  // Highlight exactly one TOC link.
  function setActiveSection(current) {
    sections.forEach(({ link }) => {
      const active = desktop.matches && link === current?.link;

      link.classList.toggle("is-active", active);

      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // Find the section containing a focused element.
  function sectionForElement(element) {
    let current = null;

    for (const section of sections) {
      const position = section.heading.compareDocumentPosition(element);

      if (
        section.heading === element ||
        position & Node.DOCUMENT_POSITION_FOLLOWING
      ) {
        current = section;
      } else {
        break;
      }
    }

    return current;
  }

  // Determine the current section from scroll position.
  function sectionFromScroll() {
    const readingPosition = window.innerHeight * 0.25;
    let current = sections[0] ?? null;

    const atBottom =
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 2;

    if (atBottom && sections.length > 0) {
      return sections[sections.length - 1];
    }

    for (const section of sections) {
      if (section.heading.getBoundingClientRect().top <= readingPosition) {
        current = section;
      } else {
        break;
      }
    }

    return current;
  }

  function updateActiveSection() {
    if (!desktop.matches) {
      setActiveSection(null);
      return;
    }

    const focused = document.activeElement;

    // Keep the clicked section highlighted until the user
    // starts navigating through the page manually.
    if (selectedByClick) {
      setActiveSection(selectedByClick);
      return;
    }

    // Keyboard focus takes priority over scroll position.
    if (focused?.matches(":focus-visible")) {
      if (article.contains(focused)) {
        const section = sectionForElement(focused);

        if (section) {
          setActiveSection(section);
          return;
        }
      }

      if (toc.contains(focused)) {
        const section = sections.find(({ link }) => link === focused);

        if (section) {
          setActiveSection(section);
          return;
        }
      }
    }

    setActiveSection(sectionFromScroll());
  }

  // Move the existing TOC between article and sidebar.
  function updateTocPosition() {
    if (desktop.matches) {
      nav.append(toc);
      sidebar.hidden = false;
    } else {
      placeholder.after(toc);
      sidebar.hidden = true;
    }

    updateActiveSection();
  }

  let updateScheduled = false;

  function scheduleActiveUpdate() {
    if (updateScheduled) return;

    updateScheduled = true;

    requestAnimationFrame(() => {
      updateScheduled = false;
      updateActiveSection();
    });
  }

  // Handle keyboard focus within the article and TOC.
  article.addEventListener("focusin", updateActiveSection);
  toc.addEventListener("focusin", updateActiveSection);

  // Preserve scroll-based highlighting.
  window.addEventListener("scroll", scheduleActiveUpdate, {
    passive: true,
  });

  window.addEventListener("resize", scheduleActiveUpdate);

  // Resume automatic section tracking after manual navigation.
  function resumeScrollTracking() {
    selectedByClick = null;
    scheduleActiveUpdate();
  }

  window.addEventListener("wheel", resumeScrollTracking, {
    passive: true,
  });

  window.addEventListener("touchstart", resumeScrollTracking, {
    passive: true,
  });

  window.addEventListener("pointerdown", (event) => {
    if (!toc.contains(event.target)) {
      resumeScrollTracking();
    }
  });

  window.addEventListener("keydown", (event) => {
    const scrollKeys = [
      "ArrowUp",
      "ArrowDown",
      "PageUp",
      "PageDown",
      "Home",
      "End",
      " ",
    ];

    if (scrollKeys.includes(event.key)) {
      resumeScrollTracking();
    }
  });

  desktop.addEventListener("change", updateTocPosition);

  document.documentElement.classList.add("toc-enhanced");

  updateTocPosition();
});
