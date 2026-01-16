
const User = require("../models/User");
const Income = require("../models/Income");


exports.AddIncome=async(req,res)=>{

    const userId = req.user.id;

    try{
        const {icon,source,amount,date}=req.body;
        if(!source||!amount||!date){
            return res.status(400).json({message:"all the must required"});
        }

        const newIncome=new Income({
            userId,
            icon,
            source,
            amount,
            date:new Date(date)
        })

        await newIncome.save();
        res.status(200).json({newIncome})
    }
   catch (err) {
    return res
      .status(500)
      .json({ message: "server error", error: err.message });
  }
}

exports. getAllIncome=async(req,res)=>{


    const userId=req.user.id;
    try{
        const income=await Income.find({userId}).sort({date:-1});
        res.json({income})
    }

  catch (err) {
    return res
      .status(500)
      .json({ message: "server error", error: err.message });
  }
}

exports.deleteIncome=async(req,res)=>{

    try{
        await Income.findByIdAndDelete(req.params.id);
        res.json({messsage:"Income deleted successfully"})
    }
     catch (err) {
    return res
      .status(500)
      .json({ message: "server error", error: err.message });
  }
}
const xlsx=require('xlsx')
exports.downloadIncomeExcel = async (req, res) => {
  const userId = req.user.id;

  try {
    const income = await Income.find({ userId }).sort({ date: -1 });

    const data = income.map(item => ({
      Source: item.source,
      Amount: item.amount,
      Date: item.date,
    }));

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(data);
    xlsx.utils.book_append_sheet(wb, ws, "Income");

    // ✅ Create buffer instead of saving file
    const buffer = xlsx.write(wb, {
      bookType: "xlsx",
      type: "buffer",
    });

    // ✅ Set headers for download
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=income_details.xlsx"
    );
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.send(buffer);
  } catch (err) {
    res.status(500).json({
      message: "server error",
      error: err.message,
    });
  }
};

