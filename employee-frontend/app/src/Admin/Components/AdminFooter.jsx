
import React from 'react'
import { ClipboardList, ShieldCheck } from 'lucide-react'

export default function AdminFooter() {

    return (
        <footer className="mt-auto border-t border-slate-200 bg-white">

            <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-4 px-4 py-7 sm:flex-row sm:px-6 lg:px-10">

                <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                        <ClipboardList size={21} />
                    </div>

                    <div>
                        <h2 className="text-lg font-extrabold text-slate-800">
                            Task<span className="text-indigo-600">Flow.</span>
                        </h2>
                        <p className="text-xs text-slate-400">
                            Task Management System
                        </p>
                    </div>

                </div>

                <p className="text-center text-sm text-slate-500">
                    © 2026 TaskFlow. All rights reserved.
                </p>

                <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
                    <ShieldCheck size={17} className="text-indigo-500" />
                    Admin Workspace
                </div>

            </div>

        </footer>
    )
}
