const url = "https://fakestoreapi.com/products";
const createCard = (product) => {
  const cards_contaier = document.querySelector(".cards-contaier");
  cards_contaier.innerHTML = "";
  for (let i of product) {
    const card = document.createElement("div");
    card.classList.add("card");
    const img = document.createElement("img");
    img.src = i?.image;
    card.append(img);
    const para = document.createElement("span");
    para.textContent = i?.title;
    card?.append(para);
    const price = document.createElement("span");
    price.textContent = i?.price;
    card?.append(price);
    cards_contaier.append(card);
  }
};
let initialData = [];
const fetchData = async () => {
  try {
    const res = await fetch(url);
    const data = await res.json();
    initialData = [...data];
    const uniqueCategory = [
      "All",
      ...new Set(data?.map((item) => item.category)),
    ];
    const categories = document.querySelector(".categories");
    for (let item of uniqueCategory) {
      const newCategory = document.createElement("div");
      newCategory.textContent = item;
      newCategory.classList.add("category");
      if (item.toLowerCase() == "all") {
        newCategory.classList.add("selected");
      }
      categories.append(newCategory);
    }
    document.querySelector(".categories").addEventListener("click", (e) => {
      const allCategory = document.querySelectorAll(".category");
      if (e.target.classList.contains("category")) {
        for (let i = 0; i < allCategory.length; i++) {
          allCategory[i].classList.remove("selected");
        }
        e.target.classList.add("selected");
        const searchInput = document
          .getElementById("searchInput")
          .value.toLowerCase();
        if (e.target.textContent.toLowerCase() == "all") {
          createCard(
            initialData.filter((item) =>
              item?.title?.toLowerCase()?.includes(searchInput)
            )
          );
        } else {
          let filterCategory = initialData.filter(
            (item) =>
              item?.category?.toLowerCase() ==
                e.target.textContent.toLowerCase() &&
              item?.title?.toLowerCase()?.includes(searchInput)
          );
          console.log(filterCategory, "filterCategory");

          createCard(filterCategory);
        }
      }
    });
    createCard(data);
  } catch (error) {
    console.error(error);
  }
};
fetchData();

const searchBtn = document.getElementById("search-btn");

searchBtn.addEventListener("click", () => {
  const searchInput = document
    .getElementById("searchInput")
    .value.toLowerCase();
  if (searchInput.trim() == "") {
    createCard(initialData);
    return;
  } else {
    const selectedCategory = document.querySelector(".selected");
    let filteredData = [];
    if (selectedCategory.textContent.toLowerCase() == "all") {
      filteredData = initialData.filter((item) =>
        item?.title?.toLowerCase()?.includes(searchInput)
      );
    }
    filteredData = initialData.filter(
      (item) =>
        item?.title?.toLowerCase()?.includes(searchInput) &&
        item?.category.toLowerCase() ==
          selectedCategory?.textContent.toLowerCase()
    );
    createCard(filteredData);
  }

  document.getElementById("searchInput").focus();
});
