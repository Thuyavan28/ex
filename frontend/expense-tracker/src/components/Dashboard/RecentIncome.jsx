import React from 'react'
import moment from "moment";
import { LuArrowBigRight } from 'react-icons/lu'
import TransactionInfoCard from '../Cards/TransactionInfoCard'
const RecentIncome = ({transactions,onSeeMore}) => {
  return (
    <div className='card'>
         <div className='flex items-center justify-between'>
                    <h5 className='text-lg'>Income</h5>
                    <button className='card-btn' 
                    onClick={onSeeMore}
                    >See All<LuArrowBigRight className='text-base'/></button>
                </div>


                      <div className='mt-6'>

         {transactions?.length === 0 && (
    <p className='text-sm text-gray-400 text-center'>
      No recent transactions
    </p>
  )}
  {
    transactions?.slice(0, 5)?.map((item) => (
      <TransactionInfoCard
        key={item._id || item.id}
        title={item.source}
        icon={item.icon}
        date={moment(item.date).format("Do MMM YYYY")}
        amount={item.amount}
        type="income"
        hideDeleteBtn
      />
    ))
  }
</div>
    </div>
  )
}

export default RecentIncome