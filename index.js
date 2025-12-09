  let balance = 0;

    const proceedBtn = document.getElementById('proceedBtn');
    const welcomeScreen = document.getElementById('welcomeScreen');
    const atmContainer = document.getElementById('atmContainer');
    const atmCard = document.getElementById('atmCard');
    const message = document.getElementById('message');
    const cashOut = document.getElementById('cashOut');

    // Simulate card insertion then show ATM screen
    proceedBtn.addEventListener('click', () => {
      atmCard.classList.add('insert');
      proceedBtn.disabled = true;
      setTimeout(() => {
        welcomeScreen.style.display = 'none';
        atmContainer.style.display = 'block';
      }, 1500);
    });

    function deposit() {
      const amount = parseFloat(document.getElementById("amount").value);
      if (isNaN(amount) || amount <= 0) {
        message.innerHTML = ` Invalid deposit amount.`;
        return;
      }
      balance += amount;
      message.innerHTML = ` Successfully deposited $${amount.toFixed(2)}. New balance: $${balance.toFixed(2)}.`;
      document.getElementById("amount").value = "";
    }

    function withdraw() {
      const amount = parseFloat(document.getElementById("amount").value);
      if (isNaN(amount) || amount <= 0) {
        message.innerHTML = ` Invalid withdrawal amount.`;
        return;
      }
      if (amount > balance) {
        message.innerHTML = ` Insufficient funds. Balance: $${balance.toFixed(2)}.`;
        return;
      }
      balance -= amount;
      message.innerHTML = ` You withdrew $${amount.toFixed(2)}. Remaining balance: $${balance.toFixed(2)}.`;
      cashOut.style.display = 'block';
      setTimeout(() => cashOut.style.display = 'none', 2000);
      document.getElementById("amount").value = "";
    }

    function checkBalance() {
      message.innerHTML = ` Current balance: $${balance.toFixed(2)}.`;
    }