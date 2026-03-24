import React from 'react';

function ClassicTemplate({ data }) {
    return (
        <div className="bg-white w-full max-w-3xl mx-auto p-10 shadow-lg" style={{fontFamily: 'Georgia, serif'}}>

            {/* Header */}
            <div className="text-center border-b-2 border-gray-800 pb-4 mb-6">
                <h1 className="text-3xl font-bold text-gray-900 uppercase tracking-widest">
                    {data.fullName}
                </h1>
                <p className="text-gray-600 mt-1">{data.jobRole}</p>
                <div className="flex justify-center flex-wrap gap-4 mt-2 text-sm text-gray-600">
                    {data.email && <span>📧 {data.email}</span>}
                    {data.phone && <span>📱 {data.phone}</span>}
                    {data.location && <span>📍 {data.location}</span>}
                    {data.linkedIn && <span>🔗 {data.linkedIn}</span>}
                    {data.github && <span>💻 {data.github}</span>}
                </div>
            </div>

            {/* Summary */}
            {data.summary && (
                <div className="mb-6">
                    <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-3">
                        Professional Summary
                    </h2>
                    <p className="text-gray-700 leading-relaxed text-sm">{data.summary}</p>
                </div>
            )}

            {/* Skills */}
            {data.skills && (
                <div className="mb-6">
                    <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-3">
                        Skills
                    </h2>
                    <p className="text-gray-700 text-sm">{data.skills}</p>
                </div>
            )}

            {/* Experience */}
            {data.experience && (
                <div className="mb-6">
                    <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-3">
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
                    <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-3">
                        Education
                    </h2>
                    <p className="text-gray-700 text-sm whitespace-pre-line">{data.education}</p>
                </div>
            )}
        </div>
    );
}

export default ClassicTemplate;