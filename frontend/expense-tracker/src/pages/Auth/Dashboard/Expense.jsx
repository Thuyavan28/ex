import React, { useEffect, useState } from "react";
import { useUserAuth } from "../../../hooks/useUserAuth";
import DashboardLayout from "../../../components/Authlayout/DashboardLayout";
import axiosInstance from "../../../utils/axiosinstance";
import { API_PATHS } from "../../../utils/apiPath";
import {toast} from 'react-hot-toast'
import AddExpenseForm from "../../../components/Expense/AddExpenseForm";
import ExpenseOverview from "../../../components/Expense/ExpenseOverview";
import Modal from "../../../components/Modal"
import DeleteAlert from "../../../components/DeleteAlert"
import ExpenseList from "../../../components/Expense/ExpenseList";
const Expense = () => {
  useUserAuth();

  const [openAddExpenseModal, setOpenAddExpenseModel] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });
  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchExpenseDetails = async () => {
    if (loading) return;

    setLoading(true);
    try {
      const response = await axiosInstance.get(
        API_PATHS.EXPENSE.GET_ALL_EXPENSE
      );

      console.log("Expense API:", response.data);

      // ✅ CORRECT KEY
      setExpenseData(response.data?.expense || []);
    } catch (err) {
      console.error("Failed to load expenses", err);
    } finally {
      setLoading(false);
    }
  };
const handleAddExpense = async (expense) => {
  const { category, amount, date, icon } = expense;

  // ✅ Validation (same pattern as income)
  if (!category.trim()) {
    toast.error("Category is required");
    return;
  }

  if (!amount || isNaN(amount) || Number(amount) <= 0) {
    toast.error("Amount should be a valid number greater than 0");
    return;
  }

  if (!date) {
    toast.error("Date is required");
    return;
  }

  try {
    await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, {
      category,
      amount,
      date,
      icon,
    });

    setOpenAddExpenseModel(false);
    toast.success("Expense Added Successfully");
    fetchExpenseDetails();
  } catch (error) {
    console.log(
      "Error Adding Expense",
      error.response?.data?.message || error.message
    );
    toast.error("Failed to add expense");
  }
};
 const deleteExpense = async (id) => {
  try {
    await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));

    setOpenDeleteAlert({ show: false, data: null });
    toast.success("Expense deleted successfully");
    fetchExpenseDetails();
  } catch (err) {
    console.error(
      "Error deleting expense",
      err.response?.data?.message || err.message
    );
    toast.error("Failed to delete expense");
  }
};

const handleDownloadExpenseDetails = async () => {
  try {
    const response = await axiosInstance.get(
      API_PATHS.EXPENSE.DOWNLOAD_EXPENSE,
      {
        responseType: "blob", // ✅ VERY IMPORTANT
      }
    );

   
    const url = window.URL.createObjectURL(
      new Blob([response.data])
    );

    
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "expense_details.xlsx");

    document.body.appendChild(link);
    link.click();

   
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);

  } catch (error) {
    console.error(
      "Error downloading expense details:",
      error.response?.data || error.message
    );
    toast.error("Failed to download expense details");
  }
};


  useEffect(() => {
    fetchExpenseDetails();
  }, []);

  return (
    <DashboardLayout activeMenu="Expense">
      <div className="my-5 mx-auto w-full px-6">
        <div className="grid grid-cols-1 gap-6">
          <div className="">
            <ExpenseOverview
              transactions={expenseData}
              onExpenseIncome={() => setOpenAddExpenseModel(true)}
            />
          </div>
<ExpenseList
  transactions={expenseData}
  onDelete={(id) => {
    setOpenDeleteAlert({ show: true, data: id });
  }}
  onDownload={handleDownloadExpenseDetails}
/>

        </div>
        <Modal
          isOpen={openAddExpenseModal}
          onClose={() => setOpenAddExpenseModel(false)}
          title="Add Expense"
        >
          <AddExpenseForm onAddExpense={handleAddExpense} />

        </Modal>
        <Modal isOpen={openDeleteAlert.show} onClose={()=>setOpenDeleteAlert({show:false,data:null})}
          title="Delete Expense">
            <DeleteAlert content="Are you sure want to delete this expense details? " 
            onDelete={()=>deleteExpense(openDeleteAlert.data)}/>
          </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Expense;
