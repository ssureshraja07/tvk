
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollEffects() {
  const location = useLocation();

  useEffect(() => {
    // Always start the new page from the top
    window.scrollTo(0, 0);

    const elements = document.querySelectorAll(
      "main section, main article, main [data-reveal]"
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("is-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px 0px 0px",
      }
    );

    elements.forEach((element) => {
      element.classList.remove("is-visible");
      element.classList.add("reveal-on-scroll");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [location.pathname, location.search]);

  return null;
}
