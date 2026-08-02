/*=========================================================
 Alexinda Link In Bio

 File : js/api.js
 Version : 2.0

 Google Apps Script API Connector

=========================================================*/


"use strict";



const API = {



/*
=========================================================
PUT YOUR DEPLOYED GOOGLE APPS SCRIPT URL HERE

Example:

https://script.google.com/macros/s/XXXX/exec

=========================================================
*/


BASE_URL:

"https://script.google.com/macros/s/AKfycbzu-eGSsoBojxdHus3A8vhZ-OvofPmwOgyS5VnRkLPpXoMtd6G_8uE7L3WhPg5rLb8u6w/exec",





/*=========================================================
 GET REQUEST
=========================================================*/


get: async function(action){


try{


const url =

this.BASE_URL +

"?action=" +

encodeURIComponent(action);



const response =

await fetch(url);



const data =

await response.json();



return data;



}

catch(error){


console.error(

"API GET ERROR",

error

);



return {

success:false,

error:error.message

};



}



},







/*=========================================================
 POST REQUEST
=========================================================*/


post: async function(payload){


try{


const response =

await fetch(

this.BASE_URL,

{


method:"POST",


headers:{


"Content-Type":

"application/json"


},


body:

JSON.stringify(payload)



}

);



return await response.json();



}

catch(error){


console.error(

"API POST ERROR",

error

);



return {

success:false,

error:error.message

};



}



},







/*=========================================================
 CONFIG
=========================================================*/


getConfig:function(){


return this.get(

"config"

);


},







/*=========================================================
 SOCIAL LINKS
=========================================================*/


getSocialLinks:function(){


return this.get(

"social"

);


},







/*=========================================================
 PRODUCTS
=========================================================*/


getProducts:function(){


return this.get(

"products"

);


},







/*=========================================================
 DOWNLOADS
=========================================================*/


getDownloads:function(){


return this.get(

"downloads"

);


},







/*=========================================================
 ANALYTICS EVENT
=========================================================*/


track:function(event,data={}){


return this.post({


event:event,


page:

location.pathname,


url:

location.href,


userAgent:

navigator.userAgent,



...data



});


}





};





window.API = API;