// Read Category
const params = new URLSearchParams(window.location.search);
const category = params.get("cat");

// Title
document.getElementById("title").innerText =
  category.replace("-", " ").toUpperCase();

// DATA
const data = {
  pizza: [
    {
      name: "BBQ Mushroom Pizza (12 Inch)",
      price: "₹800",
      img: "assets/pizza/images/item1.jpg",
      model: "assets/pizza/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }
  ],

  "garlic-bread": [
    {
      name: "Cheese Garlic Bread",
      price: "₹290",
      img: "assets/garlic-bread/images/item1.jpg",
      model: "assets/garlic-bread/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }
  ],

  sandwich: [{
      name: "sandwiches",
      price: "₹800",
      img: "assets/sandwich/images/item1.jpg",
      model: "assets/sandwich/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  pasta: [{
      name: "pasta",
      price: "₹800",
      img: "assets/pasta/images/item1.jpg",
      model: "assets/pasta/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  "mini-plates": [{
      name: "mini-plates",
      price: "₹800",
      img: "assets/mini-plates/images/item1.jpg",
      model: "assets/mini-plates/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  salads: [{
      name: "salads",
      price: "₹800",
      img: "assets/salads/images/item1.jpg",
      model: "assets/salads/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  fries: [{
      name: "fries",
      price: "₹800",
      img: "assets/fries/images/item1.jpg",
      model: "assets/fries/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  tacos: [{
      name: "tacos",
      price: "₹800",
      img: "assets/tacos/images/item1.jpg",
      model: "assets/tacos/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  "small-plates": [{
      name: "small-plates",
      price: "₹800",
      img: "assets/small-plates/images/item1.jpg",
      model: "assets/small-plates/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  bruschetta: [{
      name: "bruschetta",
      price: "₹800",
      img: "assets/bruschetta/images/item1.jpg",
      model: "assets/bruschetta/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  quesadilla: [{
      name: "quesadilla",
      price: "₹800",
      img: "assets/quesadilla/images/item1.jpg",
      model: "assets/quesadilla/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  rice: [{
      name: "rice",
      price: "₹800",
      img: "assets/rice/images/item1.jpg",
      model: "assets/rice/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  "main-course": [{
      name: "main-course",
      price: "₹800",
      img: "assets/main-course/images/item1.jpg",
      model: "assets/main-course/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  espresso: [{
      name: "espresso",
      price: "₹800",
      img: "assets/espresso/images/item1.jpg",
      model: "assets/espresso/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  "ice-tea": [{
      name: "ice-tea",
      price: "₹800",
      img: "assets/ice-tea/images/item1.jpg",
      model: "assets/ice-tea/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  "cold-coffee": [{
      name: "cold-coffee",
      price: "₹800",
      img: "assets/cold-coffee/images/item1.jpg",
      model: "assets/cold-coffee/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  "hot-coffee": [{
      name: "hot-coffee",
      price: "₹800",
      img: "assets/hot-coffee/images/item1.jpg",
      model: "assets/hot-coffee/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  mojito: [{
      name: "mojito",
      price: "₹800",
      img: "assets/mojito/images/item1.jpg",
      model: "assets/mojito/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  "hot-chocolate": [{
      name: "hot-chocolate",
      price: "₹800",
      img: "assets/hot-chocolate/images/item1.jpg",
      model: "assets/hot-chocolate/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  croissants: [{
      name: "croissants",
      price: "₹800",
      img: "assets/croissants/images/item1.jpg",
      model: "assets/croissants/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  mocktails: [{
      name: "mocktails",
      price: "₹800",
      img: "assets/mocktails/images/item1.jpg",
      model: "assets/mocktails/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  shake: [{
      name: "shake",
      price: "₹800",
      img: "assets/shake/images/item1.jpg",
      model: "assets/shake/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
    }],

  desserts: [{
      name: "desserts",
      price: "₹800",
      img: "assets/desserts/images/item1.jpg",
      model: "assets/desserts/models/item1.glb",
      ar: "https://ar-code.com/xMPCNKa2j"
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
            <a href="${item.ar}" target="_blank" class="btn-ar">View in AR</a>
        </div>
    </div>
  `;
});

// OPEN / CLOSE 3D VIEWER
function open3D(file) {
  document.getElementById("modelViewer").src = file;
  document.getElementById("viewerModal").style.display = "flex";
}

function close3D() {
  document.getElementById("viewerModal").style.display = "none";
}



