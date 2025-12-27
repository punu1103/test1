import { useState , useEffect } from "react";
import Navbar from "./Header";
import StatsBar from "./StatsBar";
import Toolbar from "./Toolbar";
import RecordsTable from "./RecordsTable";
import EditModal from "./EditModal";
import { useDispatch,useSelector } from "react-redux";
import { logout } from "../controller/authSlice";
import { useNavigate } from "react-router-dom";
import { createComplienceAct,getComplienceAct,deleteComplienceAct,updateComplienceAct, getCountWithStatus } from "../api/complienceApi";

const getEmptyForm = () => ({
  act: "",
  c_Requirement: "",
 c_status: "Pending",
 evidences: [],
  due_Date: undefined,
  start_Date:"",
  action_Plan: "",
  m_Frequency: "",

});

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [deletedFiles, setDeletedFiles] = useState([]);

  const removeFile = (index) => {
  const list = [...(formData.evidences || [])];
  const ev = list[index];

  // If file exists in database, mark it for deletion
  if (ev?._id) {
    setDeletedFiles(prev => [...prev, ev._id]);
  }

  // Revoke preview URL if exists
  if (ev?.previewUrl) URL.revokeObjectURL(ev.previewUrl);

  // Remove from local evidences array
  list.splice(index, 1);
  onChange({ ...formData, evidences: list });
};


  useEffect(()=>{
    dispatch(getComplienceAct())
  },[dispatch])

  useEffect(()=>{
    dispatch(getCountWithStatus())
  },[dispatch])

  const {cList,loading,error,count} = useSelector((state)=> state.complienceAct)

  console.log("What is the act list:", count)
  const calculateDueDate = (start_Date, c_Frequency) => {
  if (!start_Date) return undefined;

  const date = new Date(start_Date);

  switch (c_Frequency) {
    case "Daily":
      date.setDate(date.getDate() + 1);
      break;

    case "Monthly":
      date.setMonth(date.getMonth() + 1);
      break;

    case "Quarterly":
      date.setMonth(date.getMonth() + 3);
      break;

    case "Annual":
      date.setFullYear(date.getFullYear() + 1);
      break;

    case "Bi-Annual":
      date.setFullYear(date.getFullYear() + 2);
      break;

    default:
      return undefined;
  }

  return date.toISOString().split("T")[0]; // yyyy-mm-dd
};


  const user = (()=>{
    const storedUser = localStorage.getItem("User");
    return storedUser ? JSON.parse(storedUser) : null;
  })()

  const [searchTerm, setSearchTerm] = useState("");
  const [records, setRecords] = useState([]);

useEffect(() => {
  if (cList?.data) {
    setRecords(Array.isArray(cList.data) ? cList.data : []);
  }
}, [cList]);
  // 🔹 Modal state (Add Row)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(getEmptyForm());

  const userName = (() => {
    const user = localStorage.getItem("User");
    return user ? JSON.parse(user).name : null;
  })();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  // 🔹 Open Add Row modal
  const openAddModal = () => {
    setFormData(getEmptyForm());
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData(getEmptyForm());
  };

  // 🔹 Save new record

  const handleAddSave = async (e) => {
  e.preventDefault();

  if (!user) {
    console.error("User Not found");
    return;
  }

  const dueDate = calculateDueDate(formData.start_Date, formData.m_Frequency);

  // Create FormData
  const formDataToSend = new FormData();

  // Append all fields
  formDataToSend.append('act', formData.act);
  formDataToSend.append('c_Requirement', formData.c_Requirement);
  formDataToSend.append('c_status', formData.c_status);
  formDataToSend.append('start_Date', formData.start_Date);
  formDataToSend.append('due_Date', dueDate);
  formDataToSend.append('action_Plan', formData.action_Plan);
  formDataToSend.append('m_Frequency', formData.m_Frequency);
  formDataToSend.append('r_User', user.id);

  // Append all evidences (files)
  (formData.evidences || []).forEach(ev => {
    formDataToSend.append('files', ev.file); // Must match multer field name
  });

  console.log("FormData ready to send:", formDataToSend);

  // Dispatch create API
  await dispatch(createComplienceAct(formDataToSend));

  // Refresh list and close modal
  await dispatch(getComplienceAct());
  closeModal();
};




//   const handleAddSave = async(e) => {
//     e.preventDefault()

//     if(!user){
//       console.error("User Not found")
//     }
// const dueDate = calculateDueDate(
//     formData.start_Date,
//     formData.m_Frequency
//   );


//     const payload = {
//       ...formData,
//        due_Date: dueDate, 
//       r_User:user.id
//     }
//     console.log("Form Data:", payload);
//     await dispatch(createComplienceAct(payload))
    
//     await dispatch(getComplienceAct());
//     closeModal();
//   };

  // 🔹 Edit existing record (from RecordsTable)

const handleEdit = async (updatedItem) => {
  const due_Date = calculateDueDate(updatedItem.start_Date, updatedItem.m_Frequency);

  const formData = new FormData();

  // Append simple fields
  formData.append('act', updatedItem.act);
  formData.append('c_Requirement', updatedItem.c_Requirement);
  formData.append('c_status', updatedItem.c_status);
  formData.append('due_Date', new Date(due_Date).toISOString());
  formData.append('start_Date', new Date(updatedItem.start_Date).toISOString());
  formData.append('action_Plan', updatedItem.action_Plan);
  formData.append('m_Frequency', updatedItem.m_Frequency);
  formData.append('deleted', updatedItem.deleted);

  // r_User is just an ID string
  if (updatedItem.r_User) {
    formData.append('r_User', updatedItem.r_User); 
  }

  // Append files properly
  if (updatedItem.evidences && updatedItem.evidences.length > 0) {
    updatedItem.evidences.forEach((item) => {
      // Use the actual File object
      formData.append('files', item.file);
    });
  }

  // Dispatch the update thunk
  await dispatch(updateComplienceAct({
    id: updatedItem._id,
    data: formData
  }));

  // Refresh the list
  await dispatch(getComplienceAct());
};




  //  const handleEdit = async(updatedItem) => {
  //    const due_Date = calculateDueDate(updatedItem.start_Date, updatedItem.m_Frequency)
  //  const payload = { ...updatedItem, due_Date }
  //  await dispatch(updateComplienceAct({
  //    id:updatedItem._id,
  //    data:payload}))
  //    console.log("Updated items:", payload)
  //     await dispatch(getComplienceAct());
  //    //setRecords((prev) =>
  //    //  prev.map((item) =>
  //    //    item.id === updatedItem.id ? updatedItem : item
  //    //  )
  //    //);
  //  };

  // 🔹 Delete record (optional)
 const handleDelete = async (item) => {
  try {
    // Call the API to delete
    const resultAction = await dispatch(deleteComplienceAct(item._id));

    if (deleteComplienceAct.fulfilled.match(resultAction)) {
      // ✅ If API succeeded, remove from local state
      await dispatch(getComplienceAct());
      console.log("Deleted successfully:", item._id);
    } else {
      console.error("Delete failed:", resultAction.payload);
    }
  } catch (error) {
    console.error("Failed to delete:", error);
  }
};


  // 🔍 Search filter
  const filteredRecords = records.filter((r) =>
    r.c_Requirement.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Navbar onLogout={handleLogout} currentUser={userName} />

      <div className="container max-w-8xl mx-auto px-4 mt-6">
        <StatsBar currentUser={userName} stats={count} />

        <Toolbar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onAdd={openAddModal}
        />

        <RecordsTable
          data={filteredRecords}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* ✅ ADD ROW MODAL */}
      <EditModal
        isOpen={isModalOpen}
        formData={formData}
        onChange={setFormData}
        onClose={closeModal}
        onSave={handleAddSave}
        calculateDueDate={calculateDueDate}
      />
    </>
  );
};

export default Home;
