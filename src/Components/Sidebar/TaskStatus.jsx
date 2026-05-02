import React from 'react'

function TaskStatus({ tasks, onComplete }) {
    if (!tasks || tasks.length === 0) return null;

    return (
        <div>
            <h2 className="text-xl font-bold text-slate-700 mb-4 px-2">Task Status</h2>
            <div className="flex flex-col gap-4">
                {tasks.map(task => (
                    <div key={task.id} className="bg-white rounded-lg p-5 shadow-sm border border-gray-100 flex flex-col gap-4">
                        <h3 className="text-[17px] font-semibold text-[#1e293b] leading-snug">{task.title}</h3>
                        <button 
                            onClick={() => onComplete(task)}
                            className="w-full bg-[#16a34a] hover:bg-[#15803d] text-white font-medium py-2.5 rounded-md transition-colors duration-200"
                        >
                            Complete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default TaskStatus
