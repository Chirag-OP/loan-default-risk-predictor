import pandas as pd
from predictor import LoanDefaultPredictor
from fastapi import FastAPI
from pydantic import BaseModel
import numpy as np
app = FastAPI(title="Loan Default ML Service")
predictor=LoanDefaultPredictor(
    model_path="models/xgb_tuned_model.pkl",
    threshold=0.2
)
FEATURE_COLUMNS = [
    "RevolvingUtilizationOfUnsecuredLines",
    "age",
    "NumberOfTime30-59DaysPastDueNotWorse",
    "DebtRatio",
    "MonthlyIncome",
    "NumberOfOpenCreditLinesAndLoans",
    "NumberOfTimes90DaysLate",
    "NumberRealEstateLoansOrLines",
    "NumberOfTime60-89DaysPastDueNotWorse",
    "NumberOfDependents"
]

class LoanRequest(BaseModel):
    RevolvingUtilizationOfUnsecuredLines: float | None = None
    age: int
    NumberOfTime30_59DaysPastDueNotWorse: int | None = None
    DebtRatio: float | None = None
    MonthlyIncome: float | None = None
    NumberOfOpenCreditLinesAndLoans: int | None = None
    NumberOfTimes90DaysLate: int | None = None
    NumberRealEstateLoansOrLines: int | None = None
    NumberOfTime60_89DaysPastDueNotWorse: int | None = None
    NumberOfDependents: int | None = None
    class Config:
        fields = {
            "NumberOfTime30_59DaysPastDueNotWorse": "NumberOfTime30-59DaysPastDueNotWorse",
            "NumberOfTime60_89DaysPastDueNotWorse": "NumberOfTime60-89DaysPastDueNotWorse",
        }

class LoanResponse(BaseModel):
    riskScore: float
    prediction: str

@app.post("/predict", response_model=LoanResponse)
def predict_loan(data: LoanRequest):
    input_dict = { 
        "RevolvingUtilizationOfUnsecuredLines": data.RevolvingUtilizationOfUnsecuredLines,
        "age": data.age,
        "NumberOfTime30-59DaysPastDueNotWorse": data.NumberOfTime30_59DaysPastDueNotWorse,
        "DebtRatio": data.DebtRatio,
        "MonthlyIncome": data.MonthlyIncome,
        "NumberOfOpenCreditLinesAndLoans": data.NumberOfOpenCreditLinesAndLoans,
        "NumberOfTimes90DaysLate": data.NumberOfTimes90DaysLate,
        "NumberRealEstateLoansOrLines": data.NumberRealEstateLoansOrLines,
        "NumberOfTime60-89DaysPastDueNotWorse": data.NumberOfTime60_89DaysPastDueNotWorse,
        "NumberOfDependents": data.NumberOfDependents
    }
    df = pd.DataFrame([input_dict], columns=FEATURE_COLUMNS)
    proba=predictor.predict_proba(df)[0][1]
    prediction=int(proba >= predictor.threshold)
    if prediction==0:
        val="Will Not Default"
    else:
        val="Will Default"
    return {
        "riskScore": float(proba),
        "prediction": val
    }