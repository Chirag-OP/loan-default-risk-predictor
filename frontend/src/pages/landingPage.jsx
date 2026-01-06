import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <section className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Loan Default Risk Prediction
        </h1>

        <p className="mt-6 max-w-2xl text-slate-300 text-lg">
          Assess borrower default risk using a machine-learning model trained on
          historical credit behavior and optimized for risk-first decisions.
        </p>

        <div className="mt-10 flex gap-4">
          <Link to="/predict">
            <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-xl font-semibold transition">
              Predict Risk
            </button>
          </Link>

          <a
            href="#how-it-works"
            className="border border-slate-600 hover:border-teal-400 text-slate-300 px-8 py-3 rounded-xl transition"
          >
            Learn More
          </a>
        </div>
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-teal-500/10 blur-3xl"></div>
        </div>
      </section>
      <section id="how-it-works" className="py-20 px-6">
        <h2 className="text-3xl font-semibold text-center mb-12">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
            <h3 className="font-semibold mb-2">1. Enter Details</h3>
            <p className="text-slate-400 text-sm">
              Provide borrower financial and credit information.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
            <h3 className="font-semibold mb-2">2. ML Evaluation</h3>
            <p className="text-slate-400 text-sm">
              Model computes probability of loan default.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
            <h3 className="font-semibold mb-2">3. Risk Decision</h3>
            <p className="text-slate-400 text-sm">
              Output categorized risk using tuned threshold logic.
            </p>
          </div>

        </div>
      </section>
      <section className="py-20 px-6 bg-slate-950">
        <h2 className="text-3xl font-semibold text-center mb-12">
          Model Highlights
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto text-center">
          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
            <p className="text-2xl font-bold text-teal-400">0.86</p>
            <p className="text-slate-400 text-sm">ROC-AUC</p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
            <p className="text-2xl font-bold text-teal-400">Recall-First</p>
            <p className="text-slate-400 text-sm">Threshold Strategy</p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
            <p className="text-2xl font-bold text-teal-400">XGBoost</p>
            <p className="text-slate-400 text-sm">Classifier</p>
          </div>
        </div>
      </section>
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-semibold">
          Ready to Assess Loan Risk?
        </h2>

        <p className="text-slate-400 mt-4">
          Generate predictions instantly using a trained ML model.
        </p>

        <Link to="/predict">
          <button className="mt-8 bg-teal-500 hover:bg-teal-600 text-white px-10 py-3 rounded-xl font-semibold transition">
            Try the Predictor
          </button>
        </Link>
      </section>
    </div>
  );
}
