function TransactionItem({ transaction, onDelete }) {
  const handleDelete = () => {
    onDelete(transaction.id);
  };

  return (
    <div>
      <span>{transaction.text}</span>
      <span>
        {transaction.type === 'income' ? '+' : '-'} ${transaction.amount}
      </span>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default TransactionItem;
