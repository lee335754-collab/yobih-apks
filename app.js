(() => {
  const config = window.MICAH_PREMODS_CONFIG || {};
  const owner = config.owner || "lee335754-collab";
  const repository = config.repository || "yobih-apks";
  const repoUrl = `https://github.com/${owner}/${repository}`;

  document.querySelectorAll("#year").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  menuButton?.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    navigation?.classList.toggle("nav-open", !expanded);
  });

  const telegramLink = document.querySelector("#telegram-link");
  const telegramHint = document.querySelector("#telegram-hint");
  if (telegramLink && config.telegramUrl) {
    telegramLink.href = config.telegramUrl;
    telegramLink.target = "_blank";
    telegramLink.rel = "noopener noreferrer";
    telegramHint?.remove();
  }

  const emailLink = document.querySelector("#support-email-link");
  const emailHint = document.querySelector("#support-email-hint");
  if (emailLink && config.supportEmail) {
    emailLink.href = `mailto:${encodeURIComponent(config.supportEmail)}`;
    emailHint?.remove();
  }

  const releaseLink = document.querySelector("#new-release-link");
  if (releaseLink) releaseLink.href = `${repoUrl}/releases/new`;

  const feedbackForm = document.querySelector("#feedback-form");
  feedbackForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.querySelector("#feedback-note");
    if (!config.supportEmail) {
      note.textContent = "Feedback isn't connected yet. Add a support email in config.js to enable sending.";
      note.classList.add("form-error");
      return;
    }
    const fields = new FormData(feedbackForm);
    const subject = `[Micah PreMods feedback] ${fields.get("topic")}`;
    const body = `From: ${fields.get("name") || "A Micah PreMods visitor"}\n\n${fields.get("message")}`;
    window.location.href = `mailto:${encodeURIComponent(config.supportEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = "Your email app is opening with your note ready to send.";
    note.classList.remove("form-error");
  });

  const grid = document.querySelector("#release-grid");
  const status = document.querySelector("#feed-status");
  if (grid && status) {
    fetch(`https://api.github.com/repos/${owner}/${repository}/releases?per_page=12`, {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Release feed returned ${response.status}`);
        return response.json();
      })
      .then((releases) => {
        const apps = releases.flatMap((release) =>
          release.assets
            .filter((asset) => asset.name.toLowerCase().endsWith(".apk"))
            .map((asset) => ({ release, asset })),
        );
        if (apps.length === 0) {
          status.textContent = "No APKs yet — the first release is waiting for you.";
          return;
        }
        grid.replaceChildren(...apps.map(({ release, asset }) => createReleaseCard(release, asset)));
        status.textContent = `${apps.length} APK${apps.length === 1 ? "" : "s"} across the latest releases`;
      })
      .catch(() => {
        status.textContent = "The release feed is unavailable right now. Try the releases page.";
      });
  }

  function createReleaseCard(release, asset) {
    const card = document.createElement("article");
    card.className = "release-card glass-card";
    const version = document.createElement("span");
    version.className = "card-kicker";
    version.textContent = release.tag_name || "MICAH PREMODS RELEASE";
    const title = document.createElement("h3");
    title.textContent = asset.name.replace(/\.apk$/i, "");
    const description = document.createElement("p");
    description.textContent = release.body?.trim().slice(0, 180) || "A new app drop from the Micah PreMods universe.";
    const meta = document.createElement("span");
    meta.className = "asset-meta";
    meta.textContent = `${(asset.size / (1024 * 1024)).toFixed(1)} MB · APK`;
    const download = document.createElement("a");
    download.className = "button button-primary download-button";
    download.href = asset.browser_download_url;
    download.textContent = "Download APK";
    download.setAttribute("aria-label", `Download ${asset.name}`);
    card.append(version, title, description, meta, download);
    return card;
  }
})();
