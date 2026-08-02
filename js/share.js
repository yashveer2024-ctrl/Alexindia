/*=========================================================
  Alexinda Link In Bio
  File : js/share.js
  Version : 1.0
=========================================================*/

"use strict";

/*=========================================================
SHARE MODULE
=========================================================*/

const Share = {

    title: document.title,

    text: "Connect with Alexinda | Official Link in Bio",

    url: window.location.href,

    shareButton: document.getElementById("shareBtn"),

    copyButton: document.getElementById("copyBtn")

};

/*=========================================================
WEB SHARE API
=========================================================*/

Share.nativeShare = async function () {

    if (!navigator.share) {

        return false;

    }

    try {

        await navigator.share({

            title: this.title,

            text: this.text,

            url: this.url

        });

        if (window.Analytics) {

            Analytics.track("share_success", {

                method: "native"

            });

        }

        if (window.Utils) {

            Utils.toast("Thanks for sharing ❤️");

        }

        return true;

    }

    catch (error) {

        if (window.Analytics) {

            Analytics.track("share_cancelled");

        }

        return false;

    }

};

/*=========================================================
COPY LINK
=========================================================*/

Share.copy = async function () {

    if (window.Utils) {

        await Utils.copyText(this.url);

    }

    if (window.Analytics) {

        Analytics.track("copy_link", {

            url: this.url

        });

    }

};

/*=========================================================
FALLBACK SHARE
=========================================================*/

Share.fallback = function () {

    this.copy();

    alert(
        "Your browser doesn't support the Share API.\n\nThe link has been copied to your clipboard."
    );

};

/*=========================================================
MAIN SHARE
=========================================================*/

Share.share = async function () {

    const success = await this.nativeShare();

    if (!success) {

        this.fallback();

    }

};

/*=========================================================
SOCIAL SHARE LINKS
=========================================================*/

Share.links = {

    facebook() {

        return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(Share.url)}`;

    },

    twitter() {

        return `https://twitter.com/intent/tweet?url=${encodeURIComponent(Share.url)}&text=${encodeURIComponent(Share.text)}`;

    },

    telegram() {

        return `https://t.me/share/url?url=${encodeURIComponent(Share.url)}&text=${encodeURIComponent(Share.text)}`;

    },

    whatsapp() {

        return `https://wa.me/?text=${encodeURIComponent(Share.text + " " + Share.url)}`;

    },

    linkedin() {

        return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(Share.url)}`;

    }

};

/*=========================================================
OPEN SHARE WINDOW
=========================================================*/

Share.open = function (network) {

    if (!this.links[network]) return;

    window.open(

        this.links[network](),

        "_blank",

        "width=650,height=650"

    );

    if (window.Analytics) {

        Analytics.track(

            "social_share",

            {

                network

            }

        );

    }

};

/*=========================================================
GENERATE QR LINK
=========================================================*/

Share.qrURL = function () {

    return `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(this.url)}`;

};

/*=========================================================
DOWNLOAD QR
=========================================================*/

Share.downloadQR = function () {

    const a = document.createElement("a");

    a.href = this.qrURL();

    a.download = "alexinda-qr.png";

    document.body.appendChild(a);

    a.click();

    a.remove();

    if (window.Analytics) {

        Analytics.track(

            "download_qr"

        );

    }

};

/*=========================================================
BUTTON EVENTS
=========================================================*/

Share.bind = function () {

    if (this.shareButton) {

        this.shareButton.addEventListener(

            "click",

            () => {

                this.share();

            }

        );

    }

    if (this.copyButton) {

        this.copyButton.addEventListener(

            "click",

            () => {

                this.copy();

            }

        );

    }

};

/*=========================================================
KEYBOARD SHORTCUT
Ctrl + Shift + S
=========================================================*/

document.addEventListener(

    "keydown",

    (e) => {

        if (

            e.ctrlKey &&

            e.shiftKey &&

            e.key.toLowerCase() === "s"

        ) {

            e.preventDefault();

            Share.share();

        }

    }

);

/*=========================================================
INIT
=========================================================*/

Share.init = function () {

    this.bind();

};

/*=========================================================
AUTO INIT
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        Share.init();

    }

);

/*=========================================================
EXPORT
=========================================================*/

window.Share = Share;

/*=========================================================
END OF FILE
=========================================================*/