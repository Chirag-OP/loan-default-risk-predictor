# 🏦 Loan Default Risk Prediction System

An end-to-end machine learning–powered loan default risk assessment system, designed with a clear separation between ML inference, backend validation & explainability, and frontend user interaction.

The system predicts the probability of loan default

## Key Features
- XGBoost-based ML model trained on historical credit data
- Recall-focused threshold tuning to prioritize identifying risky applicants
- FastAPI ML inference service (Python)
- Node.js backend gateway for validation and business logic
- Rule-based explanation layer for interpretable risk indicators
- React frontend with clean prediction flow and expandable insights
- Handles optional inputs safely using NaN-aware preprocessing

## Machine Learning Model
- Model: XGBoost Classifier
- Target: Binary loan default (Yes / No)
- Evaluation Metric: ROC-AUC (~0.86)
- Threshold Strategy: Tuned threshold (0.2) to prioritize recall over accuracy

## Input Features
| Feature                              | Description                |
| ------------------------------------ | -------------------------- |
| Age                                  | Borrower age               |
| MonthlyIncome                        | Monthly income             |
| DebtRatio                            | Debt-to-income ratio       |
| RevolvingUtilizationOfUnsecuredLines | Credit utilization         |
| NumberOfOpenCreditLinesAndLoans      | Active credit lines        |
| NumberOfTime30–59DaysPastDue         | Minor delinquency count    |
| NumberOfTime60–89DaysPastDue         | Moderate delinquency count |
| NumberOfTimes90DaysLate              | Severe delinquency count   |
| NumberOfDependents                   | Number of dependents       |
| NumberRealEstateLoansOrLines         | Real estate credit lines   |

## Risk Indicators (Explainability Layer)
Instead of claiming model-internal explainability, the system adds a rule-based risk indicator layer aligned with features known to correlate with default risk.

⚠️ These indicators are not instance-level model explanations.

## 🛠️ Tech Stack
### Frontend
- React
- React Router
- Tailwind CSS
- React Hook Form

### Backend
- Node.js
- Express
- Axios

### ML Service
- Python
- FastAPI
- Pandas
- NumPy
- XGBoost
- Scikit-learn

### ScreenShots
### Prediction Result
![Prediction Result](screenShots/results.png)

### Prediction Form
![Prediction Form](screenShots/form.png)

## Possible Extensions (Not Implemented)
- SHAP-based instance-level explainability
- Deployment (Docker / Cloud)
- Risk band classification (Low / Medium / High)
- Authentication & logging
- Model monitoring