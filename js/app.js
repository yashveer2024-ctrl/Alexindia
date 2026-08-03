/*=========================================================
 Alexinda Link In Bio
 File : js/app.js
 Version : 2.0
 Purpose : Core Application Controller
=========================================================*/

"use strict";


const App = {


    version:"2.0.0",

    initialized:false,

    loader:null,

    scrollButton:null,

    year:null


};


/*=========================================================
INIT
=========================================================*/


App.init = async function(){


    if(this.initialized) return;


    this.initialized=true;


    console.log(
        "%cAlexinda Started",
        "color:#2563eb;font-size:16px;font-weight:bold"
    );


    this.cache();


    this.yearUpdate();


    this.bind();


    await this.loadModules();


    this.finishLoading();


};




/*=========================================================
CACHE DOM
=========================================================*/


App.cache=function(){


    this.loader=document.getElementById(
        "loader"
    );


    this.scrollButton=document.getElementById(
        "scrollTop"
    );


    this.year=document.getElementById(
        "currentYear"
    );


};




/*=========================================================
MODULE LOADER
=========================================================*/


App.loadModules=async function(){


    try{


        if(window.Theme){

            Theme.init();

        }



        if(window.Social){


            if(typeof Social.load==="function"){

                await Social.load();

            }

        }



        if(window.Products){


            if(typeof Products.load==="function"){

                await Products.load();

            }

        }



        if(window.Downloads){


            if(typeof Downloads.load==="function"){

                await Downloads.load();

            }

        }



        if(window.Analytics){


            Analytics.track(
                "application_loaded"
            );


        }



    }

    catch(error){


        console.error(
            "Application module error:",
            error
        );


    }



};




/*=========================================================
FINISH LOADING
=========================================================*/


App.finishLoading=function(){


    document.body.classList.remove(
        "loading"
    );


    if(this.loader){


        this.loader.classList.add(
            "hide"
        );


        setTimeout(()=>{


            if(this.loader){

                this.loader.remove();

            }


        },500);


    }


};





/*=========================================================
YEAR
=========================================================*/


App.yearUpdate=function(){


    if(this.year){


        this.year.textContent =
        new Date().getFullYear();


    }


};




/*=========================================================
SCROLL BUTTON
=========================================================*/


App.scrollCheck=function(){


    if(!this.scrollButton) return;



    if(window.scrollY > 300){


        this.scrollButton.classList.add(
            "show"
        );


    }

    else{


        this.scrollButton.classList.remove(
            "show"
        );


    }


};




App.scrollTop=function(){


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


};





/*=========================================================
IMAGE FALLBACK
=========================================================*/


App.imageFallback=function(){


    document
    .querySelectorAll("img")
    .forEach(img=>{


        img.addEventListener(
            "error",
            ()=>{


                if(
                    !img.dataset.failed
                ){


                    img.dataset.failed=true;


                    img.src =
                    "assets/images/placeholder.png";


                }


            }
        );


    });


};





/*=========================================================
SMOOTH LINKS
=========================================================*/


App.smoothLinks=function(){


    document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(link=>{


        link.addEventListener(
            "click",
            e=>{


                const id =
                link.getAttribute("href");


                const target =
                document.querySelector(id);



                if(target){


                    e.preventDefault();


                    target.scrollIntoView({

                        behavior:"smooth"

                    });


                }


            }
        );


    });


};





/*=========================================================
NETWORK
=========================================================*/


App.network=function(){



    window.addEventListener(
        "online",
        ()=>{


            if(window.Utils){

                Utils.toast(
                    "Back Online"
                );

            }


        }
    );



    window.addEventListener(
        "offline",
        ()=>{


            if(window.Utils){

                Utils.toast(
                    "Internet Offline"
                );

            }


        }
    );


};





/*=========================================================
EVENTS
=========================================================*/


App.bind=function(){



    window.addEventListener(

        "scroll",

        ()=>{

            App.scrollCheck();

        }

    );



    if(this.scrollButton){


        this.scrollButton.addEventListener(

            "click",

            ()=>{

                App.scrollTop();

            }

        );


    }



    this.imageFallback();


    this.smoothLinks();


    this.network();



};





/*=========================================================
EMERGENCY LOADER RELEASE
=========================================================*/


setTimeout(()=>{


    if(window.App){


        App.finishLoading();


    }


},7000);





/*=========================================================
START
=========================================================*/


document.addEventListener(

"DOMContentLoaded",

()=>{


    App.init();


}

);




window.App=App;


/*=========================================================
END
=========================================================*/
