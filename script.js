// Use an ISO date/time with timezone, e.g. 2027-12-18T10:00:00+01:00
const WEDDING_DATE = "2027-07-17T00:00:00+01:00";
const $ = (id) => document.getElementById(id);
const sitePreloader = $("sitePreloader");
if (sitePreloader) {
  sitePreloader.classList.add("is-visible");
  requestAnimationFrame(() => {
    window.setTimeout(() => sitePreloader.classList.add("is-hidden"), 260);
  });
}
const menu = $("menu"), nav = $("nav");
menu.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
function countdown(){
  if(!WEDDING_DATE){$("countNote").textContent="ADD YOUR WEDDING DATE IN script.js TO START THE COUNTDOWN";return;}
  const diff = new Date(WEDDING_DATE).getTime()-Date.now();
  if(!Number.isFinite(diff)){$("countNote").textContent="PLEASE CHECK THE DATE FORMAT";return;}
  if(diff<=0){["days","hours","minutes","seconds"].forEach(id=>$(id).textContent="00");$("countNote").textContent="TODAY IS THE DAY — LET THE CELEBRATION BEGIN!";return;}
  const values={days:Math.floor(diff/86400000),hours:Math.floor(diff%86400000/3600000),minutes:Math.floor(diff%3600000/60000),seconds:Math.floor(diff%60000/1000)};
  Object.entries(values).forEach(([id,n])=>$(id).textContent=String(n).padStart(2,"0"));
}
countdown();setInterval(countdown,1000);
// Demo only: this form does not transmit or store RSVP submissions.
let keepsakeDetails = null;
$("rsvpForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.currentTarget;
  const guestName = form.elements.namedItem("name").value.trim();
  const attending = form.elements.namedItem("attendance").value === "Joyfully accepts";
  const response = attending
    ? "We look forward to celebrating with you."
    : "Thank you for sharing your good wishes.";
  const notice = $("notice");
  notice.textContent = "Thank you for responding. This is a demo form and your RSVP has not been sent or saved yet.";
  notice.classList.add("is-success");
  $("keepsakeName").textContent = guestName;
  $("keepsakeMessage").textContent = response;
  $("keepsakeStatus").textContent = "";
  $("rsvpKeepsake").hidden = false;
  $("keepsakeTitle").focus();
  keepsakeDetails = { guestName, response };
  form.reset();
});
$("downloadKeepsake").addEventListener("click", () => {
  if (!keepsakeDetails) return;
  const escapeXml = value =>
    String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;"
    })[character]);
  const name = escapeXml(keepsakeDetails.guestName);
  const response = escapeXml(keepsakeDetails.response);
  const longName = keepsakeDetails.guestName.length > 28
    ? ' textLength="920" lengthAdjust="spacingAndGlyphs"'
    : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760" role="img" aria-labelledby="title description">
  <title id="title">Wedding keepsake for ${name}</title>
  <desc id="description">${response} White Wedding and Reception, 17 July 2027, Treasure Baptist Church, Asaba.</desc>
  <rect width="1200" height="760" fill="#f7f3ec"/>
  <rect x="36" y="36" width="1128" height="688" fill="none" stroke="#d9c7a2" stroke-width="2"/>
  <rect x="52" y="52" width="1096" height="656" fill="none" stroke="#e7dfd1"/>
  <text x="600" y="190" text-anchor="middle" fill="#b79a65" font-family="Georgia,serif" font-size="28" letter-spacing="5">M &amp; A</text>
  <text x="600" y="255" text-anchor="middle" fill="#777064" font-family="Arial,sans-serif" font-size="16" letter-spacing="4">A KEEPSAKE FOR YOU</text>
  <text x="600" y="342" text-anchor="middle" fill="#29251f" font-family="Georgia,serif" font-size="36" font-style="italic">With thanks,</text>
  <text x="600" y="412" text-anchor="middle" fill="#29251f" font-family="Georgia,serif" font-size="52"${longName}>${name}</text>
  <text x="600" y="468" text-anchor="middle" fill="#777064" font-family="Arial,sans-serif" font-size="20">${response}</text>
  <line x1="520" y1="518" x2="680" y2="518" stroke="#d9c7a2"/>
  <text x="600" y="570" text-anchor="middle" fill="#29251f" font-family="Arial,sans-serif" font-size="16" letter-spacing="2">WHITE WEDDING &amp; RECEPTION · 17 JULY 2027</text>
  <text x="600" y="610" text-anchor="middle" fill="#777064" font-family="Arial,sans-serif" font-size="15" letter-spacing="1">TREASURE BAPTIST CHURCH · ASABA, NIGERIA</text>
  <text x="600" y="674" text-anchor="middle" fill="#b79a65" font-family="Arial,sans-serif" font-size="12" letter-spacing="3">MADE WITH LOVE</text>
</svg>`;
  const objectUrl = URL.createObjectURL(
    new Blob([svg], { type: "image/svg+xml;charset=utf-8" })
  );
  const downloadLink = document.createElement("a");
  const nameForFile = keepsakeDetails.guestName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "guest";
  downloadLink.href = objectUrl;
  downloadLink.download = `${nameForFile}-wedding-keepsake.svg`;
  document.body.appendChild(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  $("keepsakeStatus").textContent = "Your keepsake is ready to save.";
});
$("copyGiftAccount").addEventListener("click", async () => {
  const accountNumber = $("giftAccountNumber").textContent.trim();
  const status = $("copyGiftStatus");
  if (!navigator.clipboard) {
    status.textContent = "Copy isn't available in this browser. Please copy the account number manually.";
    return;
  }
  try {
    await navigator.clipboard.writeText(accountNumber);
    status.textContent = "Account number copied.";
  } catch {
    status.textContent = "Couldn't copy the account number. Please copy it manually.";
  }
});

const galleryLightbox = $("galleryLightbox");
const galleryPhotos = [...document.querySelectorAll(".photos .photo img")];
if (
  galleryLightbox &&
  galleryPhotos.length &&
  typeof galleryLightbox.showModal === "function"
) {
  const lightboxImage = $("lightboxImage");
  const lightboxCaption = $("lightboxCaption");
  let activePhoto = 0;
  let touchStartX = null;

  function showPhoto(index) {
    activePhoto = (index + galleryPhotos.length) % galleryPhotos.length;
    const photo = galleryPhotos[activePhoto];
    lightboxImage.src = photo.currentSrc || photo.src;
    lightboxImage.alt = photo.alt;
    lightboxCaption.textContent = `${String(activePhoto + 1).padStart(2, "0")} / ${String(galleryPhotos.length).padStart(2, "0")}`;
  }

  function openLightbox() {
    document.documentElement.classList.add("dialog-open");
    galleryLightbox.addEventListener(
      "close",
      () => document.documentElement.classList.remove("dialog-open"),
      { once: true }
    );
    galleryLightbox.showModal();
  }

  galleryPhotos.forEach((photo, index) => {
    photo.closest(".photo").addEventListener("click", () => {
      showPhoto(index);
      openLightbox();
    });
  });

  $("closeLightbox").addEventListener("click", () => galleryLightbox.close());
  $("previousPhoto").addEventListener("click", () => showPhoto(activePhoto - 1));
  $("nextPhoto").addEventListener("click", () => showPhoto(activePhoto + 1));

  galleryLightbox.addEventListener("click", event => {
    if (event.target === galleryLightbox) galleryLightbox.close();
  });
  galleryLightbox.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPhoto(activePhoto - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(activePhoto + 1);
    }
  });

  const lightboxStage = galleryLightbox.querySelector(".lightbox-stage");
  lightboxStage.addEventListener("pointerdown", event => {
    touchStartX = event.pointerType === "touch" ? event.clientX : null;
  });
  lightboxStage.addEventListener("pointerup", event => {
    if (touchStartX === null) return;
    const swipeDistance = event.clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(swipeDistance) < 48) return;
    showPhoto(activePhoto + (swipeDistance < 0 ? 1 : -1));
  });
  lightboxStage.addEventListener("pointercancel", () => {
    touchStartX = null;
  });
}

const galleryTrack = $("galleryTrack");
const gallerySlides = [...document.querySelectorAll(".photos .photo")];
const galleryIndicators = [...document.querySelectorAll(".gallery-progress button")];
const gallerySlideStatus = $("gallerySlideStatus");
if (
  galleryTrack &&
  gallerySlides.length &&
  galleryIndicators.length === gallerySlides.length &&
  gallerySlideStatus
) {
  let progressFrame = 0;
  let statusTimer = 0;

  function getCurrentSlide() {
    const trackLeft = galleryTrack.getBoundingClientRect().left;
    return gallerySlides.reduce((closestIndex, slide, index) => {
      const currentDistance = Math.abs(
        gallerySlides[closestIndex].getBoundingClientRect().left - trackLeft
      );
      const nextDistance = Math.abs(slide.getBoundingClientRect().left - trackLeft);
      return nextDistance < currentDistance ? index : closestIndex;
    }, 0);
  }

  function updateGalleryProgress(announce = false) {
    const activeIndex = getCurrentSlide();
    galleryIndicators.forEach((indicator, index) => {
      if (index === activeIndex) indicator.setAttribute("aria-current", "true");
      else indicator.removeAttribute("aria-current");
    });
    if (announce) gallerySlideStatus.textContent = `Photo ${activeIndex + 1} of ${gallerySlides.length}`;
  }

  galleryTrack.addEventListener("scroll", () => {
    if (!progressFrame) {
      progressFrame = requestAnimationFrame(() => {
        progressFrame = 0;
        updateGalleryProgress();
      });
    }
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => updateGalleryProgress(true), 150);
  }, { passive: true });

  galleryIndicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      const trackLeft = galleryTrack.getBoundingClientRect().left;
      const slideLeft =
        gallerySlides[index].getBoundingClientRect().left - trackLeft + galleryTrack.scrollLeft;
      galleryTrack.scrollTo({
        left: slideLeft,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth"
      });
    });
  });
  updateGalleryProgress();
}

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const revealTargets = document.querySelectorAll(
    ".intro, .storypic, .storycopy, .single-event .featured, .gallery .wrap, .rsvp > *, .gift-registry .wrap, .closing > *"
  );
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
  );

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty(
      "--reveal-delay",
      `${Math.min(index % 4, 3) * 55}ms`
    );
    revealObserver.observe(element);
  });
  document.documentElement.classList.add("has-reveal");
}
