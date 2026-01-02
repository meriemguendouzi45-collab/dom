document.addEventListener("DOMContentLoaded", function () {

  
  const products = document.querySelectorAll(".card");

  
  const totalSpan = document.querySelector(".total");

  function updateTotal() {
    let total = 0;

    products.forEach(card => {
      const priceText = card.querySelector(".unit-price").innerText;
      const price = parseFloat(priceText.replace("$", ""));
      const quantity = parseInt(card.querySelector(".quantity").innerText);

      total += price * quantity;
    });

    totalSpan.innerText = total + " $";
  }

  products.forEach(card => {
    const plusBtn = card.querySelector(".fa-plus-circle");
    const minusBtn = card.querySelector(".fa-minus-circle");
    const deleteBtn = card.querySelector(".fa-trash-alt");
    const likeBtn = card.querySelector(".fa-heart");
    const quantitySpan = card.querySelector(".quantity");

    
    plusBtn.addEventListener("click", function () {
      quantitySpan.innerText++;
      updateTotal();
    });

    
    minusBtn.addEventListener("click", function () {
      if (quantitySpan.innerText > 0) {
        quantitySpan.innerText--;
        updateTotal();
      }
    });

    
    deleteBtn.addEventListener("click", function () {
      card.parentElement.remove(); 
      updateTotal();
    });

    
    likeBtn.addEventListener("click", function () {
      likeBtn.classList.toggle("liked");
    });
  });
});

