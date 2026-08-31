import React from "react";
import {
  inputClass,
  selectClass,
  sectionClass,
  labelClass,
  toggleBtnDisabledClass,
} from "../../data/profileConstants";

// =====================================================
// PERSONAL INFORMATION
// =====================================================

export const PersonalInfoSection = ({ formData, handleChange, isEditing }) => (
  <section className={sectionClass}>
    <h3 className="text-xl font-bold text-white">👤 Personal Information</h3>
    <p className="text-sm text-gray-500 mt-1 mb-6">Tell us a little about yourself.</p>

    <div className="grid sm:grid-cols-2 gap-5">
      <div>
        <label className={labelClass}>Full Name *</label>
        <input name="name" value={formData.name} onChange={handleChange} disabled={!isEditing} placeholder="Enter your full name" className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Email *</label>
        <input name="email" type="email" value={formData.email} onChange={handleChange} disabled={!isEditing} placeholder="Enter your email" className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Phone</label>
        <input name="phone" value={formData.phone} onChange={handleChange} disabled={!isEditing} placeholder="+91 xxxxx xxxxx" className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Location</label>
        <input name="location" value={formData.location} onChange={handleChange} disabled={!isEditing} placeholder="City, Country" className={inputClass} />
      </div>
    </div>

    <div className="mt-5">
      <label className={labelClass}>Bio</label>
      <textarea name="bio" value={formData.bio} onChange={handleChange} disabled={!isEditing} rows={4} placeholder="Tell us about yourself, your interests and what you are currently learning..." className={`${inputClass} resize-none`} />
    </div>
  </section>
);

// =====================================================
// EDUCATION
// =====================================================

export const EducationSection = ({ formData, handleNestedChange, isEditing }) => (
  <section className={sectionClass}>
    <h3 className="text-xl font-bold text-white">🎓 Education</h3>
    <p className="text-sm text-gray-500 mt-1 mb-6">Your educational background helps us understand your current level.</p>

    <div className="grid sm:grid-cols-2 gap-5">
      <div>
        <label className={labelClass}>Degree *</label>
        <select value={formData.education.degree} onChange={(e) => handleNestedChange("education", "degree", e.target.value)} disabled={!isEditing} className={selectClass}>
          <option value="">Select Degree</option>
          <option value="B.Tech">B.Tech</option>
          <option value="BCA">BCA</option>
          <option value="MCA">MCA</option>
          <option value="B.Sc">B.Sc</option>
          <option value="M.Sc">M.Sc</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label className={labelClass}>Branch / Specialization *</label>
        <input value={formData.education.branch} onChange={(e) => handleNestedChange("education", "branch", e.target.value)} disabled={!isEditing} placeholder="Computer Science / AI" className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>College / University</label>
        <input value={formData.education.college} onChange={(e) => handleNestedChange("education", "college", e.target.value)} disabled={!isEditing} placeholder="Enter college/university" className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Graduation Year</label>
        <select value={formData.education.graduationYear} onChange={(e) => handleNestedChange("education", "graduationYear", e.target.value)} disabled={!isEditing} className={selectClass}>
          <option value="">Select Year</option>
          {Array.from({ length: 10 }, (_, index) => 2024 + index).map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>
    </div>
  </section>
);

// =====================================================
// CAREER GOALS
// =====================================================

export const CareerSection = ({ formData, handleNestedChange, isEditing }) => (
  <section className={sectionClass}>
    <h3 className="text-xl font-bold text-white">🎯 Career Goals</h3>
    <p className="text-sm text-gray-500 mt-1 mb-6">This is one of the most important sections for AI roadmap generation.</p>

    <div className="grid sm:grid-cols-2 gap-5">
      <div>
        <label className={labelClass}>Target Role *</label>
        <input value={formData.career.targetRole} onChange={(e) => handleNestedChange("career", "targetRole", e.target.value)} disabled={!isEditing} placeholder="Full Stack Developer" className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Target Industry</label>
        <input value={formData.career.targetIndustry} onChange={(e) => handleNestedChange("career", "targetIndustry", e.target.value)} disabled={!isEditing} placeholder="Software / IT" className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Target Timeline *</label>
        <select value={formData.career.timeline} onChange={(e) => handleNestedChange("career", "timeline", e.target.value)} disabled={!isEditing} className={selectClass}>
          <option value="">Select Timeline</option>
          <option value="3 Months">3 Months</option>
          <option value="6 Months">6 Months</option>
          <option value="1 Year">1 Year</option>
          <option value="2+ Years">2+ Years</option>
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className={labelClass}>Career Objective</label>
        <textarea value={formData.career.objective} onChange={(e) => handleNestedChange("career", "objective", e.target.value)} disabled={!isEditing} rows={4} placeholder="Example: I want to become a Full Stack Developer and get a software development job..." className={`${inputClass} resize-none`} />
      </div>
    </div>
  </section>
);

// =====================================================
// INTERESTS
// =====================================================

export const InterestsSection = ({ formData, toggleInterest, isEditing, interestOptions }) => (
  <section className={sectionClass}>
    <h3 className="text-xl font-bold text-white">💡 Areas You Are Interested In</h3>
    <p className="text-sm text-gray-500 mt-1 mb-6">Select all areas you want to learn.</p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {interestOptions.map((interest) => {
        const selected = formData.interests.includes(interest);
        return (
          <button
            key={interest}
            type="button"
            onClick={() => toggleInterest(interest)}
            disabled={!isEditing}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition ${!isEditing ? toggleBtnDisabledClass : ""} ${
              selected ? "bg-brand-blue/20 border-brand-blue text-brand-blue" : "bg-white/5 border-white/10 text-gray-400 hover:border-brand-blue/50"
            }`}
          >
            <span className="w-5 h-5 rounded border flex items-center justify-center text-xs">{selected && "✓"}</span>
            {interest}
          </button>
        );
      })}
    </div>
  </section>
);

// =====================================================
// SKILLS
// =====================================================

export const SkillsSection = ({ formData, addSkill, updateSkill, removeSkill, isEditing, skillOptions, skillLevels }) => (
  <section className={sectionClass}>
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
      <div>
        <h3 className="text-xl font-bold text-white">🧠 Your Skills</h3>
        <p className="text-sm text-gray-500 mt-1">Tell AI what you already know.</p>
      </div>

      <button type="button" onClick={addSkill} disabled={!isEditing} className="px-4 py-2 rounded-xl bg-brand-blue text-white text-sm font-semibold hover:brightness-110 transition disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:brightness-100">
        + Add Skill
      </button>
    </div>

    {formData.skills.length === 0 ? (
      <div className="border border-dashed border-white/10 rounded-xl p-8 text-center">
        <p className="text-gray-500">No skills added yet.</p>
        <button type="button" onClick={addSkill} disabled={!isEditing} className="mt-3 text-brand-blue hover:underline disabled:opacity-50 disabled:cursor-not-allowed">
          Add your first skill →
        </button>
      </div>
    ) : (
      <div className="space-y-4">
        {formData.skills.map((skill, index) => (
          <div key={index} className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="grid sm:grid-cols-3 gap-3">
              <select value={skill.name} onChange={(e) => updateSkill(index, "name", e.target.value)} disabled={!isEditing} className={selectClass}>
                <option value="">Select Skill</option>
                {skillOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>

              <select value={skill.level} onChange={(e) => updateSkill(index, "level", e.target.value)} disabled={!isEditing} className={selectClass}>
                {skillLevels.map((level) => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>

              <div className="flex gap-2">
                <input value={skill.experience} onChange={(e) => updateSkill(index, "experience", e.target.value)} disabled={!isEditing} placeholder="Experience e.g. 1 year" className={inputClass} />
                <button type="button" onClick={() => removeSkill(index)} disabled={!isEditing} className="px-3 rounded-xl text-red-400 hover:bg-red-500/10 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent">
                  ✕
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
  </section>
);

// =====================================================
// EXPERIENCE
// =====================================================

export const ExperienceSection = ({ formData, handleNestedChange, isEditing }) => (
  <section className={sectionClass}>
    <h3 className="text-xl font-bold text-white">💼 Experience</h3>
    <p className="text-sm text-gray-500 mt-1 mb-6">Tell us about your current experience.</p>

    <div className="grid sm:grid-cols-2 gap-5">
      <div>
        <label className={labelClass}>Experience Level *</label>
        <select value={formData.experience.level} onChange={(e) => handleNestedChange("experience", "level", e.target.value)} disabled={!isEditing} className={selectClass}>
          <option value="">Select Experience</option>
          <option value="Student">Student</option>
          <option value="Fresher">Fresher</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Experienced">Experienced</option>
        </select>
      </div>

      <div>
        <label className={labelClass}>Internships</label>
        <input value={formData.experience.internships} onChange={(e) => handleNestedChange("experience", "internships", e.target.value)} disabled={!isEditing} placeholder="e.g. 1 internship" className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Certifications</label>
        <input value={formData.experience.certifications} onChange={(e) => handleNestedChange("experience", "certifications", e.target.value)} disabled={!isEditing} placeholder="e.g. AWS, Python, React" className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Work Experience</label>
        <input value={formData.experience.workExperience} onChange={(e) => handleNestedChange("experience", "workExperience", e.target.value)} disabled={!isEditing} placeholder="e.g. 6 months" className={inputClass} />
      </div>
    </div>
  </section>
);

// =====================================================
// PROJECTS
// =====================================================

export const ProjectsSection = ({ formData, addProject, updateProject, removeProject, isEditing }) => (
  <section className={sectionClass}>
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
      <div>
        <h3 className="text-xl font-bold text-white">🚀 Projects</h3>
        <p className="text-sm text-gray-500 mt-1">Projects help AI understand your practical skills.</p>
      </div>

      <button type="button" onClick={addProject} disabled={!isEditing} className="px-4 py-2 rounded-xl bg-brand-blue text-white text-sm font-semibold hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:brightness-100">
        + Add Project
      </button>
    </div>

    {formData.projects.length === 0 ? (
      <div className="border border-dashed border-white/10 rounded-xl p-8 text-center">
        <p className="text-gray-500">No projects added yet.</p>
        <button type="button" onClick={addProject} disabled={!isEditing} className="mt-3 text-brand-blue hover:underline disabled:opacity-50 disabled:cursor-not-allowed">
          Add your first project →
        </button>
      </div>
    ) : (
      <div className="space-y-5">
        {formData.projects.map((project, index) => (
          <div key={index} className="p-5 rounded-xl bg-white/5 border border-white/10">
            <div className="space-y-4">
              <input value={project.name} onChange={(e) => updateProject(index, "name", e.target.value)} disabled={!isEditing} placeholder="Project Name" className={inputClass} />
              <textarea value={project.description} onChange={(e) => updateProject(index, "description", e.target.value)} disabled={!isEditing} placeholder="What did you build? What problem does it solve?" rows={3} className={`${inputClass} resize-none`} />
              <input value={project.techStack} onChange={(e) => updateProject(index, "techStack", e.target.value)} disabled={!isEditing} placeholder="Tech Stack: React, Node.js, MongoDB" className={inputClass} />

              <div className="grid sm:grid-cols-2 gap-3">
                <input value={project.github} onChange={(e) => updateProject(index, "github", e.target.value)} disabled={!isEditing} placeholder="GitHub URL" className={inputClass} />
                <input value={project.live} onChange={(e) => updateProject(index, "live", e.target.value)} disabled={!isEditing} placeholder="Live Project URL" className={inputClass} />
              </div>

              <button type="button" onClick={() => removeProject(index)} disabled={!isEditing} className="text-sm text-red-400 hover:text-red-300 disabled:opacity-50 disabled:cursor-not-allowed">
                Remove Project
              </button>
            </div>
          </div>
        ))}
      </div>
    )}
  </section>
);

// =====================================================
// LEARNING PREFERENCES
// =====================================================

export const LearningPreferencesSection = ({ formData, handleNestedChange, toggleDay, isEditing, days }) => (
  <section className={sectionClass}>
    <h3 className="text-xl font-bold text-white">📚 Learning Preferences</h3>
    <p className="text-sm text-gray-500 mt-1 mb-6">AI will use these preferences to create a realistic roadmap.</p>

    <div className="grid sm:grid-cols-2 gap-5">
      <div>
        <label className={labelClass}>Daily Learning Time *</label>
        <select value={formData.learningPreferences.dailyTime} onChange={(e) => handleNestedChange("learningPreferences", "dailyTime", e.target.value)} disabled={!isEditing} className={selectClass}>
          <option value="">Select Time</option>
          <option value="30 Minutes">30 Minutes</option>
          <option value="1 Hour">1 Hour</option>
          <option value="2 Hours">2 Hours</option>
          <option value="3 Hours">3 Hours</option>
          <option value="3+ Hours">3+ Hours</option>
        </select>
      </div>

      <div>
        <label className={labelClass}>Learning Style *</label>
        <select value={formData.learningPreferences.learningStyle} onChange={(e) => handleNestedChange("learningPreferences", "learningStyle", e.target.value)} disabled={!isEditing} className={selectClass}>
          <option value="">Select Style</option>
          <option value="Video">Video</option>
          <option value="Reading">Reading</option>
          <option value="Practice">Practice</option>
          <option value="Projects">Projects</option>
          <option value="Mixed">Mixed</option>
        </select>
      </div>

      <div>
        <label className={labelClass}>Preferred Difficulty *</label>
        <select value={formData.learningPreferences.difficulty} onChange={(e) => handleNestedChange("learningPreferences", "difficulty", e.target.value)} disabled={!isEditing} className={selectClass}>
          <option value="">Select Difficulty</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>
    </div>

    <div className="mt-6">
      <label className={labelClass}>Available Learning Days</label>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {days.map((day) => {
          const selected = formData.learningPreferences.availableDays.includes(day);
          return (
            <button
              key={day}
              type="button"
              onClick={() => toggleDay(day)}
              disabled={!isEditing}
              className={`px-3 py-3 rounded-xl text-sm border transition ${!isEditing ? toggleBtnDisabledClass : ""} ${
                selected ? "bg-brand-blue/20 border-brand-blue text-brand-blue" : "bg-white/5 border-white/10 text-gray-400 hover:border-brand-blue/50"
              }`}
            >
              {selected && "✓ "}{day.slice(0, 3)}
            </button>
          );
        })}
      </div>
    </div>
  </section>
);

// =====================================================
// SUMMARY CARD
// =====================================================

export const SummaryCard = ({ title, value }) => (
  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
    <p className="text-xs text-gray-500">{title}</p>
    <p className="text-sm text-white mt-1 font-medium">{value}</p>
  </div>
);
