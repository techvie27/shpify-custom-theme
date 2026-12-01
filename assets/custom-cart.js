
document.addEventListener('DOMContentLoaded', function () {

  // =====================================
  // 1. AJAX ADD TO CART
  // =====================================

  const productForm = document.querySelector('#ajax-product-form');
  const message = document.querySelector('#cart-message');

  if (productForm) {

    productForm.addEventListener('submit', async function (event) {

      event.preventDefault();

      const formData = new FormData(productForm);

      try {

        const response = await fetch('/cart/add.js', {
          method: 'POST',
          body: formData
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.description || 'Unable to add product');
        }

        if (message) {
          message.textContent = 'Product added to cart!';
        }

        await updateCartDisplay();

      } catch (error) {

        if (message) {
          message.textContent = error.message;
        }

      }

    });

  }


  // =====================================
  // 2. AJAX QUANTITY UPDATE
  // =====================================

  const cartUpdateForms = document.querySelectorAll('.ajax-cart-update');

  cartUpdateForms.forEach(function (form) {

    form.addEventListener('submit', async function (event) {

      event.preventDefault();

      const formData = new FormData(form);
      const itemKey = formData.get('id');

      try {

        const response = await fetch('/cart/change.js', {
          method: 'POST',
          body: formData
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.description || 'Unable to update cart');
        }

        const updatedItem = result.items.find(function (item) {
          return item.key === itemKey;
        });

        const cartItem = document.querySelector(
          `[data-cart-item-key="${itemKey}"]`
        );

        if (updatedItem && cartItem) {

          const quantityElement = cartItem.querySelector('.cart-item-quantity');

          if (quantityElement) {
            quantityElement.textContent = updatedItem.quantity;
          }

          const subtotalElement = cartItem.querySelector('.cart-item-subtotal');

          if (subtotalElement) {
            subtotalElement.textContent = formatMoney(
              updatedItem.final_line_price,
              result.currency
            );
          }

        } else if (cartItem) {

          cartItem.remove();

        }

        await updateCartDisplay();

      } catch (error) {

        console.error('Cart update error:', error);

      }

    });

  });


  // =====================================
  // 3. AJAX REMOVE FROM CART
  // =====================================

  const removeButtons = document.querySelectorAll('.ajax-cart-remove');

  removeButtons.forEach(function (button) {

    button.addEventListener('click', async function (event) {

      event.preventDefault();

      const itemKey = button.dataset.cartItemKey;

      try {

        const response = await fetch('/cart/change.js', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            id: itemKey,
            quantity: 0
          })
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.description || 'Unable to remove item');
        }

        const cartItem = document.querySelector(
          `[data-cart-item-key="${itemKey}"]`
        );

        if (cartItem) {
          cartItem.remove();
        }

        await updateCartDisplay();

      } catch (error) {

        console.error('Remove item error:', error);

      }

    });

  });


  // =====================================
  // 4. UPDATE CART COUNT AND TOTAL
  // =====================================

  async function updateCartDisplay() {

    const response = await fetch('/cart.js');
    const cart = await response.json();

    const cartCount = document.querySelector('#cart-count');

    if (cartCount) {

      cartCount.textContent = cart.item_count;
      cartCount.hidden = cart.item_count === 0;

    }

    const cartTotal = document.querySelector('#cart-total');

    if (cartTotal) {

      cartTotal.textContent = formatMoney(
        cart.total_price,
        cart.currency
      );

    }

    if (cart.item_count === 0) {

      const cartContainer = document.querySelector('#cart-container');

      if (cartContainer) {
        cartContainer.innerHTML = '<p>Your cart is empty.</p>';
      }

    }

  }


  // =====================================
  // 5. FORMAT MONEY
  // =====================================

  function formatMoney(amount, currency) {

    return new Intl.NumberFormat(
      document.documentElement.lang || 'en',
      {
        style: 'currency',
        currency: currency
      }
    ).format(amount / 100);

  }


  // =====================================
  // 6. DYNAMIC VARIANT UPDATES
  // =====================================

  const variantSelect = document.querySelector('#variant-select');
  const variantPrice = document.querySelector('#variant-price');
  const variantComparePrice = document.querySelector('#variant-compare-price');
  const variantImage = document.querySelector('#variant-image');
  const addToCartButton = document.querySelector('#add-to-cart-button');

  if (variantSelect) {

    variantSelect.addEventListener('change', function () {

      const selectedOption = variantSelect.selectedOptions[0];

      // Update selling price
      if (variantPrice) {
        variantPrice.textContent = selectedOption.dataset.price;
      }

      // Update compare-at price
      const comparePrice = selectedOption.dataset.comparePrice;

      if (variantComparePrice) {

        variantComparePrice.innerHTML = comparePrice
          ? `<s>${comparePrice}</s>`
          : '';

      }

      // Update product image
      const imageUrl = selectedOption.dataset.image;

      if (variantImage && imageUrl) {

        variantImage.src = imageUrl;
        variantImage.srcset = imageUrl;

      }

      // Update availability
      const isAvailable = selectedOption.dataset.available === 'true';

      if (addToCartButton) {

        addToCartButton.disabled = !isAvailable;

        addToCartButton.textContent = isAvailable
          ? 'Add to Cart'
          : 'Sold Out';

      }

    });

  }

});
