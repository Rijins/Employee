
import React from 'react'
import { ClipboardList } from 'lucide-react'

export default function EmployeeFooter() {
    return (
        <footer className="mt-auto border-t border-slate-200 bg-white">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-7 sm:flex-row sm:px-8 lg:px-10">

                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                        <ClipboardList size={20} />
                    </div>
                    <span className="text-lg font-extrabold text-slate-800">
                        Task<span className="text-indigo-600">Flow.</span>
                    </span>
                </div>

                <p className="text-center text-sm text-slate-500">
                    © 2026 TaskFlow. All rights reserved.
                </p>

                <p className="text-sm font-medium text-slate-400">
                    Employee Workspace
                </p>

            </div>
        </footer>
    )
}
