import { useForm } from "react-hook-form"
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Predict() {
   const [serverError, setServerError] = useState(null);
   const [expand, setExpand] = useState(false);
   const navigate=useNavigate();
     const {
       register,
       handleSubmit,
       watch,
       formState: { errors, isSubmitting},
     } = useForm()
     const delay=async(d)=>{
       return new Promise((resolve,reject)=>{
         setTimeout(() => {
           resolve();
         }, d*1000);
       })
     }
     const onSubmit=async(data) =>{
       setServerError(null);
       await delay(2);
       try{
        let r = await fetch("http://localhost:3000/predict", {method:"POST", headers: {
            'Content-Type': 'application/json; charset=UTF-8',
            },body: JSON.stringify(data),})
            const res = await r.json();
            if(!r.ok){
            setServerError(res.error || "Something went wrong");
            return;
            }
            navigate("/results",{
              state: res
            })
            console.log("Request:", data);
            console.log("Response:", res);
        }catch (err) {
            setServerError("Unable to connect to server");
        }
    } 
     return (
       <>
         <div className='flex items-center justify-center min-h-screen bg-slate-950 w-full'>
           <div>
         <form className="text-black flex-1" action="" onSubmit={handleSubmit(onSubmit)}>
           <div className="bg-slate-900 border border-slate-900 shadow-xl shadow-teal-500/10 rounded-2xl flex flex-col gap-4 items-center p-6">
             <div className='flex flex-col items-start gap-2 m-1'>
               <label className='w-full text-slate-300 text-sm uppercase tracking-wide ' htmlFor="">Username: </label>
               <input className="border border-slate-600 text-slate-100  bg-slate-950 rounded-xl w-80 p-2 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400" type="text" {...register("username", {required:{value:true ,message:"This is a required field"},
                 minLength:{value:3, message:"Min length is 3"},
                 maxLength:{value:24, message:"Username cannot be longer than 24 chars"}})} placeholder='e.g. Rahul' />
               {errors.username && <div className='text-red-500'>{errors.username.message}</div>}
             </div>
             <div className='flex flex-col items-start gap-2 m-1'>
               <label className='w-full text-slate-300 text-sm uppercase tracking-wide' htmlFor="">Age: </label>
               <input className="border border-slate-600 text-slate-100  bg-slate-950  rounded-xl  w-80 p-2 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400" type="number" {...register("age" ,{required:{value:true, message:"This is a required field"}})} placeholder='e.g. 25' />
               {errors.age && <div className='text-red-500'>{errors.age.message}</div>}
             </div>
             <div className='flex flex-col items-start gap-2 m-1'>
               <label className='w-full text-slate-300 text-sm uppercase tracking-wide' htmlFor="">Monthly Income:</label>
               <input className="border border-slate-600 text-slate-100  bg-slate-950  rounded-xl w-80 p-2 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400" type="number" {...register("MonthlyIncome" ,{required:{value:true, message:"This is a required field"}})} placeholder='e.g. 20000' />
               {errors.MonthlyIncome && <div className='text-red-500'>{errors.MonthlyIncome.message}</div>}
             </div>
             <div className="flex flex-col items-start gap-2 m-1">
               <label className='w-full text-slate-300 text-sm uppercase tracking-wide' htmlFor="">Debt Ratio:</label>
               <input className="border border-slate-600 text-slate-100  bg-slate-950  rounded-xl w-80 p-2 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400" type="number" step="any" {...register("DebtRatio" ,{required:{value:true, message:"This is a required field"}})} placeholder='e.g. 0.3'/>
               {errors.DebtRatio && <div className='text-red-500'>{errors.DebtRatio.message}</div>}
             </div>
             <div className="flex flex-col items-start gap-2 m-1">
               <label className='w-full text-slate-300 text-sm uppercase tracking-wide' htmlFor="">No. of Open Credit Lines and Loans:</label>
               <input className="border border-slate-600 text-slate-100  bg-slate-950  rounded-xl w-80 p-2 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400" type="number" {...register("NumberOfOpenCreditLinesAndLoans" ,{required:{value:true, message:"This is a required field"}})} placeholder='e.g. 2' />
               {errors.NumberOfOpenCreditLinesAndLoans && <div className='text-red-500'>{errors.NumberOfOpenCreditLinesAndLoans.message}</div>}
             </div>
             <div className="flex flex-col items-start gap-2 m-1">
               <label className='w-full text-slate-300 text-sm uppercase tracking-wide' htmlFor="">Revolving Utilization Of Unsecured Lines:</label>
               <input className="border border-slate-600 text-slate-100  bg-slate-950  rounded-xl w-80 p-2 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400" type="number" step="any" {...register("RevolvingUtilizationOfUnsecuredLines" ,{required:{value:true, message:"This is a required field"}})} placeholder='e.g. 0.95' />
               {errors.RevolvingUtilizationOfUnsecuredLines && <div className='text-red-500'>{errors.RevolvingUtilizationOfUnsecuredLines.message}</div>}
             </div>
             {expand && (
              <div>
                <div className="flex flex-col items-start gap-2 m-1">
               <label className='w-full text-slate-300 text-sm uppercase tracking-wide' htmlFor="">NumberOfTime30-59DaysPastDueNotWorse:</label>
               <input className="border border-slate-600 text-slate-100  bg-slate-950  rounded-xl w-80 p-2 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400" type="number" {...register("NumberOfTime30To59DaysPastDueNotWorse")} placeholder='e.g. 2' />
               {errors.NumberOfTime30To59DaysPastDueNotWorse && <div className='text-red-500'>{errors.NumberOfTime30To59DaysPastDueNotWorse.message}</div>}
             </div>
             <div className="flex flex-col items-start gap-2 m-1">
               <label className='w-full text-slate-300 text-sm uppercase tracking-wide' htmlFor="">NumberOfTime60-89DaysPastDueNotWorse:</label>
               <input className="border border-slate-600 text-slate-100  bg-slate-950  rounded-xl w-80 p-2 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400" type="number" {...register("NumberOfTime60To89DaysPastDueNotWorse")} placeholder='e.g. 2' />
               {errors.NumberOfTime60To89DaysPastDueNotWorse && <div className='text-red-500'>{errors.NumberOfTime60To89DaysPastDueNotWorse.message}</div>}
             </div>
             <div className="flex flex-col items-start gap-2 m-1">
               <label className='w-full text-slate-300 text-sm uppercase tracking-wide' htmlFor="">NumberOfTimes90DaysLate:</label>
               <input className="border border-slate-600 text-slate-100  bg-slate-950  rounded-xl w-80 p-2 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400" type="number" {...register("NumberOfTimes90DaysLate")} placeholder='e.g. 2' />
               {errors.NumberOfTimes90DaysLate && <div className='text-red-500'>{errors.NumberOfTimes90DaysLate.message}</div>}
             </div>
             <div className="flex flex-col items-start gap-2 m-1">
               <label className='w-full text-slate-300 text-sm uppercase tracking-wide' htmlFor="">NumberOfDependents:</label>
               <input className="border border-slate-600 text-slate-100  bg-slate-950  rounded-xl w-80 p-2 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400" type="number" {...register("NumberOfDependents")} placeholder='e.g. 2' />
               {errors.NumberOfDependents && <div className='text-red-500'>{errors.NumberOfDependents.message}</div>}
             </div>
             <div className="flex flex-col items-start gap-2 m-1">
               <label className='w-full text-slate-300 text-sm uppercase tracking-wide' htmlFor="">NumberRealEstateLoansOrLines:</label>
               <input className="border border-slate-600 text-slate-100  bg-slate-950  rounded-xl w-80 p-2 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400" type="number" {...register("NumberRealEstateLoansOrLines")} placeholder='e.g. 2' />
               {errors.NumberRealEstateLoansOrLines && <div className='text-red-500'>{errors.NumberRealEstateLoansOrLines.message}</div>}
             </div>
              </div>
             )}
             <div className="text-slate-100 bg-teal-500 hover:bg-teal-600 rounded-full w-6 h-6 flex items-center justify-center self-end"> <button type="button" onClick={()=>setExpand(prev=>!prev)}>{!expand ? "⌄" : "⌃"}</button></div>
             {isSubmitting && (<div className="text-teal-400 text-sm animate-pulse"> Predicting risk...</div>)}
             <div className="text-red-600">{serverError}</div>
             <input className="bg-teal-500 hover:bg-teal-600 text-white rounded-xl w-40 h-10 p-2 font-semibold m-2" disabled={isSubmitting} type="submit" />
             <p className="text-xs text-slate-400 mt-2"> Prediction generated using a trained ML model </p>
           </div>
         </form>
         </div>
         </div>
    </>
  )
}

export default Predict