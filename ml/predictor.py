import numpy as np
import joblib
class LoanDefaultPredictor:
    def __init__(self,model_path,threshold=0.2):
        self.pipeline=joblib.load(model_path)
        self.threshold=threshold
    def predict_proba(self,x):
        return self.pipeline.predict_proba(x)
    def predict(self,x):
        proba=self.pipeline.predict_proba(x)[:,1]
        return (proba>=self.threshold).astype(int)