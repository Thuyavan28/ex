const Expense = require("../models/Expense");
const xlsx = require("xlsx");
exports.AddExpense = async (req, res) => {
  const userId = req.user.id;

  try {
    const { icon, category, amount, date } = req.body;
    if (!category || !amount || !date) {
      return res.status(400).json({ message: "all the must required" });
    }

    const newExpense = new Expense({
      userId,
      icon,
      category,
      amount,
      date: new Date(date),
    });

    await newExpense.save();
    res.status(200).json({ newExpense });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "server error", error: err.message });
  }
};

exports.getAllExpense = async (req, res) => {
  const userId = req.user.id;
  try {
    const expense = await Expense.find({ userId }).sort({ date: -1 });
    res.json({ expense });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "server error", error: err.message });
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ messsage: "Expense deleted successfully" });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "server error", error: err.message });
  }
};



exports.downloadExpenseExcel = async (req, res) => {
  const userId = req.user.id;

  try {
    const expense = await Expense.find({ userId }).sort({ date: -1 });

    const data = expense.map((item) => ({
      Category: item.category,
      Amount: item.amount,
      Date: item.date,
    }));

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(data);
    xlsx.utils.book_append_sheet(wb, ws, "Expenses");

    // ✅ Create buffer instead of saving file
    const excelBuffer = xlsx.write(wb, {
      bookType: "xlsx",
      type: "buffer",
    });

    // ✅ Set headers
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=expense_details.xlsx"
    );

    // ✅ Send Excel file
    res.send(excelBuffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

