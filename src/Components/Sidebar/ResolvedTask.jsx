import React from 'react'

function ResolvedTask({ tasks }) {
    return (
        <div>
            <h2 className="text-xl font-bold text-slate-700 mb-4 px-2">Resolved Task</h2>
            <div className="flex flex-col gap-3">
                {(!tasks || tasks.length === 0) ? (
                    <div className="bg-white/50 rounded-lg p-4 text-center text-slate-400 text-sm">
                        No resolved tasks yet.
                    </div>
                ) : (
                    tasks.map(task => (
                        <div key={task.id} className="bg-[#eef2ff] rounded-md px-4 py-3 border border-indigo-50">
                            <h3 className="text-[15px] font-medium text-slate-700">{task.title}</h3>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default ResolvedTask
