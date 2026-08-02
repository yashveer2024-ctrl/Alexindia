/*=========================================================
 Alexinda Link In Bio
 File : service-worker.js
 Version : 1.0
=========================================================*/


const CACHE_NAME = "alexinda-cache-v1";


const STATIC_FILES = [

    "/",

    "/index.html",

    "/css/style.css",

    "/css/animations.css",

    "/css/responsive.css",

    "/js/main.js",

    "/js/api.js",

    "/js/analytics.js",

    "/js/theme.js",

    "/js/share.js",

    "/js/social.js",

    "/js/products.js",

    "/js/downloads.js",

    "/js/utils.js",

    "/manifest.json",

    "/assets/images/favicon.png",

    "/assets/icons/icon-192.png",

    "/assets/icons/icon-512.png"

];



/*=========================================================
 INSTALL
=========================================================*/


self.addEventListener(

    "install",

    event => {


        event.waitUntil(

            caches.open(

                CACHE_NAME

            )

            .then(

                cache =>

                cache.addAll(

                    STATIC_FILES

                )

            )

        );


        self.skipWaiting();


    }

);



/*=========================================================
 ACTIVATE
=========================================================*/


self.addEventListener(

    "activate",

    event => {


        event.waitUntil(


            caches.keys()

            .then(

                keys => {


                    return Promise.all(

                        keys

                        .filter(

                            key =>

                            key !== CACHE_NAME

                        )

                        .map(

                            key =>

                            caches.delete(key)

                        )

                    );


                }

            )

        );


        self.clients.claim();


    }

);




/*=========================================================
 FETCH
=========================================================*/


self.addEventListener(

    "fetch",

    event => {


        const request = event.request;



        event.respondWith(


            caches.match(request)

            .then(

                cached => {


                    if(cached){

                        return cached;

                    }



                    return fetch(request)

                    .then(

                        response => {


                            if(

                                !response ||

                                response.status !== 200 ||

                                response.type === "opaque"

                            ){

                                return response;

                            }



                            const clone =

                            response.clone();



                            caches.open(

                                CACHE_NAME

                            )

                            .then(

                                cache =>

                                cache.put(

                                    request,

                                    clone

                                )

                            );



                            return response;


                        }

                    )

                    .catch(

                        ()=>{


                            if(

                                request.mode === "navigate"

                            ){

                                return caches.match(

                                    "/index.html"

                                );

                            }


                        }

                    );


                }

            )


        );


    }

);



/*=========================================================
 BACKGROUND UPDATE MESSAGE
=========================================================*/


self.addEventListener(

    "message",

    event=>{


        if(

            event.data &&

            event.data.action === "skipWaiting"

        ){

            self.skipWaiting();

        }


    }

);



/*=========================================================
 END
=========================================================*/