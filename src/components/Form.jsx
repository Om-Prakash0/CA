import { useState } from 'react';

function Form({ onAddTransaction }) {
  const [desc, setDesc] = useState('');
  const [amt, setAmt] = useState('');
  const [type, setType] = useState('income');

  const handleSubmit = e => {
    e.preventDefault();
    if (!desc || !amt) return;
    onAddTransaction({
      id: Date.now(),
      text: desc,
      amount: Number(amt),
      type
    });
    setDesc('');
    setAmt('');
    setType('income');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>New Transaction</h2>
      <div>
        <label>Description</label>
        <input
          value={desc}
          onChange={e => setDesc(e.target.value)}
        />
      </div>
      <div>
        <label>Amount</label>
        <input
          type="number"
          value={amt}
          onChange={e => setAmt(e.target.value)}
        />
      </div>
      <div>
        <label>Type</label>
        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
      <button type="submit">Add</button>
    </form>
  );
}

export default Form;
