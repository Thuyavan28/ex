const express=require("express");

const {protect}=require('../middleware/authMiddleware')



const{AddIncome,
    getAllIncome,
    deleteIncome,
    downloadIncomeExcel
}=require('../controllers/incomeControllers')

const router = express.Router();

router.post("/add",protect,AddIncome)
router.get("/get",protect,getAllIncome)
router.get("/downloadexcel",protect,downloadIncomeExcel)

router.delete("/:id",protect,deleteIncome);


module.exports=router;