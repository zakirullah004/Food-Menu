
let menuList = [
    // ----- FOOD -----
    {
        name: "Biryani",
        description: "Very delicious and spicy biryani with authentic flavors of basmati rice and tender chicken.",
        category: "food",
        price: "250RS",
        image: "images/biryani.webp"
    },
    {
        name: "Korma",
        description: "Rich and creamy chicken korma cooked with aromatic spices and yogurt gravy.",
        category: "food",
        price: "280RS",
        image: "images/korma.webp"
    },
    {
        name: "Pulao",
        description: "Fragrant basmati rice cooked with chicken and mild spices — a perfect comfort meal.",
        category: "food",
        price: "230RS",
        image: "images/pulao.jpg"
    },
    {
        name: "Chicken Karahi",
        description: "Tender chicken cooked in tomato-based spicy gravy with fresh green chilies and coriander.",
        category: "food",
        price: "350RS",
        image: "images/chiken karahi.jpg"
    },
    {
        name: "Beef Nihari",
        description: "Slow-cooked beef stew with rich masala — perfect traditional Pakistani breakfast dish.",
        category: "food",
        price: "400RS",
        image: "images/beef nihari.webp"
    },

    // ----- SHAKES -----
    {
        name: "Banana Shake",
        description: "Fresh banana blended with milk and sugar for a creamy and refreshing shake.",
        category: "shake",
        price: "120RS",
        image: "images/banana shake.jpg"
    },
    {
        name: "Chocolate Shake",
        description: "Rich chocolate milkshake topped with whipped cream — a treat for chocolate lovers.",
        category: "shake",
        price: "150RS",
        image: "images/choclate shake.jpg"
    },
    {
        name: "Mango Shake",
        description: "Seasonal mangoes blended with milk for a thick, sweet, and chilled shake.",
        category: "shake",
        price: "140RS",
        image: "images/mango shake.jpg"
    },
    {
        name: "Strawberry Shake",
        description: "Fresh strawberries mixed with chilled milk for a sweet fruity delight.",
        category: "shake",
        price: "160RS",
        image: "images/strawberry shake.webp"
    },
    {
        name: "Oreo Shake",
        description: "Crunchy Oreo cookies blended with milk and ice cream for a perfect dessert drink.",
        category: "shake",
        price: "180RS",
        image: "images/oreo-milkshake-recipe.jpg"
    },

    // ----- BREAKFAST -----
    {
        name: "Paratha",
        description: "Crispy paratha served with fluffy omelette — a traditional Pakistani breakfast combo.",
        category: "breakfast",
        price: "180RS",
        image: "images/parataOmlete.jpg"
    },
    {
        name: "Halwa Puri",
        description: "Soft puris served with sweet halwa and spicy chana — classic desi breakfast.",
        category: "breakfast",
        price: "200RS",
        image: "images/halwapori.jpg"
    },
    {
        name: "Chana with Naan",
        description: "Delicious chickpeas cooked in spicy gravy served with hot naan.",
        category: "breakfast",
        price: "170RS",
        image: "images/chananan.webp"
    },
    {
        name: "French Toast",
        description: "Golden brown French toast served with honey or syrup.",
        category: "breakfast",
        price: "190RS",
        image: "images/french toast.jpg"
    },
    {
        name: "Club Sandwich",
        description: "Triple-layered sandwich with chicken, egg, and veggies served with fries.",
        category: "breakfast",
        price: "250RS",
        image: "images/club sandwitch.jpg"
    }
];


let mainGrid = document.querySelector("#mainGrid")

function showMenu(category) {

    const myMenu = menuList.filter((item) => {
        if (category) {
            return (
                category.toLowerCase() == item.category.toLowerCase() ||
                item.name.toLowerCase() == category.toLowerCase() ||
                item.name.toLowerCase().includes(category.toLowerCase())
            );
        }
        else {
            return true
        }
    }).map((item) => {
        const menu = `
        <div class="card">
            <div class="foodimg">
                <img src="${item.image}" alt="">
            </div>
            <div class="namePrice">
                <h1 class="foodName">${item.name}</h1>
                <p class="foodPrice">${item.price}</p>
            </div>
            <p class="foodDescription">
                ${item.description}
            </p>
            <p>Add to <i class="fa-solid fa-cart-shopping"></i></p>
        </div>
`;

        return menu
    })
    mainGrid.innerHTML = myMenu.join("")
}

showMenu()


// -------------- filteration  ---------------------

let input = document.querySelector("#input");
let searchBtn = document.querySelector("#searchBtn");

input.addEventListener('input', function () {
    let text = input.value.trim().toLowerCase()
    showMenu(text)
})
input.value = "";


let btns = document.querySelectorAll('#btns button');

function checkBtn(btn){
    btns.forEach((btn)=>{
        btn.classList.remove("active")
    })
    btn.classList.add("active")
}

btns.forEach((btn)=>{
    btn.addEventListener('click',function(e){
        let curBtn = e.target;
        // console.log(curBtn);
        checkBtn(curBtn)
    })
})
