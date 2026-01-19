// Simple Add to Cart System
let cartCount = 0;

function addToCart(product, price){
  cartCount++;
  document.getElementById('cart-count').innerText = cartCount;
  alert(`${product} added to cart!`);
}

// Product Filter
function filterProducts(category){
  let products = document.getElementsByClassName('product');
  for(let i=0; i<products.length; i++){
    if(category === 'all'){
      products[i].style.display = 'block';
    } else {
      if(products[i].classList.contains(category)){
        products[i].style.display = 'block';
      } else {
        products[i].style.display = 'none';
      }
    }
  }
}
