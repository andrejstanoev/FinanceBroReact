import Budget from "./Budget";

function BudgetList({ budgets }) {
  return (
    <>
      {budgets.map((budget) => (
        <Budget budget={budget} key={budget.id} />
      ))}
    </>
  );
}

export default BudgetList;
