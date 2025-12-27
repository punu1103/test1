import ComplienceActivity from "../models/compliencActivity.model.js";
import xlsx from 'xlsx'
import mongoose from "mongoose";

// CREATE a compliance activity
export const createCompliencActivity = async(req,res)=>{
    try{

      const { act, c_Requirement, c_status, due_Date, start_Date, action_Plan, m_Frequency, r_User } = req.body;

      const evidences = (req.files || []).map(file => ({
      filename: file.originalname,
      filePath: `/uploads/${file.filename}`, // frontend can access this URL
      fileType: file.mimetype
    }));


        const activity = new ComplienceActivity({
      act,
      c_Requirement,
      c_status,
      due_Date,
      start_Date,
      action_Plan,
      m_Frequency,
      r_User,
      evidences
    });

        await activity.save()

        res.status(201).json({
            success:true,
            message:"Complience Activity successfully Created",
            data:activity
        })

    }catch(error){
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}






// UPDATE a compliance activity by ID
export const updateComplienceActivity = async (req, res) => {
  try {
    const { id } = req.params; // make sure the route uses /:id

    console.log("req.body:", req.body);
console.log("req.files:", req.files);


     const {
      act,
      c_Requirement,
      c_status,
      due_Date,
      start_Date,
      action_Plan,
      m_Frequency
    } = req.body;

    const updateData = {
      act,
      c_Requirement,
      c_status,
      due_Date,
      start_Date,
      action_Plan,
      m_Frequency
    };



    let newEvidences = [];
    if (req.files && req.files.length > 0) {
      newEvidences = req.files.map(file => ({
        filename: file.originalname,
        filePath: `/uploads/${file.filename}`,
        fileType: file.mimetype,
        uploadAt: new Date(),
        deleted: false
      }));
    }


    const updatedActivity = await ComplienceActivity.findByIdAndUpdate(
      id,
    {
        $set: updateData,
        ...(newEvidences.length > 0 && {
          $push: { evidences: { $each: newEvidences } }
        })
      },
      { new: true, runValidators: true }  
    );

    if (!updatedActivity) {
      return res.status(404).json({
        success: false,
        message: "Compliance activity not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Compliance activity updated successfully",
      data: updatedActivity,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update compliance activity",
      error: error.message,
    });
  }
};



// SOFT DELETE a compliance activity by ID
export const deleteComplienceActivity = async (req, res) => {
  try {
    const { id } = req.params;
    const activity = await ComplienceActivity.findByIdAndUpdate(
      id,
      { deleted: true },
      { new: true }
    );

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Compliance activity not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Compliance activity deleted successfully",
      data: activity,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete compliance activity",
      error: error.message,
    });
  }
};

// GET all compliance activities (excluding deleted)
export const getAllComplienceActivity = async (req,res)=>{
  try{
    const activities = await ComplienceActivity.find({
      deleted:false
    }).populate("r_User", "name email role")

    res.status(200).json({
      success:true,
      data:activities
    });
  }catch(error){
    res.status(500).json({
      success: false,
      message: "Failed to fetch your compliance activities",
      error: error.message,
    });
  }
}

// GET all compliance activities for logged-in user (excluding deleted)
export const getMyComplienceActivities = async (req, res) => {
  try {
    const userId = req.user.id; // logged-in user's ID

    const activities = await ComplienceActivity.find({
      deleted: false,
      r_User: userId
    }).populate("r_User", "name email "); // include user info if needed

    res.status(200).json({
      success: true,
      data: activities,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch your compliance activities",
      error: error.message,
    });
  }
};

export const getCountWithStatus = async(req,res) =>{
  try {
    const userId = req.user.id;
console.log(userId)
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: 'Invalid user ID' });
    }

    const counts = await ComplienceActivity.aggregate([
      { $match: { r_User: new mongoose.Types.ObjectId(userId), deleted: false } },
      { $group: { _id: "$c_status", count: { $sum: 1 } } }
    ]);

    // Convert aggregation result to a nicer object
    const result = counts.reduce((acc, item) => {
      acc[item._id] = item.count;
      return acc;
    }, {});

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

export const excelImport = async(req,res)=>{
try{
  if(!req.file){
    return res.status(400).json({success:false, meassage:"No file Uploaded"})
  }

  const workbook = xlsx.read(req.file.buffer, {type:"buffer"});
  console.log('What is the workbook:',req.file)
  const sheetName = workbook.SheetNames[0];
  const workSheet = workbook.Sheets[sheetName];
  const jsonData = xlsx.utils.sheet_to_json(workSheet);

  const activities = jsonData.map((row) => ({
      act: row.Act_Rule,
      c_Requirement: row.c_Requirement,
      c_status: row.c_status,
      due_Date: row.due_Date ? new Date(row.due_Date) : undefined,
      start_Date: row.start_Date ? new Date(row.start_Date) : undefined,
      action_Plan: row.action_Plan,
      m_Frequency: row.m_Frequency,
      r_User: req.user._id, // ✅ get user from auth middleware
      evidences: row.evidences ? JSON.parse(row.evidences) : []
    }));

    const savedActivity = await ComplienceActivity.insertMany(activities)

    return res.status(201).json({ success: true, data: savedActivity });

}catch(error){
  console.error("Error importing Excel:", error);
    return res.status(500).json({ success: false, message: error.message });
}
}