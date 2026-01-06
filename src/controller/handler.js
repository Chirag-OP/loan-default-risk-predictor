const asyncHandler=(fn)=>{
    return (req,res,next)=>{
        Promise.resolve(fn(req,res,next)).catch(next);
    }
}
const isValidNumber=(i)=>{
    return typeof i =="number" && !Number.isNaN(i);
}
export {
    asyncHandler,
    isValidNumber
}