import React from 'react';

function ModernTemplate({ data }) {
    return (
        <div className="bg-white w-full max-w-3xl mx-auto shadow-lg flex" style={{fontFamily: 'Arial, sans-serif', minHeight: '297mm'}}>

            {/* Left Sidebar */}
            <div className="w-1/3 bg-purple-700 text-white p-6">
                <div className="mb-8 text-center">
                    <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3 text-3xl font-bold">
                        {data.fullName?.charAt(0)}
                    </div>
                    <h1 className="text-xl font-bold">{data.fullName}</h1>
                    <p className="text-purple-200 text-sm mt-1">{data.jobRole}</p>
                </div>

                {/* Contact */}
                <div className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-purple-200 mb-3 border-b border-purple-500 pb-1">
                        Contact
                    </h2>
                    <div className="space-y-2 text-xs text-purple-100">
                        {data.email && <p>📧 {data.email}</p>}
                        {data.phone && <p>📱 {data.phone}</p>}
                        {data.location && <p>📍 {data.location}</p>}
                        {data.linkedIn && <p>🔗 {data.linkedIn}</p>}
                        {data.github && <p>💻 {data.github}</p>}
                    </div>
                </div>

                {/* Skills */}
                {data.skills && (
                    <div className="mb-6">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-purple-200 mb-3 border-b border-purple-500 pb-1">
                            Skills
                        </h2>
                        <div className="flex flex-wrap gap-1">
                            {data.skills.split(',').map((skill, i) => (
                                <span key={i} className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
                                    {skill.trim()}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Right Content */}
            <div className="flex-1 p-6">
                {/* Summary */}
                {data.summary && (
                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-purple-700 border-b-2 border-purple-200 pb-1 mb-3">
                            About Me
                        </h2>
                        <p className="text-gray-700 text-sm leading-relaxed">{data.summary}</p>
                    </div>
                )}

                {/* Experience */}
                {data.experience && (
                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-purple-700 border-b-2 border-purple-200 pb-1 mb-3">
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
                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-purple-700 border-b-2 border-purple-200 pb-1 mb-3">
                            Education
                        </h2>
                        <p className="text-gray-700 text-sm whitespace-pre-line">{data.education}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ModernTemplate;