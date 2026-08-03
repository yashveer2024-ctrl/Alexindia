/*=========================================================

 Alexinda Link In Bio

 File : js/main.js
 Version : 2.0

 Main Application Controller

=========================================================*/


"use strict";



const App = {



config:{},




/*=========================================================
 INIT
=========================================================*/


init: async function(){



console.log(
"Alexinda App Starting..."
);



try{



this.showLoader();




/*
LOAD CONFIG FROM GOOGLE SHEET
*/


await this.loadConfig();





/*
LOAD SOCIAL LINKS
*/


try{

if(window.Social){

await Social.load();

}

}
catch(e){

console.error("Social Load Error",e);

}

/*
LOAD PRODUCTS
*/


if(window.Products){

await Products.load();

}





/*
LOAD DOWNLOADS
*/


if(window.Downloads){

await Downloads.load();

}





/*
APPLY SETTINGS

*/


this.applyTheme();




/*
ANALYTICS PAGE VIEW

*/


if(window.Analytics){


Analytics.track(

"page_view",

{


title:

document.title


}

);


}




this.hideLoader();



console.log(

"Alexinda Loaded Successfully"

);



}

catch(error){


console.error(

"APP ERROR",

error

);



this.hideLoader();


}




},







/*=========================================================
 LOAD CONFIG
=========================================================*/


loadConfig: async function(){



if(!window.API)

return;



const response =

await API.getConfig();





if(

response &&

response.success

){


this.config =

response.data;



this.updateProfile();



}




},








/*=========================================================
 UPDATE PROFILE
=========================================================*/


updateProfile:function(){



const data =

this.config;



/*
TITLE
*/


if(data.siteName){


document.title =

data.siteName +

" | Link In Bio";



const logo =

document.querySelector(

".logo"

);



if(logo)

logo.textContent =

data.siteName;



}





/*
PROFILE IMAGE
*/


if(data.profileImage){


const img =

document.querySelector(

".profile-image"

);



if(img)

img.src =

data.profileImage;



const footerImg =

document.querySelector(

".footer-avatar"

);



if(footerImg)

footerImg.src =

data.profileImage;



}


/*
COVER IMAGE
*/


if(data.coverImage){


const img =

document.querySelector(

".cover-image"

);



if(img)

img.src =

data.coverImage;



}


/*
TAGLINE
*/


if(data.tagline){


const text =

document.querySelector(

".profile-card p"

);



if(text)

text.textContent =

data.tagline;



}




},







/*=========================================================
 THEME
=========================================================*/


applyTheme:function(){



const color =

this.config.themeColor;



if(color){


document.documentElement.style

.setProperty(

"--primary",

color

);



}



if(

String(this.config.darkMode)

.toLowerCase()

==="true"

){


document.body.classList.add(

"dark"

);



}



},







/*=========================================================
 LOADER
=========================================================*/


showLoader:function(){



const loader =

document.getElementById(

"loader"

);



if(loader)

loader.style.display="flex";



},






hideLoader:function(){



const loader =

document.getElementById(

"loader"

);



if(loader){



loader.style.opacity="0";



setTimeout(()=>{


loader.style.display="none";


},500);



}



}





};








/*=========================================================
 START APPLICATION
=========================================================*/


document.addEventListener(

"DOMContentLoaded",

()=>{


App.init();



});






window.App = App;
