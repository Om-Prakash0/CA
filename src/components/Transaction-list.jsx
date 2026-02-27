import TransactionItem from './Transaction-item';

function TransactionList({ transactions, onDeleteTransaction }) {
  return (
    <div>
      <h2>Transactions</h2>
        <div>
          {transactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onDelete={onDeleteTransaction}
            />
          ))}
        </div>
     
    </div>
  );
}

export default TransactionList;
