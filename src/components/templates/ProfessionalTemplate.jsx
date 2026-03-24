import React from 'react';

function ProfessionalTemplate({ data }) {
    return (
        <div className="bg-white w-full max-w-3xl mx-auto shadow-lg" style={{fontFamily: 'Calibri, sans-serif'}}>

            {/* Dark Header */}
            <div className="bg-gray-900 text-white p-8">
                <h1 className="text-3xl font-bold tracking-wide">{data.fullName}</h1>
                <p className="text-blue-400 text-lg mt-1">{data.jobRole}</p>
                <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-300">
                    {data.email && <span>{data.email}</span>}
                    {data.phone && <span>{data.phone}</span>}
                    {data.location && <span>{data.location}</span>}
                    {data.linkedIn && <span>{data.linkedIn}</span>}
                    {data.github && <span>{data.github}</span>}
                </div>
            </div>

            <div className="p-8">
                {/* Two Column Layout */}
                <div className="grid grid-cols-3 gap-6">
                    {/* Left */}
                    <div className="col-span-1">
                        {data.skills && (
                            <div className="mb-6">
                                <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <span className="w-4 h-0.5 bg-blue-500 inline-block"></span>
                                    Skills
                                </h2>
                                <div className="space-y-1">
                                    {data.skills.split(',').map((skill, i) => (
                                        <div key={i} className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                                            <span className="text-gray-700 text-xs">{skill.trim()}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        {data.education && (
                            <div>
                                <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <span className="w-4 h-0.5 bg-blue-500 inline-block"></span>
                                    Education
                                </h2>
                                <p className="text-gray-700 text-xs whitespace-pre-line">{data.education}</p>
                            </div>
                        )}
                    </div>

                    {/* Right */}
                    <div className="col-span-2">
                        {data.summary && (
                            <div className="mb-6">
                                <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <span className="w-4 h-0.5 bg-blue-500 inline-block"></span>
                                    Summary
                                </h2>
                                <p className="text-gray-700 text-sm leading-relaxed">{data.summary}</p>
                            </div>
                        )}
                        {data.experience && (
                            <div>
                                <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <span className="w-4 h-0.5 bg-blue-500 inline-block"></span>
                                    Experience
                                </h2>
                               <div className="text-gray-700 text-sm leading-relaxed">
    {data.experience.split('\n').map((line, i) => (
        <p key={i} className="mb-1">
            {line.startsWith('*') ? '• ' + line.substring(1).trim() : line}
        </p>
    ))}
</div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProfessionalTemplate;