import React from 'react'
import { LuArrowBigRight } from 'react-icons/lu'
import moment from "moment";
import TransactionInfoCard from '../Cards/TransactionInfoCard';

const ExpenseTransaction = ({transaction,onSeeMore}) => {
  return (
    <div className='card'>
        <div className='flex items-center justify-between'>
            <h5 className='text-lg'>Expense</h5>
            <button className='card-btn' 
            onClick={onSeeMore}
            >See All<LuArrowBigRight className='text-base'/></button>
        </div>


      <div className='mt-6'>

         {transaction?.length === 0 && (
    <p className='text-sm text-gray-400 text-center'>
      No recent transactions
    </p>
  )}
  {
    transaction?.slice(0, 5)?.map((expense) => (
      <TransactionInfoCard
        key={expense._id}
        title={expense.category}
        icon={expense.icon}
        date={moment(expense.date).format("Do MMM YYYY")}
        amount={expense.amount}
        type="expense"
        hideDeleteBtn
      />
    ))
  }
</div>
    </div>
  )
}



export default ExpenseTransaction