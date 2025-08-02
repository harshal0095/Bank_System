// BankApp class - Main banking application
class BankApp {
  constructor() {
    // Initialize basic properties
    this.balance = 0;
    this.fixedDepositAmount = 0;
    this.history = [];
    this.userName = '';
    this.phoneNumber = '';
    
    // Initialize the application
    this.initNavigation();
  }

  // Initialize navigation functionality
  initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionName = item.getAttribute('data-section');
        this.showSection(sectionName);
        
        // Update active state
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
      });
    });
  }

  // Show specific section
  showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show the selected section
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
      targetSection.classList.add('active');
    }
  }

  // Start banking session after input validation
  startBanking() {
    const nameInput = document.getElementById('nameInput').value.trim();
    const phoneInput = document.getElementById('phoneInput').value.trim();

    if (nameInput === '' || phoneInput === '') {
      alert('Please enter both your name and phone number');
      return;
    }

    // Store user information
    this.userName = nameInput;
    this.phoneNumber = phoneInput;

    // Hide welcome screen, show banking area
    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('bankApp').style.display = 'flex';

    // Show user name and phone
    document.getElementById('userNameDisplay').innerText = `Welcome, ${this.userName}`;
    document.getElementById('userNameDisplay2').innerText = `Welcome, ${this.userName}!`;
    this.updateBalance();
    this.updateFixedDeposit();
    
    // Show overview section by default
    this.showSection('overview');
  }

  // Updates the balance display
  updateBalance() {
    document.getElementById('balance').innerText = this.balance.toFixed(2);
  }

  // Updates the fixed deposit display
  updateFixedDeposit() {
    document.getElementById('fixedDepositAmount').innerText = this.fixedDepositAmount.toFixed(2);
  }

  // Adds an entry to the transaction history
  addToHistory(entry) {
    this.history.unshift(entry);
    this.updateHistoryDisplay();
  }

  // Updates the history display with new structure
  updateHistoryDisplay() {
    const historyList = document.getElementById('historyList');
    const list = this.history.map(item => `
      <div class="transaction-item">
        <div class="transaction-text">${item}</div>
        <div class="transaction-time">${new Date().toLocaleTimeString()}</div>
      </div>
    `).join('');
    historyList.innerHTML = list;
  }

  // Checks for valid numeric amount
  isValidAmount(value) {
    return !isNaN(value) && value > 0;
  }

  // Checks for valid mobile number (10 digits)
  isValidMobile(mobile) {
    return /^\d{10}$/.test(mobile);
  }

  // Deposit operation
  deposit() {
    const amt = parseFloat(document.getElementById('depositAmount').value);
    if (!this.isValidAmount(amt)) {
      alert('Enter a valid amount greater than 0');
      return;
    }
    this.balance += amt;
    this.updateBalance();
    this.addToHistory(`Deposited ₹${amt.toFixed(2)}`);
    document.getElementById('depositAmount').value = '';
    
    // Show success message and redirect to overview
    setTimeout(() => {
      this.showSection('overview');
      // Update active nav item
      document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
      document.querySelector('[data-section="overview"]').classList.add('active');
    }, 1000);
  }

  // Withdraw operation
  withdraw() {
    const amt = parseFloat(document.getElementById('withdrawAmount').value);
    if (!this.isValidAmount(amt)) {
      alert('Enter a valid amount greater than 0');
      return;
    }
    if (amt > this.balance) {
      alert('Insufficient Balance');
      return;
    }
    this.balance -= amt;
    this.updateBalance();
    this.addToHistory(`Withdrew ₹${amt.toFixed(2)}`);
    document.getElementById('withdrawAmount').value = '';
    
    // Show success message and redirect to overview
    setTimeout(() => {
      this.showSection('overview');
      // Update active nav item
      document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
      document.querySelector('[data-section="overview"]').classList.add('active');
    }, 1000);
  }

  // Transfer operation with mobile number
  transfer() {
    const receiverMobile = document.getElementById('receiverMobile').value.trim();
    const receiverName = document.getElementById('receiverName').value.trim();
    const amt = parseFloat(document.getElementById('transferAmount').value);
    
    if (!this.isValidMobile(receiverMobile)) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    
    if (!receiverName || receiverName === '') {
      alert('Please enter recipient name');
      return;
    }
    
    if (!this.isValidAmount(amt)) {
      alert('Enter a valid amount greater than 0');
      return;
    }
    
    if (amt > this.balance) {
      alert('Insufficient Balance');
      return;
    }
    
    this.balance -= amt;
    this.updateBalance();
    this.addToHistory(`Transferred ₹${amt.toFixed(2)} to ${receiverName} (${receiverMobile})`);
    
    // Clear form fields
    document.getElementById('receiverMobile').value = '';
    document.getElementById('receiverName').value = '';
    document.getElementById('transferAmount').value = '';
    
    // Show success message and redirect to overview
    setTimeout(() => {
      this.showSection('overview');
      // Update active nav item
      document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
      document.querySelector('[data-section="overview"]').classList.add('active');
    }, 1000);
  }

  // Fixed Deposit operation
  createFixedDeposit() {
    const amount = parseFloat(document.getElementById('fdAmount').value);
    const duration = parseInt(document.getElementById('fdDuration').value);
    
    if (!this.isValidAmount(amount)) {
      alert('Enter a valid amount greater than 0');
      return;
    }
    
    if (!duration || duration < 1 || duration > 60) {
      alert('Please select a valid duration (1-60 months)');
      return;
    }
    
    if (amount > this.balance) {
      alert('Insufficient Balance');
      return;
    }
    
    // Calculate interest (7.5% per annum)
    const interestRate = 7.5;
    const interest = (amount * interestRate * duration) / (12 * 100);
    const maturityAmount = amount + interest;
    
    this.balance -= amount;
    this.fixedDepositAmount += amount;
    this.updateBalance();
    this.updateFixedDeposit();
    this.addToHistory(`Fixed Deposit: ₹${amount.toFixed(2)} for ${duration} months (Maturity: ₹${maturityAmount.toFixed(2)})`);
    
    document.getElementById('fdAmount').value = '';
    document.getElementById('fdDuration').value = '';
    
    alert(`Fixed Deposit created successfully!\nAmount: ₹${amount.toFixed(2)}\nDuration: ${duration} months\nMaturity Amount: ₹${maturityAmount.toFixed(2)}`);
    
    // Show success message and redirect to overview
    setTimeout(() => {
      this.showSection('overview');
      // Update active nav item
      document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
      document.querySelector('[data-section="overview"]').classList.add('active');
    }, 1000);
  }

  // Show/hide transaction history
  toggleHistory() {
    const historyElement = document.getElementById('transactionHistory');
    const toggleBtn = document.querySelector('.toggle-btn');
    const btnText = toggleBtn.querySelector('span');
    const btnIcon = toggleBtn.querySelector('i');
    
    if (historyElement.classList.contains('hidden')) {
      historyElement.classList.remove('hidden');
      btnText.textContent = 'Hide History';
      btnIcon.className = 'fas fa-chevron-up';
    } else {
      historyElement.classList.add('hidden');
      btnText.textContent = 'View History';
      btnIcon.className = 'fas fa-chevron-down';
    }
  }
}

// Initialize the app
const bankApp = new BankApp();