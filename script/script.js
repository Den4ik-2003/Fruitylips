const btn = document.getElementById("btn");

const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const btn4 = document.getElementById("btn4");
const btn5 = document.getElementById("btn5");

const bg = document.getElementById("bg");
const img = document.getElementById("img");
const title = document.getElementById("title");
const text = document.getElementById("text");

function clearColorClasses() {
  const colors = ["yellow", "brown", "red", "purple", "kiwi"];
  colors.forEach((color) => {
    bg.classList.remove(color);
    btn.classList.remove(color);
  });
}

btn1.addEventListener("click", function () {
  clearColorClasses();
  bg.classList.add("yellow");
  btn.classList.add("yellow");

  img.src = "./images/banan.png";
  title.innerText = "Banana";
  text.innerText =
    "Bananas are a popular tropical fruit known for their distinctive yellow color and sweet taste. They are botanically classified as berries and grow in clusters on large herbaceous plants. Bananas are rich in essential nutrients such as potassium, vitamin C, and dietary fiber, making them a convenient and healthy snack option for athletes and individuals of all ages.";
});

btn2.addEventListener("click", function () {
  clearColorClasses();
  bg.classList.add("brown");
  btn.classList.add("brown");

  img.src = "./images/cocount.png";
  title.innerText = "Coconut";
  text.innerText =
    "Coconuts are tropical fruits with a hard outer husk, a tough shell, and a deliciously sweet, creamy flesh inside. They are widely known for their versatility, providing coconut water, milk, oil, and grated coconut for culinary use. Coconuts are a rich source of healthy fats, fiber, and essential minerals, making them a nutritious addition to various dishes and beverages.";
});

btn3.addEventListener("click", function () {
  clearColorClasses();
  bg.classList.add("red");
  btn.classList.add("red");

  img.src = "./images/strawbery.png";
  title.innerText = "Strawberry";
  text.innerText =
    "Strawberries are vibrant red fruits with a sweet and slightly tart flavor. They are a member of the rose family and are known for their juicy texture and small seeds that cover their surface. Packed with antioxidants, vitamins, and dietary fiber, strawberries are not only delicious but also offer numerous health benefits, including promoting heart health and boosting the immune system.";
});

btn4.addEventListener("click", function () {
  clearColorClasses();
  bg.classList.add("purple");
  btn.classList.add("purple");

  img.src = "./images/blackbery.png";
  title.innerText = "Blackberry";
  text.innerText =
    "Blackberries are deep purple-black fruits known for their juicy, sweet, and slightly tart flavor. They are rich in antioxidants, vitamins C and K, and dietary fiber. Often enjoyed fresh, in jams, or baked goods, blackberries are both nutritious and delicious.";
});

btn5.addEventListener("click", function () {
  clearColorClasses();
  bg.classList.add("kiwi");
  btn.classList.add("kiwi");

  img.src = "./images/kiwi.png";
  title.innerText = "Kiwi";
  text.innerText =
    "Kiwis are small, oval fruits with fuzzy brown skin and vibrant green flesh. Known for their sweet-tart flavor, kiwis are high in vitamin C, vitamin K, and dietary fiber. They are a refreshing and healthy addition to fruit salads, smoothies, and desserts.";
});
