import React from "react";
import {
  LuUtensils,
  LuTrendingUp,
  LuTrendingDown,
  LuTrash2,
} from "react-icons/lu";

const TransactionInfoCard = ({
  title,
  icon,
  date,
  amount,
  type,
  hideDeleteBtn = false,
  onDelete = () => {},
}) => {
  const isIncome = type === "income";

  const amountStyles = isIncome
    ? "bg-green-50 text-green-500"
    : "bg-red-50 text-red-500";

  return (
    <div className="group relative flex items-center gap-4 mt-2 p-2 rounded-lg hover:bg-gray-100/60">
      
      
      <div className="w-12 h-12 flex items-center justify-center text-xl bg-gray-100 rounded-full">
        {icon ? (
          <img src={icon} alt={title} className="w-6 h-6" />
        ) : (
          <LuUtensils />
        )}
      </div>

      
      <div className="flex flex-1 items-center justify-between">
        <div>
          <p className="text-sm text-gray-700 font-medium">{title}</p>
          <p className="text-xs text-gray-500 mt-1">{date}</p>
        </div>

    
        <div className="flex items-center gap-3">
          
          
         
          <div
            className={`flex items-center gap-2 px-3 py-1 rounded-md text-sm font-semibold ${amountStyles}`}
          >
            <span>
              {isIncome ? "+" : "-"}${amount}
            </span>
            {isIncome ? <LuTrendingUp /> : <LuTrendingDown />}
          </div>

{!hideDeleteBtn && (
            <button
              type="button"
              onClick={onDelete}
              className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition"
            >
              <LuTrash2 size={18} />
            </button>
          )}
          
          
        </div>
      </div>
    </div>
  );
};

export default TransactionInfoCard;
