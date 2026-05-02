import React from 'react'

const getStatusStyles = (status) => {
    switch (status) {
        case 'open': return { bg: 'bg-[#bbf7d0]', text: 'text-[#166534]', dot: 'bg-[#16a34a]', label: 'Open' };
        case 'in_progress': return { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500', label: 'In Progress' };
        case 'resolved': return { bg: 'bg-purple-100', text: 'text-purple-700', dot: 'bg-purple-500', label: 'Resolved' };
        case 'closed': return { bg: 'bg-gray-100', text: 'text-gray-700', dot: 'bg-gray-500', label: 'Closed' };
        default: return { bg: 'bg-gray-100', text: 'text-gray-700', dot: 'bg-gray-500', label: status };
    }
}

const getPriorityColor = (priority) => {
    switch (priority) {
        case 'critical': return 'text-[#ef4444]'; // red-500
        case 'high': return 'text-[#f97316]'; // orange-500
        case 'medium': return 'text-[#eab308]'; // yellow-500
        case 'low': return 'text-[#22c55e]'; // green-500
        default: return 'text-[#64748b]';
    }
}

const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
}

function Tickets({ tickets, onTicketClick }) {
    if (!tickets || tickets.length === 0) {
        return (
            <div className="p-8 text-center text-slate-500">
                No tickets found.
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
            {tickets.map((ticket) => {
                const statusStyles = getStatusStyles(ticket.status);

                return (
                    <div 
                        key={ticket.id} 
                        onClick={() => onTicketClick && onTicketClick(ticket)}
                        className="bg-white rounded-md p-5 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 w-full flex flex-col justify-between cursor-pointer hover:shadow-md transition-shadow hover:border-blue-200"
                    >
                        <div>
                            <div className="flex justify-between items-start mb-3">
                                <h2 className="text-[18px] font-semibold text-[#1e293b] pr-2 leading-tight">{ticket.title}</h2>
                                <div className={`flex items-center gap-2 ${statusStyles.bg} ${statusStyles.text} px-3 py-1 rounded-full text-[13px] font-medium whitespace-nowrap`}>
                                    <div className={`w-2 h-2 rounded-full ${statusStyles.dot}`}></div>
                                    {statusStyles.label}
                                </div>
                            </div>

                            <p className="text-[#64748b] text-[15px] mb-5 leading-relaxed">
                                {ticket.description}
                            </p>
                        </div>

                        <div className="flex justify-between items-center text-[13px]">
                            <div className="flex items-center gap-2">
                                <span className="text-[#64748b]">#{ticket.id.split('-')[1]}</span>
                                <span className={`${getPriorityColor(ticket.priority)} font-medium uppercase tracking-wide`}>
                                    {ticket.priority}
                                </span>
                            </div>

                            <div className="flex items-center gap-2 text-[#64748b]">
                                <span className="truncate max-w-[100px]">{ticket.customer}</span>
                                <div className="flex items-center gap-1.5">
                                    <i className="fa-regular fa-calendar text-[14px]"></i>
                                    <span className="px-1 text-[#64748b] bg-[#eff6ff]">{formatDate(ticket.createdAt)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default Tickets