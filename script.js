const form = document.getElementById("vegForm");
const list = document.getElementById("vegList");

let editIndex = -1;

function getVegetables() {
  return JSON.parse(localStorage.getItem("vegetables")) || [];
}

function saveVegetables(data) {
  localStorage.setItem("vegetables", JSON.stringify(data));
}

function render() {
  const vegetables = getVegetables();
  list.innerHTML = "";

  vegetables.forEach((veg, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${veg.name} - ₹${veg.price} - Qty: ${veg.qty}
      <span class="actions">
        <button onclick="editVeg(${index})">Edit</button>
        <button onclick="deleteVeg(${index})">Delete</button>
      </span>
    `;

    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const qty = document.getElementById("qty").value;

  const vegetables = getVegetables();

  const vegObj = { name, price, qty };

  if (editIndex === -1) {
    vegetables.push(vegObj);
  } else {
    vegetables[editIndex] = vegObj;
    editIndex = -1;
  }

  saveVegetables(vegetables);
  form.reset();
  render();
});

function deleteVeg(index) {
  const vegetables = getVegetables();
  vegetables.splice(index, 1);
  saveVegetables(vegetables);
  render();
}

function editVeg(index) {
  const vegetables = getVegetables();
  const veg = vegetables[index];

  document.getElementById("name").value = veg.name;
  document.getElementById("price").value = veg.price;
  document.getElementById("qty").value = veg.qty;

  editIndex = index;
}

render();
