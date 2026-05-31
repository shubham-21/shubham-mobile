/**
 * Shubham Chourasia — Mobile Portfolio Scripts
 */
(function () {
  "use strict";

  var bottomNavItems = document.querySelectorAll(".bottom-nav-item");
  var sections = [
    { id: "hero", el: document.getElementById("hero") },
    { id: "about", el: document.getElementById("about") },
    { id: "skills", el: document.getElementById("skills") },
    { id: "experience", el: document.getElementById("experience") },
    { id: "contact", el: document.getElementById("contact") },
  ].filter(function (s) {
    return s.el;
  });

  /* Animated counters */
  function animateCounter(element, target, duration) {
    var start = 0;
    var startTime = performance.now();

    function update(currentTime) {
      var elapsed = currentTime - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.floor(start + (target - start) * eased);
      if (progress < 1) requestAnimationFrame(update);
      else element.textContent = target;
    }

    requestAnimationFrame(update);
  }

  var countersStarted = false;

  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;
    document.querySelectorAll(".stat-number").forEach(function (counter) {
      var target = parseInt(counter.getAttribute("data-target"), 10);
      if (!isNaN(target)) animateCounter(counter, target, 2000);
    });
  }

  var heroStats = document.querySelector(".hero-stats");
  if (heroStats) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting) {
          startCounters();
          counterObserver.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    counterObserver.observe(heroStats);
  }

  /* Scroll reveal animations */
  var revealElements = document.querySelectorAll(".reveal");
  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* Bottom nav active state */
  function setActiveNav(sectionId) {
    bottomNavItems.forEach(function (item) {
      var match = item.getAttribute("data-section") === sectionId;
      item.classList.toggle("active", match);
    });
  }

  function getActiveSection() {
    var scrollPos = window.scrollY + window.innerHeight * 0.35;

    for (var i = sections.length - 1; i >= 0; i--) {
      var section = sections[i];
      if (scrollPos >= section.el.offsetTop) {
        return section.id;
      }
    }
    return "hero";
  }

  function onScroll() {
    setActiveNav(getActiveSection());
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Smooth scroll for nav links */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var href = this.getAttribute("href");
      if (!href || href === "#") return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        var sectionId = href.replace("#", "");
        if (sectionId) setActiveNav(sectionId);
      }
    });
  });

  /* Tenure badges */
  function formatTenure(startDateStr, endDateStr) {
    var start = new Date(startDateStr + "T00:00:00");
    var end = endDateStr ? new Date(endDateStr + "T00:00:00") : new Date();
    var years = end.getFullYear() - start.getFullYear();
    var months = end.getMonth() - start.getMonth();

    if (end.getDate() < start.getDate()) months -= 1;
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    if (years < 0) return "";

    var parts = [];
    if (years > 0) parts.push(years + "y");
    if (months > 0) parts.push(months + "mo");
    return parts.length ? parts.join(" ") : "<1mo";
  }

  document.querySelectorAll(".tenure-duration[data-start]").forEach(function (el) {
    var duration = formatTenure(el.getAttribute("data-start"), el.getAttribute("data-end"));
    if (duration) el.textContent = duration;
  });
})();
