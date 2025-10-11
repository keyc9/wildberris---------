const cart = function () {
  const cartBtn = document.querySelector(".button-cart");
  const cart = document.getElementById("modal-cart");
  const closeBtn = cart.querySelector(".modal-close");
  const goodsContainer = document.querySelector(".long-goods-list");
  const cartTable = document.querySelector(".cart-table__goods");
  const modalForm = document.querySelector(".modal-form");
  const totalPrice = document.querySelector('.card-table__total');

  // TODO Кнопки управления корзиной
  const deleteCartItem = (id) => {
    const cart = JSON.parse(localStorage.getItem("cart"));
    const newCart = cart.filter((good) => {
      return good.id !== id;
    });
    localStorage.setItem("cart", JSON.stringify(newCart));
    renderCartGoods(JSON.parse(localStorage.getItem("cart")));
  };

  const plusCartItem = (id) => {
    const cart = JSON.parse(localStorage.getItem("cart"));
    const newCart = cart.map((good) => {
      if (good.id === id) {
        good.count++;
      }
      return good;
    });
    localStorage.setItem("cart", JSON.stringify(newCart));
    renderCartGoods(JSON.parse(localStorage.getItem("cart")));
  };

  const minusCartItem = (id) => {
    const cart = JSON.parse(localStorage.getItem("cart"));
    const newCart = cart.map((good) => {
      if (good.id === id) {
        if (good.count > 1) {
          good.count--;
        } else {
          // TODO
          deleteCartItem(id);
        }
      }
      return good;
    });
    localStorage.setItem("cart", JSON.stringify(newCart));
    renderCartGoods(JSON.parse(localStorage.getItem("cart")));
  };

  // Добавление товара в корзину
  const addToCart = (goodId) => {
    const goods = JSON.parse(localStorage.getItem("data"));
    const clickedGood = goods.find((good) => good.id === goodId);
    const cart = localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : [];

    if (cart.some((good) => good.id === clickedGood.id)) {
      cart.map((good) => {
        if (good.id === clickedGood.id) {
          good.count++;
        }
        return good;
      });
    } else {
      clickedGood.count = 1;
      cart.push(clickedGood);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
  };

  // Отрисовка таблицы в корзине
  const renderCartGoods = (goods) => {
    console.log(goods);
    let goodsPrice = 0;
    cartTable.innerHTML = "";
    goods.forEach((good) => {
      goodsPrice += +good.price*good.count
      const tr = document.createElement("tr");
      tr.innerHTML = `      			
          <td>${good.name}</td>
					<td>${good.price}$</td>
					<td><button class="cart-btn-minus"">-</button></td>
					<td>${good.count}</td>
					<td><button class=" cart-btn-plus"">+</button></td>
					<td>${+good.price * +good.count}$</td>
					<td><button class="cart-btn-delete"">x</button></td>`;

      totalPrice.innerHTML = goodsPrice + "$";
      cartTable.append(tr);

      tr.addEventListener("click", (e) => {
        if (e.target.classList.contains("cart-btn-minus")) {
          minusCartItem(good.id);
        } else if (e.target.classList.contains("cart-btn-plus")) {
          plusCartItem(good.id);
        } else if (e.target.classList.contains("cart-btn-delete")) {
          deleteCartItem(good.id);
        }
      });
    });
  };

  // Отправка данных о заказе
  const sendForm = (name, phone) => {
    const cartArray = localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : [];

      console.log(name)
      console.log(phone)

    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify({
        cart: cartArray,
        name: name,
        phone: phone,
      }),
    }).then(() => {
      cart.style.display = "";
      localStorage.removeItem('cart')
    });
  };

  modalForm.addEventListener("submit", (e) => {
    const name = e.target.querySelector('input[name="nameCustomer"]').value;
    const phone = e.target.querySelector('input[name="phoneCustomer"]').value;
    e.preventDefault();
    sendForm(name, phone);
    totalPrice.innerHTML = '0$'
  });

  // Открытие и закрытие корзина
  cartBtn.addEventListener("click", () => {
    const cartArray = localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : [];
    renderCartGoods(cartArray);
    cart.style.display = "flex";
  });

  closeBtn.addEventListener("click", () => {
    cart.style.display = "";
  });

  cart.addEventListener("click", (e) => {
    if (!e.target.closest(".modal") && e.target.classList.contains("overlay")) {
      cart.style.display = "";
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      cart.style.display = "";
    }
  });

  if (goodsContainer) {
    goodsContainer.addEventListener("click", (e) => {
      if (e.target.closest(".add-to-cart")) {
        const toCartBtn = e.target.closest(".add-to-cart");
        const goodId = toCartBtn.dataset.id;
        addToCart(goodId);
      }
    });
  }
};

cart();
