import { useState } from 'react';
import Form from './components/Form';
import TransactionList from './components/Transaction-list';
import { totalIncome, totalExpense, getBalance } from './utils/Utils';

function App() {
  const [transactions, setTransactions] = useState([]);

  const handleAddTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  };

  const income = totalIncome(transactions);
  const expense = totalExpense(transactions);
  const balance = getBalance(transactions);

  return (
    <div>
      <header>
        <h1>Expense Tracker</h1>
        
      </header>

      <div>
        <div>
          <Form onAddTransaction={handleAddTransaction} />
        </div>

        <div>
          <div>
            <div>
              <h3>Balance</h3>
              <p>${balance}</p>
            </div>
            <div>
              <h3>Total Income</h3>
              <p>+{income}</p>
            </div>
            <div>
              <h3>Total Expense</h3>
              <p>-{expense}</p>
            </div>
          </div>

          <TransactionList
            transactions={transactions}
            onDeleteTransaction={handleDeleteTransaction}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
