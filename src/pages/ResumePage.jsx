import React, { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ClassicTemplate from '../components/templates/ClassicTemplate';
import ModernTemplate from '../components/templates/ModernTemplate';
import ProfessionalTemplate from '../components/templates/ProfessionalTemplate';
import MinimalTemplate from '../components/templates/MinimalTemplate';

function ResumePage() {
    const location = useLocation();
    const navigate = useNavigate();
    const resumeData = location.state;
    const resumeRef = useRef();
    const [selectedTemplate, setSelectedTemplate] = useState('classic');

    const templates = [
        { id: 'classic', name: '📄 Classic', color: 'bg-gray-100 border-gray-400 text-gray-700' },
        { id: 'modern', name: '🎨 Modern', color: 'bg-purple-100 border-purple-400 text-purple-700' },
        { id: 'professional', name: '💼 Professional', color: 'bg-blue-100 border-blue-400 text-blue-700' },
        { id: 'minimal', name: '🌿 Minimal', color: 'bg-green-100 border-green-400 text-green-700' }
    ];

    const handleDownload = async () => {
        const html2pdf = (await import('html2pdf.js')).default;
        const element = resumeRef.current;
        const opt = {
            margin: 0,
            filename: `${resumeData.fullName}_Resume.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    };

    const renderTemplate = () => {
        switch (selectedTemplate) {
            case 'classic': return <ClassicTemplate data={resumeData} />;
            case 'modern': return <ModernTemplate data={resumeData} />;
            case 'professional': return <ProfessionalTemplate data={resumeData} />;
            case 'minimal': return <MinimalTemplate data={resumeData} />;
            default: return <ClassicTemplate data={resumeData} />;
        }
    };

    if (!resumeData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>No resume data! <button onClick={() => navigate('/')} className="text-purple-600">Go Home</button></p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Top Bar */}
            <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-50">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <button
                        onClick={() => navigate('/form')}
                        className="text-gray-500 hover:text-gray-900 text-sm font-medium"
                    >
                        ← Edit
                    </button>
                    <h1 className="font-bold text-gray-900 text-sm md:text-base">
                        Your Resume is Ready! 🎉
                    </h1>
                    <button
                        onClick={handleDownload}
                        className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2 rounded-xl transition-all text-sm"
                    >
                        📥 Download
                    </button>
                </div>
            </div>

            {/* Template Selector — Horizontal on mobile */}
            <div className="bg-white border-b border-gray-200 px-4 py-3">
                <p className="text-xs text-gray-500 font-medium mb-2 text-center">
                    Choose Template
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1 justify-center">
                    {templates.map(({ id, name, color }) => (
                        <button
                            key={id}
                            onClick={() => setSelectedTemplate(id)}
                            className={`flex-shrink-0 py-2 px-4 rounded-xl border-2 font-medium text-xs transition-all whitespace-nowrap ${
                                selectedTemplate === id
                                    ? color + ' shadow-md'
                                    : 'bg-white border-gray-200 text-gray-600'
                            }`}
                        >
                            {name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Resume Preview */}
            <div className="max-w-4xl mx-auto px-2 py-6">

                {/* Download button above resume on mobile */}
                <div className="flex justify-center mb-4">
                    <button
                        onClick={handleDownload}
                        className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-lg shadow-purple-200"
                    >
                        📥 Download PDF
                    </button>
                </div>

                {/* Resume - scrollable on mobile */}
                <div className="overflow-x-auto">
                    <div
                        ref={resumeRef}
                        className="min-w-[600px] md:min-w-0"
                    >
                        {renderTemplate()}
                    </div>
                </div>

                {/* Download button below resume */}
                <div className="flex justify-center mt-6">
                    <button
                        onClick={handleDownload}
                        className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-lg shadow-purple-200"
                    >
                        📥 Download PDF
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ResumePage;