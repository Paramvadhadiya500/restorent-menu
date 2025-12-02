

// Read Category
const params = new URLSearchParams(window.location.search);
const category = params.get("cat");

// Title
document.getElementById("title").innerText =
  category.replace("-", " ").toUpperCase();

// DATA (AR LINKS REMOVED)
const data = {
  pizza: [
    {
      name: "BBQ Mushroom Pizza (12 Inch)",
      price: "₹800",
      img: "assets/pizza/images/item1.jpg",
      model: "assets/pizza/models/item1.glb"
    }
  ],

  "garlic-bread": [
    {
      name: "Cheese Garlic Bread",
      price: "₹290",
      img: "assets/garlic-bread/images/item1.jpg",
      model: "assets/garlic-bread/models/item1.glb"
    }
  ],

  sandwich: [{
      name: "sandwiches",
      price: "₹800",
      img: "assets/sandwich/images/item1.jpg",
      model: "assets/sandwich/models/item1.glb"
  }],

  pasta: [{
      name: "pasta",
      price: "₹800",
      img: "assets/pasta/images/item1.jpg",
      model: "assets/pasta/models/item1.glb"
  }],

  "mini-plates": [{
      name: "mini-plates",
      price: "₹800",
      img: "assets/mini-plates/images/item1.jpg",
      model: "assets/mini-plates/models/item1.glb"
  }],

  salads: [{
      name: "salads",
      price: "₹800",
      img: "assets/salads/images/item1.jpg",
      model: "assets/salads/models/item1.glb"
  }],

  fries: [{
      name: "fries",
      price: "₹800",
      img: "assets/fries/images/item1.jpg",
      model: "assets/fries/models/item1.glb"
  }],

  tacos: [{
      name: "tacos",
      price: "₹800",
      img: "assets/tacos/images/item1.jpg",
      model: "assets/tacos/models/item1.glb"
  }],

  "small-plates": [{
      name: "small-plates",
      price: "₹800",
      img: "assets/small-plates/images/item1.jpg",
      model: "assets/small-plates/models/item1.glb"
  }],

  bruschetta: [{
      name: "bruschetta",
      price: "₹800",
      img: "assets/bruschetta/images/item1.jpg",
      model: "assets/bruschetta/models/item1.glb"
  }],

  quesadilla: [{
      name: "quesadilla",
      price: "₹800",
      img: "assets/quesadilla/images/item1.jpg",
      model: "assets/quesadilla/models/item1.glb"
  }],

  rice: [{
      name: "rice",
      price: "₹800",
      img: "assets/rice/images/item1.jpg",
      model: "assets/rice/models/item1.glb"
  }],

  "main-course": [{
      name: "main-course",
      price: "₹800",
      img: "assets/main-course/images/item1.jpg",
      model: "assets/main-course/models/item1.glb"
  }],

  espresso: [{
      name: "espresso",
      price: "₹800",
      img: "assets/espresso/images/item1.jpg",
      model: "assets/espresso/models/item1.glb"
  }],

  "ice-tea": [{
      name: "ice-tea",
      price: "₹800",
      img: "assets/ice-tea/images/item1.jpg",
      model: "assets/ice-tea/models/item1.glb"
  }],

  "cold-coffee": [{
      name: "cold-coffee",
      price: "₹800",
      img: "assets/cold-coffee/images/item1.jpg",
      model: "assets/cold-coffee/models/item1.glb"
  }],

  "hot-coffee": [{
      name: "hot-coffee",
      price: "₹800",
      img: "assets/hot-coffee/images/item1.jpg",
      model: "assets/hot-coffee/models/item1.glb"
  }],

  mojito: [{
      name: "mojito",
      price: "₹800",
      img: "assets/mojito/images/item1.jpg",
      model: "assets/mojito/models/item1.glb"
  }],

  "hot-chocolate": [{
      name: "hot-chocolate",
      price: "₹800",
      img: "assets/hot-chocolate/images/item1.jpg",
      model: "assets/hot-chocolate/models/item1.glb"
  }],

  croissants: [{
      name: "croissants",
      price: "₹800",
      img: "assets/croissants/images/item1.jpg",
      model: "assets/croissants/models/item1.glb"
  }],

  mocktails: [{
      name: "mocktails",
      price: "₹800",
      img: "assets/mocktails/images/item1.jpg",
      model: "assets/mocktails/models/item1.glb"
  }],

  shake: [{
      name: "shake",
      price: "₹800",
      img: "assets/shake/images/item1.jpg",
      model: "assets/shake/models/item1.glb"
  }],

  desserts: [{
      name: "desserts",
      price: "₹800",
      img: "assets/desserts/images/item1.jpg",
      model: "assets/desserts/models/item1.glb"
  }]
};

// LOAD ITEMS
const container = document.getElementById("itemContainer");

data[category]?.forEach(item => {
  container.innerHTML += `
    <div class="item-card">
        <img src="${item.img}" class="item-img"/>

        <div class="item-info">
            <h3>${item.name}</h3>
            <p class="price">${item.price}</p>
        </div>

        <div class="buttons">
            <button onclick="open3D('${item.model}')" class="btn-3d">View in 3D</button>
            <button onclick="viewAR('${item.model}')" class="btn-ar">View in AR</button>
        </div>
    </div>
  `;
});

// OPEN / CLOSE 3D VIEWER
function open3D(file) {
  const viewer = document.getElementById("modelViewer");
  viewer.src = file;
  viewer.setAttribute("ios-src", file.replace(".glb", ".usdz"));
  document.getElementById("viewerModal").style.display = "flex";
}

function close3D() {
  document.getElementById("viewerModal").style.display = "none";
}

// AR BUTTON
function viewAR(file) {
  const viewer = document.getElementById("modelViewer");
  viewer.src = file;
  viewer.setAttribute("ios-src", file.replace(".glb", ".usdz"));
  viewer.activateAR();
}
