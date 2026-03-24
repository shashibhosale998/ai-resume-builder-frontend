import React from 'react';

function MinimalTemplate({ data }) {
    return (
        <div className="bg-white w-full max-w-3xl mx-auto p-10 shadow-lg" style={{fontFamily: 'Helvetica, sans-serif'}}>

            {/* Header */}
            <div className="flex justify-between items-start border-l-4 border-green-500 pl-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">{data.fullName}</h1>
                    <p className="text-green-600 font-medium mt-1">{data.jobRole}</p>
                </div>
                <div className="text-right text-xs text-gray-500 space-y-1">
                    {data.email && <p>{data.email}</p>}
                    {data.phone && <p>{data.phone}</p>}
                    {data.location && <p>{data.location}</p>}
                    {data.linkedIn && <p>{data.linkedIn}</p>}
                    {data.github && <p>{data.github}</p>}
                </div>
            </div>

            {/* Summary */}
            {data.summary && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold text-green-600 uppercase tracking-widest mb-2">
                        Summary
                    </h2>
                    <p className="text-gray-700 text-sm leading-relaxed">{data.summary}</p>
                </div>
            )}

            {/* Skills */}
            {data.skills && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold text-green-600 uppercase tracking-widest mb-2">
                        Skills
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.split(',').map((skill, i) => (
                            <span key={i} className="border border-green-300 text-gray-700 text-xs px-3 py-1 rounded-full">
                                {skill.trim()}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Experience */}
            {data.experience && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold text-green-600 uppercase tracking-widest mb-2">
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

            {/* Education */}
            {data.education && (
                <div>
                    <h2 className="text-xs font-bold text-green-600 uppercase tracking-widest mb-2">
                        Education
                    </h2>
                    <p className="text-gray-700 text-sm whitespace-pre-line">{data.education}</p>
                </div>
            )}
        </div>
    );
}

export default MinimalTemplate;