/*=========================================================
  Alexinda Link In Bio
  File : js/theme.js
  Version : 1.0
=========================================================*/

"use strict";

/*=========================================================
THEME MANAGER
=========================================================*/

const Theme = {

    storageKey: "alexinda_theme",

    body: document.body,

    button: document.getElementById("themeToggle"),

    icon: null,

    current: "light"

};

/*=========================================================
SYSTEM THEME
=========================================================*/

Theme.systemTheme = function () {

    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

};

/*=========================================================
LOAD SAVED THEME
=========================================================*/

Theme.load = function () {

    const saved = localStorage.getItem(this.storageKey);

    if (saved === "dark" || saved === "light") {

        this.current = saved;

    } else {

        this.current = this.systemTheme();

    }

    this.apply(this.current, false);

};

/*=========================================================
SAVE
=========================================================*/

Theme.save = function (theme) {

    localStorage.setItem(

        this.storageKey,

        theme

    );

};

/*=========================================================
UPDATE ICON
=========================================================*/

Theme.updateIcon = function () {

    if (!this.button) return;

    this.icon = this.button.querySelector("i");

    if (!this.icon) return;

    if (this.current === "dark") {

        this.icon.className =

            "fa-solid fa-sun";

    } else {

        this.icon.className =

            "fa-solid fa-moon";

    }

};

/*=========================================================
APPLY
=========================================================*/

Theme.apply = function (theme, track = true) {

    this.current = theme;

    if (theme === "dark") {

        this.body.classList.add("dark");

    } else {

        this.body.classList.remove("dark");

    }

    this.updateIcon();

    this.save(theme);

    if (track && window.Analytics) {

        Analytics.track(

            "theme_changed",

            {

                theme

            }

        );

    }

};

/*=========================================================
TOGGLE
=========================================================*/

Theme.toggle = function () {

    const next =

        this.current === "dark"

            ? "light"

            : "dark";

    this.apply(next);

    if (window.Utils) {

        Utils.toast(

            `Switched to ${next} mode`

        );

    }

};

/*=========================================================
BUTTON EVENT
=========================================================*/

Theme.bind = function () {

    if (!this.button) return;

    this.button.addEventListener(

        "click",

        () => {

            this.toggle();

        }

    );

};

/*=========================================================
SYSTEM CHANGE
=========================================================*/

Theme.watchSystem = function () {

    const media =

        window.matchMedia(

            "(prefers-color-scheme: dark)"

        );

    media.addEventListener(

        "change",

        (e) => {

            const stored =

                localStorage.getItem(

                    Theme.storageKey

                );

            if (stored) return;

            Theme.apply(

                e.matches

                    ? "dark"

                    : "light",

                false

            );

        }

    );

};

/*=========================================================
INIT
=========================================================*/

Theme.init = function () {

    this.load();

    this.bind();

    this.watchSystem();

};

/*=========================================================
AUTO INIT
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        Theme.init();

    }

);

/*=========================================================
EXPORT
=========================================================*/

window.Theme = Theme;

/*=========================================================
END OF FILE
=========================================================*/