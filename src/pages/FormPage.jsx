import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateResume } from '../services/api';

function FormPage() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [skillInput, setSkillInput] = useState('');
    const [customRole, setCustomRole] = useState('');
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        location: '',
        jobRole: '',
        experienceLevel: 'Fresher',
        skills: [],
        experience: '',
        education: '',
        linkedIn: '',
        github: ''
    });

    const roles = [
        'Java Developer', 'React Developer', 'Spring Boot Developer',
        'Full Stack Developer', 'Python Developer', 'Node.js Developer',
        'Data Analyst', 'Data Scientist', 'DevOps Engineer',
        'Android Developer', 'iOS Developer', 'UI/UX Designer'
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const addSkill = () => {
        if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
            setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
            setSkillInput('');
        }
    };

    const removeSkill = (skill) => {
        setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
    };

    const handleSubmit = async () => {
        const finalRole = formData.jobRole === 'Other (Custom Role)'
            ? customRole : formData.jobRole;

        if (!formData.fullName || !formData.email || !finalRole) {
            alert('Please fill Name, Email and Job Role!');
            return;
        }
        if (formData.skills.length === 0) {
            alert('Please add at least one skill!');
            return;
        }
        setLoading(true);
        try {
            const response = await generateResume({
                ...formData,
                jobRole: finalRole
            });
            navigate('/resume', { state: response });
        } catch (error) {
            alert('Something went wrong! Please try again.');
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">
            {/* Header */}
            <div className="max-w-2xl mx-auto mb-8">
                <button
                    onClick={() => navigate('/')}
                    className="text-gray-500 hover:text-gray-900 mb-4 flex items-center gap-2 text-sm"
                >
                    ← Back to Home
                </button>
                <h1 className="text-3xl font-bold text-gray-900">Build Your Resume</h1>
                <p className="text-gray-500 mt-1">Fill in your details and AI will do the rest!</p>
            </div>

            <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 border border-gray-200 shadow-xl">

                {/* Personal Info */}
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    👤 Personal Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="text-gray-700 text-sm font-medium mb-1 block">Full Name *</label>
                        <input
                            type="text"
                            name="fullName"
                            placeholder="John Doe"
                            onChange={handleChange}
                            className="w-full bg-gray-50 text-gray-900 rounded-xl px-4 py-3 border border-gray-200 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                        />
                    </div>
                    <div>
                        <label className="text-gray-700 text-sm font-medium mb-1 block">Email *</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="john@gmail.com"
                            onChange={handleChange}
                            className="w-full bg-gray-50 text-gray-900 rounded-xl px-4 py-3 border border-gray-200 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                        />
                    </div>
                    <div>
                        <label className="text-gray-700 text-sm font-medium mb-1 block">Phone</label>
                        <input
                            type="text"
                            name="phone"
                            placeholder="9876543210"
                            onChange={handleChange}
                            className="w-full bg-gray-50 text-gray-900 rounded-xl px-4 py-3 border border-gray-200 focus:outline-none focus:border-purple-400 transition-all"
                        />
                    </div>
                    <div>
                        <label className="text-gray-700 text-sm font-medium mb-1 block">Location</label>
                        <input
                            type="text"
                            name="location"
                            placeholder="Pune, Maharashtra"
                            onChange={handleChange}
                            className="w-full bg-gray-50 text-gray-900 rounded-xl px-4 py-3 border border-gray-200 focus:outline-none focus:border-purple-400 transition-all"
                        />
                    </div>
                    <div>
                        <label className="text-gray-700 text-sm font-medium mb-1 block">LinkedIn</label>
                        <input
                            type="text"
                            name="linkedIn"
                            placeholder="linkedin.com/in/johndoe"
                            onChange={handleChange}
                            className="w-full bg-gray-50 text-gray-900 rounded-xl px-4 py-3 border border-gray-200 focus:outline-none focus:border-purple-400 transition-all"
                        />
                    </div>
                    <div>
                        <label className="text-gray-700 text-sm font-medium mb-1 block">GitHub</label>
                        <input
                            type="text"
                            name="github"
                            placeholder="github.com/johndoe"
                            onChange={handleChange}
                            className="w-full bg-gray-50 text-gray-900 rounded-xl px-4 py-3 border border-gray-200 focus:outline-none focus:border-purple-400 transition-all"
                        />
                    </div>
                </div>

                {/* Job Details */}
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    💼 Job Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="text-gray-700 text-sm font-medium mb-1 block">Job Role *</label>
                        <select
                            name="jobRole"
                            onChange={handleChange}
                            className="w-full bg-gray-50 text-gray-900 rounded-xl px-4 py-3 border border-gray-200 focus:outline-none focus:border-purple-400 transition-all"
                        >
                            <option value="">Select Role</option>
                            {roles.map(role => (
                                <option key={role} value={role}>{role}</option>
                            ))}
                            <option value="Other (Custom Role)">✏️ Other (Custom Role)</option>
                        </select>

                        {/* Custom Role Input */}
                        {formData.jobRole === 'Other (Custom Role)' && (
                            <input
                                type="text"
                                value={customRole}
                                onChange={(e) => setCustomRole(e.target.value)}
                                placeholder="e.g. Blockchain Developer..."
                                className="w-full mt-2 bg-gray-50 text-gray-900 rounded-xl px-4 py-3 border border-purple-300 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                            />
                        )}
                    </div>
                    <div>
                        <label className="text-gray-700 text-sm font-medium mb-1 block">Experience Level</label>
                        <select
                            name="experienceLevel"
                            onChange={handleChange}
                            className="w-full bg-gray-50 text-gray-900 rounded-xl px-4 py-3 border border-gray-200 focus:outline-none focus:border-purple-400 transition-all"
                        >
                            <option value="Fresher">Fresher</option>
                            <option value="1-2 years">1-2 years</option>
                            <option value="3-5 years">3-5 years</option>
                            <option value="5+ years">5+ years</option>
                        </select>
                    </div>
                </div>

                {/* Skills */}
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    🛠️ Skills *
                </h2>
                <div className="flex gap-2 mb-3">
                    <input
                        type="text"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                        placeholder="Type skill and press Enter or Add"
                        className="flex-1 bg-gray-50 text-gray-900 rounded-xl px-4 py-3 border border-gray-200 focus:outline-none focus:border-purple-400 transition-all"
                    />
                    <button
                        onClick={addSkill}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-xl font-medium transition-all"
                    >
                        Add
                    </button>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                    {formData.skills.map(skill => (
                        <span
                            key={skill}
                            className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1"
                        >
                            {skill}
                            <button onClick={() => removeSkill(skill)} className="hover:text-red-500 ml-1">×</button>
                        </span>
                    ))}
                </div>

                {/* Experience */}
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    💡 Experience
                </h2>
                <textarea
                    name="experience"
                    onChange={handleChange}
                    placeholder="Describe your work experience or projects (AI will enhance this)..."
                    rows={4}
                    className="w-full bg-gray-50 text-gray-900 rounded-xl px-4 py-3 border border-gray-200 focus:outline-none focus:border-purple-400 resize-none mb-6 transition-all"
                />

                {/* Education */}
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    🎓 Education
                </h2>
                <textarea
                    name="education"
                    onChange={handleChange}
                    placeholder="e.g. B.E. Computer Engineering, Pune University, 2024"
                    rows={3}
                    className="w-full bg-gray-50 text-gray-900 rounded-xl px-4 py-3 border border-gray-200 focus:outline-none focus:border-purple-400 resize-none mb-6 transition-all"
                />

                {/* Submit */}
                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl transition-all text-lg shadow-lg shadow-purple-200 disabled:opacity-50"
                >
                    {loading ? '⏳ AI is generating your resume...' : '🤖 Generate My Resume'}
                </button>
            </div>
        </div>
    );
}

export default FormPage;