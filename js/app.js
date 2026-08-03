/*=========================================================
 Alexinda Link In Bio
 File : js/api.js
 Version : 3.0
 Google Apps Script API Connector
=========================================================*/

"use strict";

const API = {

    /*=====================================================
      GOOGLE APPS SCRIPT WEB APP URL
    =====================================================*/

    BASE_URL:
    "https://script.google.com/macros/s/AKfycbzu-eGSsoBojxdHus3A8vhZ-OvofPmwOgyS5VnRkLPpXoMtd6G_8uE7L3WhPg5rLb8u6w/exec",



    /*=====================================================
      REQUEST TIMEOUT
    =====================================================*/

    TIMEOUT:15000,



    /*=====================================================
      BUILD URL
    =====================================================*/

    buildURL:function(action){

        return (

            this.BASE_URL +

            "?action=" +

            encodeURIComponent(action)

        );

    },



    /*=====================================================
      FETCH WITH TIMEOUT
    =====================================================*/

    fetchWithTimeout:async function(

        url,

        options={}

    ){

        const controller =

        new AbortController();

        const timer =

        setTimeout(

            ()=>controller.abort(),

            this.TIMEOUT

        );

        try{

            const response =

            await fetch(

                url,

                {

                    ...options,

                    signal:controller.signal

                }

            );

            clearTimeout(timer);

            return response;

        }

        catch(error){

            clearTimeout(timer);

            throw error;

        }

    },



    /*=====================================================
      GET REQUEST
    =====================================================*/

    get:async function(action){

        try{

            const response =

            await this.fetchWithTimeout(

                this.buildURL(action)

            );

            if(!response.ok){

                throw new Error(

                    "HTTP " +

                    response.status

                );

            }

            return await response.json();

        }

        catch(error){

            console.error(

                "[API GET]",

                error

            );

            return{

                success:false,

                error:error.message

            };

        }

    },


    /*=====================================================
      POST REQUEST
    =====================================================*/

    post: async function (payload = {}) {

        try {

            const response =
                await this.fetchWithTimeout(

                    this.BASE_URL,

                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(payload)

                    }

                );

            if (!response.ok) {

                throw new Error(

                    "HTTP " + response.status

                );

            }

            return await response.json();

        }

        catch (error) {

            console.error(

                "[API POST]",

                error

            );

            return {

                success: false,

                error: error.message

            };

        }

    },



    /*=====================================================
      CONFIG
    =====================================================*/

    getConfig: function () {

        return this.get("config");

    },



    /*=====================================================
      SOCIAL LINKS
    =====================================================*/

    getSocialLinks: function () {

        return this.get("social");

    },



    /*=====================================================
      PRODUCTS
    =====================================================*/

    getProducts: function () {

        return this.get("products");

    },



    /*=====================================================
      DOWNLOADS
    =====================================================*/

    getDownloads: function () {

        return this.get("downloads");

    },



    /*=====================================================
      SEND ANALYTICS
    =====================================================*/

    sendAnalytics: function (payload = {}) {

        return this.post(payload);

    },



    /*=====================================================
      TRACK EVENT
    =====================================================*/

    track: function (

        event,

        data = {}

    ) {

        return this.sendAnalytics({

            event: event,

            page: location.pathname,

            url: location.href,

            userAgent: navigator.userAgent,

            timestamp: new Date().toISOString(),

            ...data

        });

    },

    /*=====================================================
      PING SERVER
    =====================================================*/

    ping: function () {

        return this.get("ping");

    },



    /*=====================================================
      CHECK CONNECTION
    =====================================================*/

    checkConnection: async function () {

        try {

            const response = await this.ping();

            return (

                response &&

                response.success === true

            );

        }

        catch (error) {

            console.error(

                "[API Connection]",

                error

            );

            return false;

        }

    },



    /*=====================================================
      VERSION
    =====================================================*/

    version: function () {

        return "3.0";

    }

};



/*=========================================================
 EXPORT
=========================================================*/

window.API = API;



/*=========================================================
 END OF FILE
=========================================================*/
