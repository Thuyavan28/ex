const Income = require("../models/Income");
const Expense = require("../models/Expense");
const { isValidObjectId, Types } = require("mongoose");

exports.getDashboardData = async (req, res) => {
  try {
    const userId = req.user.id;

    if (!isValidObjectId(userId)) {
      return res.status(400).json({ message: "Invalid user id" });
    }

    const userObjectId = new Types.ObjectId(userId);

    /* ================= TOTAL INCOME ================= */
    const totalIncomeAgg = await Income.aggregate([
      { $match: { userId: userObjectId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);
    console.log("totalIncome",{totalIncomeAgg,userId:isValidObjectId(userId)})
    const totalIncome = totalIncomeAgg[0]?.total || 0;

    /* ================= TOTAL EXPENSE ================= */
    const totalExpenseAgg = await Expense.aggregate([
      { $match: { userId: userObjectId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);
    const totalExpenses = totalExpenseAgg[0]?.total || 0;

    /* ================= LAST 30 DAYS EXPENSE ================= */
  // Last 30 days expenses (or last 30 entries)
const last30DaysExpenseTransactions = await Expense.find({
  userId: userObjectId,
})
  .sort({ date: -1 })
  .limit(30);

const last30DaysExpenseTotal = last30DaysExpenseTransactions.reduce(
  (sum, tx) => sum + Number(tx.amount),
  0
);

// Last 60 days income (or last 60 entries)
const last60DaysIncomeTransactions = await Income.find({
  userId: userObjectId,
})
  .sort({ date: -1 })
  .limit(60);

const last60DaysIncomeTotal = last60DaysIncomeTransactions.reduce(
  (sum, tx) => sum + Number(tx.amount),
  0
);


    /* ================= RECENT TRANSACTIONS ================= */
    const recentIncomeDocs = await Income.find({ userId: userObjectId })
      .sort({ date: -1 })
      .limit(5);
    const recentExpenseDocs = await Expense.find({ userId: userObjectId })
      .sort({ date: -1 })
      .limit(5);

    const lastTransactions = [
      ...recentIncomeDocs.map((txn) => ({ ...txn.toObject(), type: "income" })),
      ...recentExpenseDocs.map((txn) => ({ ...txn.toObject(), type: "expense" })),
    ].sort((a, b) => b.date - a.date);

    /* ================= FINAL RESPONSE ================= */
    res.status(200).json({
      totalBalance: totalIncome - totalExpenses,
      totalIncome,
      totalExpenses,
      last30DaysExpenses: {
        total: last30DaysExpenseTotal,
        transactions: last30DaysExpenseTransactions,
      },
      last60DaysIncome: {
        total: last60DaysIncomeTotal,
        transactions: last60DaysIncomeTransactions,
      },
      lastTransactions,
    });
  } catch (error) {
    console.error("Dashboard Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
