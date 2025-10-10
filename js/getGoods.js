const getGoods = () => {
  // fetch("https://willberries-4801d-default-rtdb.firebaseio.com/db.json")

  const links = document.querySelectorAll(".navigation-link");

  const getData = () => {
    fetch("db/db.json")
      .then((res) => res.json())
      .then((data) => {
        localStorage.setItem('data', JSON.stringify(data))
        const goods = JSON.parse(localStorage.getItem('data'))
        console.log(goods);

      });
  };

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      getData();
    });
  });

//   localStorage.setItem('goods', JSON.stringify([1,2,3,4]))
//   const goods = JSON.parse(localStorage.getItem('goods'))
//   console.log(goods)
//   localStorage.removeItem('goods')

};

getGoods();
