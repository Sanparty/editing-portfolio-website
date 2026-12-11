// js/components/menu.js
import { MENU_ITEMS } from "./menu-data.js";

function getCurrentPage() {
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf("/") + 1);
  return page === "" ? "index.html" : page;
}

function renderMenus() {
  const currentPage = getCurrentPage();

  // 1. Populate Mobile Overlay Menu
  const overlayContainer = document.querySelector("#myNav .overlay-content");
  if (overlayContainer) {
    overlayContainer.innerHTML = "";
    MENU_ITEMS.forEach((item) => {
      const link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.label;
      if (item.href === currentPage) {
        link.classList.add("active");
      }
      overlayContainer.appendChild(link);
    });
  }

  // 2. Populate Desktop Menubar (inserting before the email icon)
  const menubarList = document.querySelector(".menubar .menubar-list");
  if (menubarList) {
    const emailItem = menubarList.querySelector(".email_link");

    // Clear any existing category items while preserving the email button
    menubarList
      .querySelectorAll(".menuitem:not(.email_link)")
      .forEach((el) => el.remove());

    MENU_ITEMS.forEach((item) => {
      const wrapper = document.createElement("div");
      wrapper.className = "menubar-list menuitem";

      const link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.label;
      if (item.href === currentPage) {
        link.classList.add("active");
      }

      wrapper.appendChild(link);

      if (emailItem) {
        menubarList.insertBefore(wrapper, emailItem);
      } else {
        menubarList.appendChild(wrapper);
      }
    });
  }
}

// Run once the DOM is ready (modules are deferred by default, this adds extra safety)
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderMenus);
} else {
  renderMenus();
}
