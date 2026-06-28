let cart=[];



function addCart(name,price){


cart.push({

name:name,
price:price

});


showCart();


}





function showCart(){


let output="";

let total=0;



cart.forEach((item,index)=>{


output +=

`

<p>

${item.name}
₹${item.price}


<button onclick="removeCart(${index})">

Remove

</button>


</p>


`;



total += item.price;


});



document.getElementById("cart-items").innerHTML=output;


document.getElementById("total").innerHTML=total;


document.getElementById("cart-count").innerHTML=cart.length;



}





function removeCart(index){


cart.splice(index,1);


showCart();


}





function clearCart(){


cart=[];


showCart();


}





function searchProduct(){


let input =
document.getElementById("search")
.value
.toLowerCase();


let products =
document.getElementsByClassName("card");



for(let i=0;i<products.length;i++){


let name =
products[i].innerText.toLowerCase();



if(name.includes(input))

products[i].style.display="block";


else

products[i].style.display="none";



}



}