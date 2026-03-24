import React from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white border-b border-gray-200 px-8 py-4 sticky top-0 z-50">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">📄</span>
                        <span className="text-xl font-bold text-gray-900">
                            Resume<span className="text-purple-600">AI</span>
                        </span>
                    </div>
                    <button
                        onClick={() => navigate('/form')}
                        className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-all"
                    >
                        Build My Resume
                    </button>
                </div>
            </nav>

            {/* Hero */}
            <div className="max-w-6xl mx-auto px-4 pt-20 pb-16 text-center">
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                    Build Your
                    <span className="text-purple-600"> AI-Powered</span>
                    <br />Resume in Seconds
                </h1>
                <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
                    Fill in your details, let AI generate professional content,
                    choose from 4 beautiful templates and download your resume instantly!
                </p>
                <button
                    onClick={() => navigate('/form')}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-10 py-4 rounded-xl text-lg transition-all shadow-lg shadow-purple-200"
                >
                    🚀 Build My Resume Free
                </button>
                <p className="text-gray-400 text-sm mt-3">
                    No signup required. 100% Free.
                </p>
            </div>

            {/* Steps */}
            <div className="max-w-6xl mx-auto px-4 pb-16">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
                    How It Works
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { step: '01', icon: '📝', title: 'Fill Details', desc: 'Enter your name, role, skills and experience' },
                        { step: '02', icon: '🤖', title: 'AI Generates', desc: 'Groq AI writes professional resume content' },
                        { step: '03', icon: '🎨', title: 'Choose Template', desc: 'Pick from 4 beautiful resume templates' },
                        { step: '04', icon: '📥', title: 'Download PDF', desc: 'Download your resume instantly as PDF' }
                    ].map(({ step, icon, title, desc }) => (
                        <div key={step} className="text-center bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">{icon}</span>
                            </div>
                            <p className="text-purple-600 font-bold text-sm mb-1">STEP {step}</p>
                            <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                            <p className="text-gray-500 text-sm">{desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Templates Preview */}
            <div className="bg-white py-16">
                <div className="max-w-6xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        4 Professional Templates
                    </h2>
                    <p className="text-gray-500 mb-10">Choose the perfect style for your career</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { name: 'Classic', color: 'bg-gray-100', border: 'border-gray-300' },
                            { name: 'Modern', color: 'bg-purple-100', border: 'border-purple-300' },
                            { name: 'Professional', color: 'bg-blue-100', border: 'border-blue-300' },
                            { name: 'Minimal', color: 'bg-green-100', border: 'border-green-300' }
                        ].map(({ name, color, border }) => (
                            <div key={name} className={`${color} border-2 ${border} rounded-xl p-8 text-center`}>
                                <p className="font-bold text-gray-700">{name}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="border-t border-gray-200 bg-white px-8 py-6 text-center">
                <p className="text-gray-400 text-sm">
                    © 2026 ResumeAI • Built with React + Spring Boot + Groq AI
                </p>
            </footer>
        </div>
    );
}

export default HomePage;