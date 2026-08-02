/*=========================================================
  Alexinda Link In Bio
  File : js/utils.js
  Version : 1.0
=========================================================*/

"use strict";

/*=========================================================
DOM HELPERS
=========================================================*/

const $ = (selector, parent = document) => parent.querySelector(selector);

const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

/*=========================================================
EVENT HELPER
=========================================================*/

function on(element, event, callback, options = false) {

    if (!element) return;

    element.addEventListener(event, callback, options);

}

/*=========================================================
CREATE ELEMENT
=========================================================*/

function create(tag, className = "") {

    const el = document.createElement(tag);

    if (className)
        el.className = className;

    return el;

}

/*=========================================================
DEBOUNCE
=========================================================*/

function debounce(fn, delay = 300) {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer = setTimeout(() => {

            fn(...args);

        }, delay);

    };

}

/*=========================================================
THROTTLE
=========================================================*/

function throttle(fn, wait = 200) {

    let waiting = false;

    return (...args) => {

        if (waiting) return;

        fn(...args);

        waiting = true;

        setTimeout(() => {

            waiting = false;

        }, wait);

    };

}

/*=========================================================
LOCAL STORAGE
=========================================================*/

const Storage = {

    set(key, value) {

        localStorage.setItem(

            key,

            JSON.stringify(value)

        );

    },

    get(key, fallback = null) {

        const item = localStorage.getItem(key);

        if (!item) return fallback;

        try {

            return JSON.parse(item);

        }

        catch {

            return fallback;

        }

    },

    remove(key) {

        localStorage.removeItem(key);

    },

    clear() {

        localStorage.clear();

    }

};

/*=========================================================
COPY TO CLIPBOARD
=========================================================*/

async function copyText(text) {

    try {

        await navigator.clipboard.writeText(text);

        toast("Link copied successfully.");

        return true;

    }

    catch {

        toast("Unable to copy.");

        return false;

    }

}

/*=========================================================
TOAST
=========================================================*/

function toast(message = "") {

    let box = $("#toast");

    if (!box) {

        box = create("div");

        box.id = "toast";

        document.body.appendChild(box);

    }

    box.innerText = message;

    box.classList.add("show");

    clearTimeout(box.timer);

    box.timer = setTimeout(() => {

        box.classList.remove("show");

    }, 3000);

}

/*=========================================================
UUID
=========================================================*/

function uuid() {

    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx"

        .replace(/[xy]/g, c => {

            const r = Math.random() * 16 | 0;

            const v = c === "x"

                ? r

                : (r & 0x3 | 0x8);

            return v.toString(16);

        });

}

/*=========================================================
SESSION ID
=========================================================*/

function getSessionID() {

    let id = Storage.get("session_id");

    if (!id) {

        id = uuid();

        Storage.set("session_id", id);

    }

    return id;

}

/*=========================================================
TIME
=========================================================*/

function now() {

    return new Date().toISOString();

}

function currentDate() {

    return new Date().toLocaleDateString();

}

function currentTime() {

    return new Date().toLocaleTimeString();

}

/*=========================================================
DEVICE
=========================================================*/

function getDeviceType() {

    const ua = navigator.userAgent;

    if (/tablet|ipad/i.test(ua))
        return "Tablet";

    if (/mobile|android|iphone/i.test(ua))
        return "Mobile";

    return "Desktop";

}

/*=========================================================
BROWSER
=========================================================*/

function getBrowser() {

    const ua = navigator.userAgent;

    if (ua.includes("Firefox"))
        return "Firefox";

    if (ua.includes("Edg"))
        return "Edge";

    if (ua.includes("Chrome"))
        return "Chrome";

    if (ua.includes("Safari"))
        return "Safari";

    return "Unknown";

}

/*=========================================================
OS
=========================================================*/

function getOS() {

    const ua = navigator.userAgent;

    if (ua.includes("Windows"))
        return "Windows";

    if (ua.includes("Android"))
        return "Android";

    if (ua.includes("iPhone"))
        return "iOS";

    if (ua.includes("Mac"))
        return "macOS";

    if (ua.includes("Linux"))
        return "Linux";

    return "Unknown";

}

/*=========================================================
SCREEN
=========================================================*/

function screenSize() {

    return `${screen.width}x${screen.height}`;

}

/*=========================================================
QUERY PARAM
=========================================================*/

function query(name) {

    return new URLSearchParams(

        window.location.search

    ).get(name);

}

/*=========================================================
SMOOTH SCROLL
=========================================================*/

function smoothScroll(target) {

    const el =

        typeof target === "string"

            ? $(target)

            : target;

    if (!el) return;

    el.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}

/*=========================================================
IS IN VIEW
=========================================================*/

function inView(element) {

    const rect = element.getBoundingClientRect();

    return (

        rect.top < window.innerHeight * .85 &&

        rect.bottom > 0

    );

}

/*=========================================================
REVEAL ELEMENTS
=========================================================*/

function revealElements() {

    $$(".reveal").forEach(el => {

        if (inView(el))

            el.classList.add("active");

    });

}

/*=========================================================
RIPPLE EFFECT
=========================================================*/

function ripple(event) {

    const button = event.currentTarget;

    const circle = document.createElement("span");

    const size = Math.max(

        button.clientWidth,

        button.clientHeight

    );

    circle.style.width = size + "px";

    circle.style.height = size + "px";

    const rect = button.getBoundingClientRect();

    circle.style.left =

        event.clientX - rect.left - size / 2 + "px";

    circle.style.top =

        event.clientY - rect.top - size / 2 + "px";

    button.appendChild(circle);

    setTimeout(() => {

        circle.remove();

    }, 700);

}

/*=========================================================
NETWORK
=========================================================*/

function online() {

    return navigator.onLine;

}

/*=========================================================
LANGUAGE
=========================================================*/

function language() {

    return navigator.language;

}

/*=========================================================
REFERRER
=========================================================*/

function referrer() {

    return document.referrer || "Direct";

}

/*=========================================================
PAGE URL
=========================================================*/

function pageURL() {

    return window.location.href;

}

/*=========================================================
LOG
=========================================================*/

function log(...args) {

    console.log(

        "[Alexinda]",

        ...args

    );

}

/*=========================================================
INIT
=========================================================*/

window.addEventListener(

    "scroll",

    throttle(revealElements, 100)

);

window.addEventListener(

    "load",

    revealElements

);

/*=========================================================
GLOBAL EXPORT
=========================================================*/

window.Utils = {

    $,

    $$,

    on,

    create,

    debounce,

    throttle,

    Storage,

    toast,

    uuid,

    getSessionID,

    now,

    currentDate,

    currentTime,

    getDeviceType,

    getBrowser,

    getOS,

    screenSize,

    query,

    smoothScroll,

    revealElements,

    copyText,

    ripple,

    online,

    language,

    referrer,

    pageURL,

    log

};

/*=========================================================
END OF FILE
=========================================================*/