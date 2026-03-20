fetch("http://localhost:3000/api/foods")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("food-list");

    data.forEach(food => {
      const div = document.createElement("div");
      div.className = "food";
      div.innerHTML = `
        <h3>${food.name}</h3>
        <p>₹${food.price}</p>
      `;
      container.appendChild(div);
    });
  });
