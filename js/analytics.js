/*=========================================================
  Alexinda Link In Bio
  File : js/analytics.js
  Version : 1.1
=========================================================*/

"use strict";


const Analytics = {


    sessionId:"",


    sessionStart:Date.now(),


    scroll25:false,

    scroll50:false,

    scroll75:false,

    scroll100:false,


    initialized:false,


    sending:false


};





/*=========================================================
INIT
=========================================================*/


Analytics.init=function(){



    if(this.initialized)

        return;



    this.initialized=true;



    if(window.Utils)

        this.sessionId=

        Utils.getSessionID();



    this.trackPageView();



    this.trackSessionStart();



    this.bind();



};







/*=========================================================
COMMON DATA
=========================================================*/


Analytics.common=function(){



    return {


        sessionId:this.sessionId,


        timestamp:

        window.Utils

        ? Utils.now()

        : new Date().toISOString(),


        page:

        location.pathname,


        url:

        location.href,


        title:

        document.title,


        language:

        navigator.language,


        browser:

        window.Utils

        ? Utils.getBrowser()

        : "Unknown",


        os:

        window.Utils

        ? Utils.getOS()

        : "Unknown",


        device:

        window.Utils

        ? Utils.getDeviceType()

        : "Unknown",


        screen:

        window.Utils

        ? Utils.screenSize()

        : "",


        referrer:

        document.referrer || "Direct"


    };


};







/*=========================================================
SEND
=========================================================*/


Analytics.send=async function(

    event,

    data={}

){



    if(this.sending)

        return;



    const payload={


        event,


        ...this.common(),


        ...data


    };



    console.log(

        "[Analytics]",

        payload

    );



    if(

        !window.API ||

        !API.sendAnalytics ||

        !API.BASE_URL

    )

        return;



    try{


        this.sending=true;



        await API.sendAnalytics(

            payload

        );


    }


    catch(error){


        console.error(

            "[Analytics]",

            error

        );


    }


    finally{


        this.sending=false;


    }



};







/*=========================================================
TRACK
=========================================================*/


Analytics.track=function(

    event,

    data={}

){


    return this.send(

        event,

        data

    );


};







/*=========================================================
PAGE
=========================================================*/


Analytics.trackPageView=function(){


    this.track(

        "page_view"

    );


};







/*=========================================================
SESSION START
=========================================================*/


Analytics.trackSessionStart=function(){


    this.track(

        "session_start"

    );


};







/*=========================================================
SESSION END
=========================================================*/


Analytics.trackSessionEnd=function(){



    if(

        !window.API ||

        !API.BASE_URL

    )

        return;



    const duration=

    Math.round(

        (

            Date.now()

            -

            this.sessionStart

        )

        /

        1000

    );



    try{


        navigator.sendBeacon(

            API.BASE_URL,

            JSON.stringify({

                action:"analytics",

                event:"session_end",

                duration,

                sessionId:this.sessionId

            })

        );


    }


    catch(error){



        console.error(

            "[Session End]",

            error

        );


    }



};







/*=========================================================
SCROLL
=========================================================*/


Analytics.checkScroll=function(){



    const height=

    document.documentElement.scrollHeight

    -

    window.innerHeight;



    if(height<=0)

        return;



    const percent=

    Math.round(

        window.scrollY /

        height *

        100

    );



    const events=[


        [25,"scroll_25","scroll25"],


        [50,"scroll_50","scroll50"],


        [75,"scroll_75","scroll75"],


        [100,"scroll_100","scroll100"]


    ];



    events.forEach(item=>{


        if(

            percent>=item[0]

            &&

            !this[item[2]]

        ){


            this[item[2]]=true;


            this.track(

                item[1]

            );


        }


    });


};







/*=========================================================
BUTTON TRACKING
=========================================================*/


Analytics.trackButtons=function(){



    document.addEventListener(

        "click",

        e=>{


            const btn=

            e.target.closest(

                "[data-track]"

            );



            if(!btn)

                return;



            this.track(

                "button_click",

                {


                    target:

                    btn.dataset.track,


                    text:

                    btn.innerText.trim()


                }

            );



        }

    );


};







/*=========================================================
ERROR TRACKING
=========================================================*/


Analytics.trackErrors=function(){



    window.addEventListener(

        "error",

        event=>{


            this.track(

                "javascript_error",

                {


                    message:

                    event.message,


                    file:

                    event.filename,


                    line:

                    event.lineno


                }

            );


        }

    );


};







/*=========================================================
VISIBILITY
=========================================================*/


Analytics.visibility=function(){



    document.addEventListener(

        "visibilitychange",

        ()=>{


            this.track(

                document.hidden

                ?

                "page_hidden"

                :

                "page_visible"

            );


        }

    );


};







/*=========================================================
BIND
=========================================================*/


Analytics.bind=function(){



    window.addEventListener(

        "scroll",

        Utils.throttle(

            ()=>{

                this.checkScroll();

            },

            250

        )

    );



    window.addEventListener(

        "beforeunload",

        ()=>{

            this.trackSessionEnd();

        }

    );



    this.trackButtons();


    this.trackErrors();


    this.visibility();



};







/*=========================================================
EXPORT

Initialization controlled by main.js

=========================================================*/


window.Analytics=Analytics;


/*=========================================================
END
=========================================================*/