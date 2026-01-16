const express=require("express");

const {protect}=require('../middleware/authMiddleware')



const{AddExpense,
    getAllExpense,
    deleteExpense,
    downloadExpenseExcel
}=require("../controllers/expenseControllers")

const router = express.Router();

router.post("/add",protect,AddExpense)
router.get("/get",protect,getAllExpense)
router.get("/downloadexcel",protect,downloadExpenseExcel)

router.delete("/:id",protect,deleteExpense);


module.exports=router;