document.addEventListener("DOMContentLoaded", () => {
  let records = JSON.parse(localStorage.getItem("records")) || [];

  const typeSelect = document.getElementById("type");
  const descInput = document.getElementById("desc");
  const amountInput = document.getElementById("amount");
  const recordList = document.getElementById("recordList");
  const toast = document.getElementById("toast");
  const addBtn = document.getElementById("addBtn");

  function save() {
    localStorage.setItem("records", JSON.stringify(records));
  }

  function showToast() {
    toast.classList.remove("show");
    void toast.offsetWidth;
    toast.classList.add("show");
  }

  function render() {
    recordList.innerHTML = "";
    let income = 0, expense = 0;

    records.forEach((r, i) => {
      r.type === "income" ? income += r.amount : expense += r.amount;

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>
          <span class="tag ${r.type}">
            ${r.type === "income" ? "💰 収入" : "🛒 支出"}
          </span>
        </td>
        <td>${r.desc}</td>
        <td>${r.amount}</td>
        <td>
          <button class="delete-btn" data-index="${i}">🗑 削除</button>
        </td>
      `;
      recordList.appendChild(tr);
    });

    totalIncome.innerText = income;
    totalExpense.innerText = expense;
    balance.innerText = income - expense;
  }

  addBtn.addEventListener("click", () => {
    const desc = descInput.value.trim();
    const amount = Number(amountInput.value);

    if (!desc || amount <= 0) {
      alert("内容と金額を正しく入力してください");
      return;
    }

    records.push({
      type: typeSelect.value,
      desc,
      amount
    });

    save();
    render();

    descInput.value = "";
    amountInput.value = "";

    addBtn.classList.remove("bounce");
    void addBtn.offsetWidth;
    addBtn.classList.add("bounce");

    showToast();
  });

  recordList.addEventListener("click", e => {
    if (e.target.classList.contains("delete-btn")) {
      records.splice(e.target.dataset.index, 1);
      save();
      render();
    }
  });

  render();
});
