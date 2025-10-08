const search = function () {
    const input = document.querySelector(".search-block > input");
    const searchBtn = document.querySelector(".search-block > button");

    // input.addEventListener('input', (e) => {
    //     console.log(e.target.value);
    // })

    // Усложненное задание
    searchBtn.addEventListener('click', (e) => {
        console.log(input.value)
    })
}

search();