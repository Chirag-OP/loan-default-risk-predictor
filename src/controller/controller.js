import { asyncHandler, isValidNumber} from "./handler.js";
import axios from "axios";
const landingPage=asyncHandler(async (req,res)=>{
    res.send("Hello World");
})
const predict=asyncHandler( async (req,res)=>{
    const {username, ...mlFeatures}=req.body;
    const {
        age,
        MonthlyIncome,
        DebtRatio,
        RevolvingUtilizationOfUnsecuredLines,
        NumberOfOpenCreditLinesAndLoans,
        NumberOfTime30To59DaysPastDueNotWorse,
        NumberOfTime60To89DaysPastDueNotWorse,
        NumberOfTimes90DaysLate,
        NumberOfDependents,
        NumberRealEstateLoansOrLines
    } = mlFeatures;  
    const reasons = [];
    if(age===undefined || 
        MonthlyIncome===undefined || 
        DebtRatio===undefined || 
        RevolvingUtilizationOfUnsecuredLines===undefined || 
        NumberOfOpenCreditLinesAndLoans===undefined){
        return res.status(400).json({
            error:"Missing Required Fields"
        })
    }
    const body ={
        age: Number(age),
        MonthlyIncome: Number(MonthlyIncome),
        DebtRatio: Number(DebtRatio),
        RevolvingUtilizationOfUnsecuredLines: Number(RevolvingUtilizationOfUnsecuredLines),
        NumberOfOpenCreditLinesAndLoans: Number(NumberOfOpenCreditLinesAndLoans),
        NumberOfTime30To59DaysPastDueNotWorse: Number(NumberOfTime30To59DaysPastDueNotWorse),
        NumberOfTime60To89DaysPastDueNotWorse: Number(NumberOfTime60To89DaysPastDueNotWorse),
        NumberOfTimes90DaysLate: Number(NumberOfTimes90DaysLate),
        NumberOfDependents: Number(NumberOfDependents),
        NumberRealEstateLoansOrLines: Number(NumberRealEstateLoansOrLines)
        };
    if(!isValidNumber(body.age) ||
        !isValidNumber(body.MonthlyIncome) ||
        !isValidNumber(body.DebtRatio) || 
        !isValidNumber(body.RevolvingUtilizationOfUnsecuredLines)||
        !isValidNumber(body.NumberOfOpenCreditLinesAndLoans)){
            return res.status(400).json({
                error:"All fields must be valid numbers"
            })
        }
    if(body.age<18 || body.age>100){
        return res.status(400).json({
                error:"Invalid Age"
        })
    }
    if(body.MonthlyIncome<0){
        return res.status(400).json({
                error:"Monthly Income cannot be negative"
        })
    }
    if(body.DebtRatio<0 || body.DebtRatio>1){
        return res.status(400).json({
                error:"Debt Ratio must be between 0 and 1"
        })
    }
    if(body.NumberOfOpenCreditLinesAndLoans<0 || !Number.isInteger(body.NumberOfOpenCreditLinesAndLoans)){
        return res.status(400).json({
        error: "Invalid Number Of Open Credit Lines And Loans"
        });
    }
    if (body.RevolvingUtilizationOfUnsecuredLines<0 || body.RevolvingUtilizationOfUnsecuredLines>1){
        return res.status(400).json({
        error: "Revolving Utilization must be between 0 and 1"
        });
    }
    if(body.NumberOfTime30To59DaysPastDueNotWorse!==undefined && (body.NumberOfTime30To59DaysPastDueNotWorse<0 || body.NumberOfTime30To59DaysPastDueNotWorse>20)){
        return res.status(400).json({
            error: "Number Of Time 30-59 Days Late must be between 0 and 20"
        })
    }
    if(body.NumberOfTime60To89DaysPastDueNotWorse!==undefined && (body.NumberOfTime60To89DaysPastDueNotWorse<0 || body.NumberOfTime60To89DaysPastDueNotWorse>20)){
        return res.status(400).json({
            error: "Number Of Time 60-89 Days Late must be between 0 and 20"
        })
    }
    if(body.NumberOfTimes90DaysLate!==undefined && (body.NumberOfTimes90DaysLate<0 || body.NumberOfTimes90DaysLate>20)){
        return res.status(400).json({
            error: "Number Of Time 90 Days Late must be between 0 and 20"
        })
    }
    if(body.NumberOfDependents!==undefined && (body.NumberOfDependents<0 || body.NumberOfDependents>10)){
        return res.status(400).json({
            error: "Number Of Dependents must be between 0 and 10"
        })
    }
    if(body.NumberRealEstateLoansOrLines!==undefined && (body.NumberRealEstateLoansOrLines<0 || body.NumberRealEstateLoansOrLines>20)){
        return res.status(400).json({
            error: "Real Estate Loans/Lines must be between 0 and 10"
        })
    }
    
    if (body.DebtRatio > 0.5) {
    reasons.push("High debt relative to income");
    }

    if (body.RevolvingUtilizationOfUnsecuredLines > 0.8) {
    reasons.push("High utilization of unsecured credit");
    }

    if (
    body.NumberOfTimes90DaysLate !== undefined &&
    body.NumberOfTimes90DaysLate > 0
    ) {
    reasons.push("History of severe payment delinquency");  
    }   

    if (body.MonthlyIncome < 15000) {
    reasons.push("Low monthly income");
    }

    if (reasons.length === 0) {
    reasons.push("No major risk indicators detected");
    }

    const ml_body ={
        age: Number(age),
        MonthlyIncome: Number(MonthlyIncome),
        DebtRatio: Number(DebtRatio),
        RevolvingUtilizationOfUnsecuredLines: Number(RevolvingUtilizationOfUnsecuredLines),
        NumberOfOpenCreditLinesAndLoans: Number(NumberOfOpenCreditLinesAndLoans),
        "NumberOfTime30-59DaysPastDueNotWorse": Number(NumberOfTime30To59DaysPastDueNotWorse),
        "NumberOfTime60-89DaysPastDueNotWorse": Number(NumberOfTime60To89DaysPastDueNotWorse),
        NumberOfTimes90DaysLate: Number(NumberOfTimes90DaysLate),
        NumberOfDependents: Number(NumberOfDependents),
        NumberRealEstateLoansOrLines: Number(NumberRealEstateLoansOrLines)
        };
    try{
        const response= await axios.post(
            `${process.env.ML_SERVICE_URL}/predict`,
            ml_body,{
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );
        return res.status(200).json({...response.data, reasons});

    }catch(err){
        console.error({"Fast Api Error" : err.message})
        return res.status(500).json({
            error: "Prediction service unavailable"
        });
    }
})
const results= asyncHandler(async(req,res)=>{
    res.send("results");
})
export {
    landingPage,
    predict,
    results
}