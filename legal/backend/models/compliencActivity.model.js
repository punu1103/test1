import mongoose from "mongoose";

const ComplienceActivitySchema = new mongoose.Schema({
act:{
    type:String,
    required:true
},
c_Requirement:{
    type:String,
    required:true
},
c_status:{
    type:String,
    enum:["Compliant","Non_Compliant","Overdue","Pending"],
    default:"pending"
},
due_Date:{
    type:Date,

},
start_Date:{
    type:Date,
    default:Date.now
},
action_Plan:{
    type:String,
},
m_Frequency:{
    type:String,
    enum:["Monthly","Quarterly"]
},
r_User:{
    type:mongoose.Schema.ObjectId,
    ref:"User"
},
evidences:[
    {
        filename:String,
        filePath:String,
        fileType:String,
        uploadAt:{
            type:Date,
            default:Date.now
        }
    }
],
deleted:{type:Boolean,default:false}
},{timestamps:true})


const ComplienceActivity = mongoose.model("CompliencActivity",ComplienceActivitySchema);
export default ComplienceActivity