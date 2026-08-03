/*=========================================================
  Alexinda Link In Bio
  File : js/main.js
  Version : 3.0
  Main Application Controller
=========================================================*/

"use strict";

const App = {

    config: {},

    initialized: false,

    /*=====================================================
      INIT
    =====================================================*/

    init: async function () {

        if (this.initialized)
            return;

        this.initialized = true;

        console.log("Alexinda App Starting...");

        this.showLoader();

        try {

            /*-----------------------------------------
              LOAD CONFIG
            -----------------------------------------*/

            await this.loadConfig();


            /*-----------------------------------------
              LOAD SOCIAL LINKS
            -----------------------------------------*/

            if (window.Social) {

                await Social.load();

            }


            /*-----------------------------------------
              LOAD PRODUCTS
            -----------------------------------------*/

            if (window.Products) {

                await Products.load();

            }


            /*-----------------------------------------
              LOAD DOWNLOADS
            -----------------------------------------*/

            if (window.Downloads) {

                await Downloads.load();

            }


            /*-----------------------------------------
              INIT ANALYTICS
            -----------------------------------------*/

            if (window.Analytics) {

                Analytics.init();

            }


            /*-----------------------------------------
              APPLY THEME
            -----------------------------------------*/

            this.applyTheme();


            /*-----------------------------------------
              HIDE LOADER
            -----------------------------------------*/

            this.hideLoader();

            console.log("Alexinda Loaded Successfully");

        }

        catch (error) {

            console.error("[APP]", error);

            this.hideLoader();

        }

    },



    /*=====================================================
      LOAD CONFIG
    =====================================================*/

    loadConfig: async function () {

        if (!window.API)
            return;

        try {

            const response =
                await API.getConfig();

            if (
                response &&
                response.success &&
                response.data
            ) {

                this.config =
                    response.data;

                this.updateProfile();

            }

        }

        catch (error) {

            console.error(
                "[Config]",
                error
            );

        }

    },

    /*=====================================================
      UPDATE PROFILE
    =====================================================*/

    updateProfile: function () {

        const data = this.config;

        /*-----------------------------------------
          SITE TITLE
        -----------------------------------------*/

        if (data.siteName) {

            document.title =
                data.siteName + " | Link In Bio";

            const logo =
                document.querySelector(".logo");

            if (logo)
                logo.textContent = data.siteName;

            const heading =
                document.getElementById("siteName");

            if (heading)
                heading.textContent = data.siteName;

            const footerName =
                document.getElementById("footerName");

            if (footerName)
                footerName.textContent = data.siteName;

        }


        /*-----------------------------------------
          tagline
        -----------------------------------------*/

        if (data.tagline) {

            const tag =
                document.getElementById("siteTagline");

            if (tag)
                tag.textContent = data.tagline;

            const footerTag =
                document.getElementById("footerTagline");

            if (footerTag)
                footerTag.textContent = data.tagline;

        }


        /*-----------------------------------------
          PROFILE IMAGE
        -----------------------------------------*/

        if (data.profileImage) {

            const profile =
                document.getElementById("profileImage");

            if (profile)
                profile.src = data.profileImage;

            const footer =
                document.getElementById("footerImage");

            if (footer)
                footer.src = data.profileImage;

        }


        /*-----------------------------------------
          COVER IMAGE
        -----------------------------------------*/

        if (
            data.coverImage &&
            data.coverImage !== ""
        ) {

            const cover =
                document.querySelector(".hero-cover");

            if (cover) {

                cover.style.backgroundImage =
                    `url('${data.coverImage}')`;

            }

        }


        /*-----------------------------------------
          EMAIL
        -----------------------------------------*/

        if (data.Email) {

            const email =
                document.querySelector(
                    'a[href^="mailto:"]'
                );

            if (email)
                email.href =
                    "mailto:" + data.Email;

        }


        /*-----------------------------------------
          FLOATING WHATSAPP
        -----------------------------------------*/

        if (data.WhatsApp) {

            const wa =
                document.getElementById(
                    "floatingWhatsapp"
                );

            if (wa)
                wa.href = data.WhatsApp;

        }


        /*-----------------------------------------
          THEME COLOR
        -----------------------------------------*/

        if (data.themeColor) {

            document
                .documentElement
                .style
                .setProperty(
                    "--primary",
                    data.themeColor
                );

            const meta =
                document.querySelector(
                    'meta[name="theme-color"]'
                );

            if (meta)
                meta.setAttribute(
                    "content",
                    data.themeColor
                );

        }


        /*-----------------------------------------
          DARK MODE
        -----------------------------------------*/

        if (
            String(data.darkMode)
                .toLowerCase() === "true"
        ) {

            document.body.classList.add(
                "dark"
            );

        } else {

            document.body.classList.remove(
                "dark"
            );

        }

    },



    /*=====================================================
      APPLY THEME
    =====================================================*/

    applyTheme: function () {

        if (!this.config)
            return;

        if (this.config.themeColor) {

            document.documentElement.style.setProperty(
                "--primary",
                this.config.themeColor
            );

        }

    },

App.applyTheme = function () {

    const data = this.config;

    if (data.themeColor) {
        document.documentElement.style.setProperty(
            "--primary",
            data.themeColor
        );
    }

    if (String(data.darkMode).toLowerCase() === "true") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }

};

    /*=====================================================
      SHOW LOADER
    =====================================================*/

    showLoader: function () {

        const loader =
            document.getElementById("loader");

        if (!loader)
            return;

        loader.style.display = "flex";
        loader.style.opacity = "1";

    },



    /*=====================================================
      HIDE LOADER
    =====================================================*/

    hideLoader: function () {

        const loader =
            document.getElementById("loader");

        if (!loader)
            return;

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 400);

    },



    /*=====================================================
      SHARE BUTTON
    =====================================================*/

    share: async function () {

        try {

            if (navigator.share) {

                await navigator.share({

                    title: document.title,

                    text: document.title,

                    url: location.href

                });

            } else {

                await navigator.clipboard.writeText(location.href);

                alert("Link copied successfully.");

            }

        }

        catch (e) {

            console.log(e);

        }

    },



    /*=====================================================
      COPY LINK
    =====================================================*/

    copyLink: async function () {

        try {

            await navigator.clipboard.writeText(location.href);

            alert("Link copied.");

        }

        catch (e) {

            console.error(e);

        }

    },



    /*=====================================================
      BIND EVENTS
    =====================================================*/

    bindEvents: function () {

        const shareBtn =
            document.getElementById("shareBtn");

        if (shareBtn) {

            shareBtn.addEventListener("click", () => {

                this.share();

            });

        }



        const copyBtn =
            document.getElementById("copyBtn");

        if (copyBtn) {

            copyBtn.addEventListener("click", () => {

                this.copyLink();

            });

        }



        const scrollTop =
            document.getElementById("scrollTop");

        if (scrollTop) {

            scrollTop.addEventListener("click", () => {

                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            });

        }



        window.addEventListener("scroll", () => {

            if (!scrollTop)
                return;

            if (window.scrollY > 400) {

                scrollTop.classList.add("show");

            } else {

                scrollTop.classList.remove("show");

            }

        });

    }

};



/*=========================================================
  START APP
=========================================================*/

document.addEventListener(
    "DOMContentLoaded",
    () => {

        App.init();

        App.bindEvents();

    }
);



/*=========================================================
  EXPORT
=========================================================*/

window.App = App;



/*=========================================================
  END OF FILE
=========================================================*/
