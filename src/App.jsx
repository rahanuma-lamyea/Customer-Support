import { useEffect, useState, Suspense } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css'
import Banner from './Components/Navbar/Banner'
import Navbar from './Components/Navbar/Navbar'
import Tickets from './Components/Navbar/Tickets'
import TaskStatus from './Components/Sidebar/TaskStatus'
import ResolvedTask from './Components/Sidebar/ResolvedTask'
import Footer from './Components/Footer/Footer'

const fetchTickets = async () => {
  const res = await fetch('tickets.json')
  return res.json();
}

function App() {
  const [customerTickets, setCustomerTickets] = useState([]);
  const [activeTasks, setActiveTasks] = useState([]);
  const [resolvedTasks, setResolvedTasks] = useState([]);

  useEffect(() => {
    fetchTickets().then(data => {
      if (data && data.length > 0) {
        setCustomerTickets(data);
        setActiveTasks([]);
        setResolvedTasks([]);
      }
    });
  }, []);

  const handleTicketClick = (ticket) => {
    // Prevent adding if already active or resolved
    if (activeTasks.some(t => t.id === ticket.id) || resolvedTasks.some(t => t.id === ticket.id)) {
        toast.warning('This task is already in progress or resolved!', { autoClose: 2000 });
        return;
    }
    setActiveTasks(prev => [...prev, ticket]);
    toast.info('Task moved to In-Progress', {
        position: "top-right",
        autoClose: 2000,
        theme: "light",
    });
  };

  const handleCompleteTask = (task) => {
    // 1. Show notification
    toast.success('Task completed successfully!', {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
    });
    
    // 2. Remove from Task Status
    setActiveTasks(prev => prev.filter(t => t.id !== task.id));
    
    // 3. Add to Resolved List
    setResolvedTasks(prev => [...prev, task]);
    
    // 4. Remove from Customer Tickets list
    setCustomerTickets(prev => prev.filter(t => t.id !== task.id));
  };

    return (
    <div className="bg-gray-50 min-h-screen font-sans flex flex-col">
      <Navbar></Navbar>
      <div className="max-w-7xl mx-auto px-4 flex-grow mb-10 w-full">
        <Banner inProgress={activeTasks.length} resolved={resolvedTasks.length}></Banner>
        
        <div className="flex flex-col lg:flex-row gap-6">
            <div className="w-full lg:w-2/3 xl:w-3/4">
                <h2 className="text-[22px] font-bold text-slate-700 mb-4 px-2">Customer Tickets</h2>
                <Tickets tickets={customerTickets} onTicketClick={handleTicketClick}></Tickets>
            </div>
            <div className="w-full lg:w-1/3 xl:w-1/4 flex flex-col gap-8">
                <TaskStatus tasks={activeTasks} onComplete={handleCompleteTask}></TaskStatus>
                <ResolvedTask tasks={resolvedTasks}></ResolvedTask>
            </div>
        </div>
      </div>
      <Footer></Footer>
      <ToastContainer />
    </div>
  )
}

export default App
