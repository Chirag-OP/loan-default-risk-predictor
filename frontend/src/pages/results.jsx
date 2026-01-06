import { use, useState } from "react";
import { useLocation } from "react-router-dom";
import Predict from "./predict";
import { Link } from "react-router-dom";
function Result(){
    const {state} = useLocation();
    const [expand, setExpand] = useState(false);
    if(!state){
        return <div>No Results Found</div>
    }
    else{
        return(
            <div className="bg-slate-950 min-h-screen text-slate-100 min-w-full flex flex-col items-center justify-center">
                <div className="absolute top-6 left-6"><Link to="/">
                    <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-xl font-semibold transition">
                        Home
                    </button>
                </Link></div>
                <div className="flex flex-col items-center border border-slate-900 shadow-xl shadow-teal-500/10 rounded-2xl gap-4 min-h-60 justify-center m-2 p-4 py-10">
                    <div className="text-4xl"><h1>Results</h1></div>
                
                    <div className="flex flex-col items-center w-md ">
                        <div>Default probability : {state.prediction}</div>
                        <div>Risk Score : {(state.riskScore*100).toFixed(2)}%</div>
                    </div>
                    <div>
                    <Link to="/predict">
                        <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-xl font-semibold transition">
                            Predict Again
                        </button>
                    </Link>
                    <button className="border border-slate-600 hover:border-teal-400 text-slate-300 px-8 py-3 rounded-xl transition" onClick={()=>
                       setExpand(prev=>!prev
                    )}>
                        {!expand ? "More Info" : "Less Info"}
                    </button>
                    </div>
                    {expand && (
                            <div className="mt-6 bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm text-slate-300">
                            <h3 className="font-semibold text-slate-200 mb-2">
                                Factors influencing this prediction
                            </h3>

                            {state.reasons && state.reasons.length>0 && (<ul className="list-disc list-inside space-y-1">
                                {state.reasons.map((r,i)=>{
                                    return <li key={i}>{r}</li>
                                })}
                            </ul>)}

                            <p className="mt-3 text-xs text-slate-400">
                            These factors are weighted by the ML model based on historical default patterns.
                            </p>
                            </div>
                    )}
                </div>
                
            </div>
        )
    }
}
export default Result;