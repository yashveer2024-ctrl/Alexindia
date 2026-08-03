/*=========================================================
  Alexinda Link In Bio
  File : js/social.js
  Version : 1.1
=========================================================*/

"use strict";


const Social = {


    sheetURL:"",


    container:null,


    cache:[],


    defaultLinks:[]

    
};


/*=========================================================
 FETCH DATA
=========================================================*/


Social.fetch = async function(){



    try{


        /*
        Future Google Sheet/API connection
        */


        if(window.API){


            const response =

            await API.getSocialLinks();



            if(

                response &&

                response.success &&

                response.data &&

                response.data.length

            ){


                this.cache =

                response.data;



                this.render(

                    this.cache

                );


                return;


            }


        }




        /*
        Local fallback
        */


        this.cache =

        this.defaultLinks;



        this.render(

            this.cache

        );



    }



    catch(error){


        console.error(

            "[Social]",

            error

        );



        this.cache =

        this.defaultLinks;



        this.render(

            this.cache

        );



    }



};






/*=========================================================
 CREATE CARD
=========================================================*/

Social.card=function(item){

return `

<article class="social-card reveal lift">

<i class="${item.icon || ""}"></i>

<div>

<h3>${item.title || ""}</h3>

<p>${item.description || ""}</p>

</div>


<a

href="${item.url || "#"}"

target="_blank"

class="visit-btn social-link"

data-platform="${item.platform || ""}"

data-url="${item.url || "#"}"

>

Open

</a>

</article>

`;

};

/*=========================================================
 RENDER
=========================================================*/


Social.render=function(list){



    if(!this.container)

        return;



    const active =

    list.filter(

        item=>item.active !== false

    );



    this.container.innerHTML =

    active

    .map(

        item=>this.card(item)

    )

    .join("");



    this.bind();



    if(window.Utils)

        Utils.revealElements();



};






/*=========================================================
 TRACK
=========================================================*/


Social.track=function(

    platform,

    url

){


    if(!window.Analytics)

        return;



    Analytics.track(

        "social_click",

        {

            platform,

            url

        }

    );



};






/*=========================================================
 EVENTS
=========================================================*/


Social.bind=function(){



    document

    .querySelectorAll(

        ".social-link"

    )

    .forEach(button=>{


        button.addEventListener(

            "click",

            ()=>{


                Social.track(

                    button.dataset.platform,

                    button.dataset.url

                );


            }

        );


    });



};






/*=========================================================
 REFRESH
=========================================================*/


Social.refresh=function(){


    this.fetch();


};






/*=========================================================
 SEARCH
=========================================================*/


Social.search=function(keyword){



    keyword =

    keyword.toLowerCase();



    const result =

    this.cache.filter(item=>


        item.title

        .toLowerCase()

        .includes(keyword)


    );



    this.render(

        result

    );



};






/*=========================================================
 ENABLE
=========================================================*/


Social.enable=function(platform){



    this.cache.forEach(item=>{


        if(item.platform===platform)

            item.active=true;


    });



    this.render(

        this.cache

    );



};






/*=========================================================
 DISABLE
=========================================================*/


Social.disable=function(platform){



    this.cache.forEach(item=>{


        if(item.platform===platform)

            item.active=false;


    });



    this.render(

        this.cache

    );



};






/*=========================================================
 GET
=========================================================*/


Social.get=function(platform){



    return this.cache.find(

        item=>

        item.platform===platform

    );


};






/*=========================================================
 INIT
=========================================================*/


Social.init=function(){



    this.container =

    document.getElementById(

        "socialContainer"

    );



    this.fetch();



};







/*=========================================================
 LOAD ALIAS

 Used by main.js

=========================================================*/


Social.load = async function(){


    this.container =

    document.getElementById(

        "socialContainer"

    );


    return await this.fetch();



};






/*=========================================================
 AUTO INIT

 Disabled because main.js controls loading

=========================================================*/


/*
document.addEventListener(

"DOMContentLoaded",

()=>{

    Social.init();

}

);
*/






/*=========================================================
 EXPORT
=========================================================*/


window.Social = Social;





/*=========================================================
 END
=========================================================*/
