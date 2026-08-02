/*=========================================================
  Alexinda Link In Bio
  File : js/products.js
  Version : 1.1
=========================================================*/

"use strict";


const Products = {


    container:null,


    cache:[],


    loading:false


};




/*=========================================================
LOAD PRODUCTS
=========================================================*/


Products.load = async function(){


    if(this.loading)

        return;


    this.loading=true;



    try{


        this.container =

        document.getElementById(

            "productsContainer"

        );



        const response =

        await API.getProducts();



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

            "[Products]",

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


Products.empty=function(){


    if(!this.container)

        return;



    this.container.innerHTML=`

    <div class="empty-products">


        <i class="fa-solid fa-box-open"></i>


        <h3>No Products Found</h3>


        <p>Add products from Google Sheets.</p>


    </div>

    `;


};







/*=========================================================
CARD
=========================================================*/


Products.card=function(product,index){



    const image =

    product.Image ||

    "assets/images/placeholder.png";



    return `


<article class="product-card reveal lift">


<div class="product-image">


<img

src="${image}"

alt="${product.Name || "Product"}"

loading="lazy"

onerror="this.onerror=null;this.src='assets/images/placeholder.png';"

>


${
product.Badge

?

`<span class="badge">${product.Badge}</span>`

:

""

}


</div>




<div class="product-content">


<h3>

${product.Name || ""}

</h3>



<p>

${product.Description || ""}

</p>




<div class="product-footer">


<span class="price">

${product.Price || ""}

</span>



<a

href="${product.BuyLink || "#"}"

target="_blank"

rel="noopener"

class="buy-btn"

data-index="${index}"

>


Buy Now


</a>



</div>


</div>


</article>


`;



};








/*=========================================================
RENDER
=========================================================*/


Products.render=function(){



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


Products.track=function(product){



    if(!window.Analytics)

        return;



    Analytics.track(

        "product_click",

        {

            product:

            product.Name,


            category:

            product.Category,


            price:

            product.Price,


            buyLink:

            product.BuyLink


        }

    );


};








/*=========================================================
CLICK EVENTS
=========================================================*/


Products.bind=function(){



    document

    .querySelectorAll(

        ".buy-btn"

    )

    .forEach(button=>{


        button.addEventListener(

            "click",

            ()=>{


                const index =

                Number(

                    button.dataset.index

                );



                const product =

                Products.cache[index];



                if(product)

                    Products.track(product);



            }

        );



    });



};







/*=========================================================
SEARCH
=========================================================*/


Products.search=function(keyword){



    keyword =

    keyword.toLowerCase();



    const result =


    this.cache.filter(item=>{


        return (

            item.Name || ""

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
FILTER
=========================================================*/


Products.filter=function(category){



    if(category==="all"){

        this.render();

        return;

    }



    const result =


    this.cache.filter(item=>{


        return item.Category===category;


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


Products.refresh=function(){


    this.load();


};







/*=========================================================
INIT
=========================================================*/


Products.init=function(){


    this.container =

    document.getElementById(

        "productsContainer"

    );


};







/*=========================================================
EXPORT
=========================================================*/


window.Products = Products;




/*=========================================================
END OF FILE
=========================================================*/