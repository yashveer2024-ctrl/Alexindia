/*=========================================================
  Alexinda Link In Bio
  File : js/downloads.js
  Version : 1.1
=========================================================*/

"use strict";


const Downloads = {


    container:null,


    cache:[],


    loading:false


};





/*=========================================================
LOAD
=========================================================*/


Downloads.load = async function(){



    if(this.loading)

        return;



    this.loading=true;



    try{


        this.container =

        document.getElementById(

            "downloadsContainer"

        );



        const response =

        await API.getDownloads();



        let data=[];



        if(

            response &&

            Array.isArray(response.data)

        ){


            data=response.data;


        }


        else if(

            Array.isArray(response)

        ){


            data=response;


        }




        this.cache =


        data

        .filter(item=>{


            return String(

                item.Active ?? true

            )

            .toLowerCase()

            !== "false";


        })


        .sort((a,b)=>{


            return Number(

                a.Order || 0

            )

            -

            Number(

                b.Order || 0

            );


        });



        this.render();



    }


    catch(error){



        console.error(

            "[Downloads]",

            error

        );



        this.empty();



    }


    finally{


        this.loading=false;


    }



};







/*=========================================================
EMPTY
=========================================================*/


Downloads.empty=function(){



    if(!this.container)

        return;



    this.container.innerHTML=`


<div class="empty-downloads">


<i class="fa-solid fa-folder-open"></i>


<h3>No Downloads Available</h3>


<p>

Upload files and connect Google Drive.

</p>


</div>


`;



};







/*=========================================================
CARD
=========================================================*/


Downloads.card=function(item,index){



    return `


<article class="download-card reveal lift">


<i class="${item.Icon || "fa-solid fa-file"}"></i>



<h3>

${item.Title || ""}

</h3>



<p>

${item.Description || ""}

</p>



<a

href="${item.FileURL || "#"}"

target="_blank"

rel="noopener"

class="primary-btn download-btn"

data-index="${index}"

data-track="download"

>


Download


</a>



</article>


`;



};







/*=========================================================
RENDER
=========================================================*/


Downloads.render=function(){



    if(!this.container)

        return;



    if(!this.cache.length){


        this.empty();


        return;


    }



    this.container.innerHTML =


    this.cache

    .map(

        (item,index)=>

        this.card(item,index)

    )

    .join("");



    this.bind();



    if(window.Utils)

        Utils.revealElements();



};







/*=========================================================
TRACK
=========================================================*/


Downloads.track=function(item){



    if(!window.Analytics)

        return;



    Analytics.track(

        "download",

        {


            title:item.Title,


            file:item.FileURL


        }

    );


};







/*=========================================================
CLICK EVENTS
=========================================================*/


Downloads.bind=function(){



    document

    .querySelectorAll(

        ".download-btn"

    )

    .forEach(button=>{



        button.addEventListener(

            "click",

            ()=>{



                const index=

                Number(

                    button.dataset.index

                );



                const item=

                Downloads.cache[index];



                if(item)

                    Downloads.track(item);



            }

        );



    });



};







/*=========================================================
SEARCH
=========================================================*/


Downloads.search=function(keyword){



    keyword=

    keyword.toLowerCase();



    const result=


    this.cache.filter(item=>{


        return (

            item.Title || ""

        )

        .toLowerCase()

        .includes(keyword);



    });



    if(this.container)


    this.container.innerHTML =


    result

    .map(

        (item,index)=>

        this.card(item,index)

    )

    .join("");



    this.bind();



};







/*=========================================================
REFRESH
=========================================================*/


Downloads.refresh=function(){


    this.load();


};







/*=========================================================
INIT

Controlled by main.js

=========================================================*/


Downloads.init=function(){


    this.container=

    document.getElementById(

        "downloadsContainer"

    );


};







/*=========================================================
EXPORT
=========================================================*/


window.Downloads=Downloads;




/*=========================================================
END OF FILE
=========================================================*/