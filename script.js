// Initial State
let walletData = {
    balance: 12450.00,
    transactions: [
        { id: 1, name: 'Apple Store', type: 'expense', amount: 999.00, date: 'Oct 20, 2023', category: 'Shopping', icon: 'fa-apple' },
        { id: 2, name: 'Salary Credit', type: 'income', amount: 4500.00, date: 'Oct 18, 2023', category: 'Work', icon: 'fa-briefcase' },
        { id: 3, name: 'Netflix Subscription', type: 'expense', amount: 15.99, date: 'Oct 15, 2023', category: 'Entertainment', icon: 'fa-tv' },
        { id: 4, name: 'Starbucks Coffee', type: 'expense', amount: 4.50, date: 'Oct 12, 2023', category: 'Food', icon: 'fa-coffee' }
    ]
};

// Set Background
document.body.style.backgroundImage = "url('bg.png')";

// DOM Elements
const balanceEl = document.getElementById('total-balance');
const transactionListEl = document.getElementById('transaction-list');
const transferForm = document.getElementById('transfer-form');
const amountInput = document.getElementById('transfer-amount');

// Function to Format Currency
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

// Function to Render Transactions
const renderTransactions = () => {
    transactionListEl.innerHTML = '';
    
    // Sort transactions by id descending to show newest first
    const sortedTransactions = [...walletData.transactions].sort((a, b) => b.id - a.id);
    
    sortedTransactions.forEach(t => {
        const item = document.createElement('div');
        item.className = 'transaction-item';
        
        const iconColor = t.type === 'income' ? 'rgba(0, 255, 148, 0.1)' : 'rgba(255, 75, 75, 0.1)';
        const iconTextColor = t.type === 'income' ? '#00FF94' : '#FF4B4B';
        
        item.innerHTML = `
            <div class="t-icon" style="background: ${iconColor}; color: ${iconTextColor};">
                <i class="fas ${t.icon}"></i>
            </div>
            <div class="t-details">
                <p class="t-name">${t.name}</p>
                <p class="t-date">${t.date}</p>
            </div>
            <div class="t-amount ${t.type}">
                ${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount)}
            </div>
        `;
        transactionListEl.appendChild(item);
    });
};

// Function to Update Balance
const updateBalance = () => {
    balanceEl.textContent = formatCurrency(walletData.balance);
    
    // Add a small animation effect
    balanceEl.style.transform = 'scale(1.05)';
    balanceEl.style.transition = 'transform 0.2s ease';
    setTimeout(() => {
        balanceEl.style.transform = 'scale(1)';
    }, 200);
};

// Handle Transfer
transferForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const amount = parseFloat(amountInput.value);
    
    if (isNaN(amount) || amount <= 0) {
        alert('Please enter a valid amount.');
        return;
    }
    
    if (amount > walletData.balance) {
        alert('Insufficient balance!');
        return;
    }
    
    // Process Transfer
    walletData.balance -= amount;
    
    const newTransaction = {
        id: Date.now(),
        name: 'Transfer to Contact',
        type: 'expense',
        amount: amount,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        category: 'Transfer',
        icon: 'fa-paper-plane'
    };
    
    walletData.transactions.push(newTransaction);
    
    // Update UI
    updateBalance();
    renderTransactions();
    
    // Reset Form
    amountInput.value = '';
    
    // Success Feedback
    const btn = e.target.querySelector('.send-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Sent Successfully! <i class="fas fa-check"></i>';
    btn.style.background = '#00FF94';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
    }, 2000);
});

// Initial Render
updateBalance();
renderTransactions();

// Add some interaction to the virtual card
const card = document.querySelector('.virtual-card');
document.addEventListener('mousemove', (e) => {
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

document.addEventListener('mouseenter', () => {
    card.style.transition = 'none';
});

document.addEventListener('mouseleave', () => {
    card.style.transition = 'all 0.5s ease';
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
});
