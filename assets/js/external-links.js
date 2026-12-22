document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("a[href]");

  links.forEach((link) => {
    const url = new URL(link.href);

    // Only handle external HTTP(S) links.
    const isWebLink = url.protocol === "https:" || url.protocol === "http:";

    const isExternal = isWebLink && url.origin !== window.location.origin;

    if (!isExternal) return;

    // Open external links in a new tab.
    link.target = "_blank";

    // Apply security and privacy protections.
    link.relList.add("noopener", "noreferrer");

    // Show the external-link icon within main page content.
    if (link.closest(".page-content")) {
      link.classList.add("external-link");
    }

    // Announce the behaviour to assistive technologies.
    const descriptions = (link.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter(Boolean);

    if (!descriptions.includes("external-link-hint")) {
      descriptions.push("external-link-hint");
    }

    link.setAttribute("aria-describedby", descriptions.join(" "));
  });
});
