
let cart = [];
let itemInput = document.getElementById("itemInput");
let addItemButton = document.getElementById("addItemButton");
let removeItemButton = document.getElementById("removeItemButton");
let cartList = document.getElementById("cart");
 

addItemButton.addEventListener("click", function () {
  let item = itemInput.value;
 
  if (item === "") {
    alert("Please enter an item.");   //if the input is empty, it shows an alert and stops (return)
    return;
  }
 
  cart.push(item); // Add item to cart array
  renderCart();
  itemInput.value = ""; // Clear the input field
});
 

removeItemButton.addEventListener("click", function () {
  cart.pop();    // removes last item from cart array, i.e. the last element from the array
  renderCart();   //calls this function to refresh what's shown on the screen
});
 

function renderCart() {
  cartList.innerHTML = ""; // clear existing list so not to dublicate items
  for (let i = 0; i < cart.length; i++) {
    let listItem = document.createElement("li");  //looping through the cart array, creating a <li> for each item, then setting the text inside the <li> equal to the item name
    listItem.innerText = cart[i];
    cartList.appendChild(listItem);
  }
}



cartList.addEventListener("click", (event) => {     //if user clicks on an item, a <li> then it will remove that spefic item
    if (event.target.tagName === "LI") {            //event.target tells you which element was clicked and tagName === "LI" checks if it is a <li> that's clicked on
        cartList.removeChild(event.target);
    }
});