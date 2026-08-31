import React, { useEffect, useRef, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { getProfile, updateProfile } from "../services/profileService";

import {
  interestOptions,
  skillOptions,
  skillLevels,
  days,
  createDefaultFormData,
  calculateProfileCompletion,
} from "../data/profileConstants";

import {
  PersonalInfoSection,
  EducationSection,
  CareerSection,
  InterestsSection,
  SkillsSection,
  ExperienceSection,
  ProjectsSection,
  LearningPreferencesSection,
  SummaryCard,
} from "../components/Profile/ProfileSections";

const Profile = ({ user, onLogout, onUpdateUser }) => {
  const fileInputRef = useRef(null);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(createDefaultFormData(user));
  const [savedMessage, setSavedMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // =====================================================
  // LOAD PROFILE (from the backend)
  // =====================================================

  useEffect(() => {
    let isMounted = true;

    const loadProfile = async () => {
      const defaults = createDefaultFormData(user);

      try {
        const parsed = await getProfile();
        if (!isMounted) return;

        setFormData({
          ...defaults,
          ...parsed,
          education: { ...defaults.education, ...(parsed.education || {}) },
          career: { ...defaults.career, ...(parsed.career || {}) },
          experience: { ...defaults.experience, ...(parsed.experience || {}) },
          learningPreferences: { ...defaults.learningPreferences, ...(parsed.learningPreferences || {}) },
          interests: Array.isArray(parsed.interests) ? parsed.interests : [],
          skills: Array.isArray(parsed.skills) ? parsed.skills : [],
          projects: Array.isArray(parsed.projects) ? parsed.projects : [],
        });
      } catch (error) {
        console.error("Failed to load profile:", error);
        if (isMounted) setFormData(defaults);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    if (user) loadProfile();
    else setIsLoading(false);

    return () => {
      isMounted = false;
    };
  }, [user]);

  // =====================================================
  // PERSONAL INFORMATION
  // =====================================================

  const handleChange = (e) => {
    if (!isEditing) return;
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNestedChange = (section, field, value) => {
    if (!isEditing) return;
    setFormData((prev) => ({ ...prev, [section]: { ...prev[section], [field]: value } }));
  };

  // =====================================================
  // INTERESTS
  // =====================================================

  const toggleInterest = (interest) => {
    if (!isEditing) return;
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((item) => item !== interest)
        : [...prev.interests, interest],
    }));
  };

  // =====================================================
  // SKILLS
  // =====================================================

  const addSkill = () => {
    if (!isEditing) return;
    setFormData((prev) => ({
      ...prev,
      skills: [...prev.skills, { name: "", level: "Beginner", experience: "" }],
    }));
  };

  const updateSkill = (index, field, value) => {
    if (!isEditing) return;
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.map((skill, i) => (i === index ? { ...skill, [field]: value } : skill)),
    }));
  };

  const removeSkill = (index) => {
    if (!isEditing) return;
    setFormData((prev) => ({ ...prev, skills: prev.skills.filter((_, i) => i !== index) }));
  };

  // =====================================================
  // PROJECTS
  // =====================================================

  const addProject = () => {
    if (!isEditing) return;
    setFormData((prev) => ({
      ...prev,
      projects: [...prev.projects, { name: "", description: "", techStack: "", github: "", live: "" }],
    }));
  };

  const updateProject = (index, field, value) => {
    if (!isEditing) return;
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.map((project, i) => (i === index ? { ...project, [field]: value } : project)),
    }));
  };

  const removeProject = (index) => {
    if (!isEditing) return;
    setFormData((prev) => ({ ...prev, projects: prev.projects.filter((_, i) => i !== index) }));
  };

  // =====================================================
  // LEARNING DAYS
  // =====================================================

  const toggleDay = (day) => {
    if (!isEditing) return;
    setFormData((prev) => {
      const currentDays = prev.learningPreferences.availableDays || [];
      const updatedDays = currentDays.includes(day)
        ? currentDays.filter((item) => item !== day)
        : [...currentDays, day];

      return { ...prev, learningPreferences: { ...prev.learningPreferences, availableDays: updatedDays } };
    });
  };

  // =====================================================
  // AVATAR
  // =====================================================

  const handleAvatarClick = () => {
    if (!isEditing) return;
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (e) => {
    if (!isEditing) return;
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size should be under 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setFormData((prev) => ({ ...prev, avatar: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    if (!isEditing) return;
    setFormData((prev) => ({ ...prev, avatar: "" }));
  };

  // =====================================================
  // SAVE / EDIT
  // =====================================================

  const handleSave = async () => {
    try {
      const saved = await updateProfile(formData);

      if (typeof onUpdateUser === "function") {
        onUpdateUser(saved);
      }

      setSavedMessage("Profile saved successfully ✓");
      setIsEditing(false);

      setTimeout(() => setSavedMessage(""), 3000);
    } catch (error) {
      console.error("Failed to save profile:", error);
      alert(error.message || "Unable to save profile.");
    }
  };

  const handleEditClick = () => setIsEditing(true);

  const profileCompletion = calculateProfileCompletion(formData);
  const firstLetter = (formData.name || "U").charAt(0).toUpperCase();

  return (
    <DashboardLayout user={user} onLogout={onLogout} title="My Profile">
      <div className="max-w-5xl mx-auto space-y-6 pb-20">

        {/* HEADER */}
        <section className="bg-brand-gradient border border-white/10 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">

            <div className="flex items-center gap-5">
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={handleAvatarClick}
                  disabled={!isEditing}
                  className="w-20 h-20 rounded-full overflow-hidden bg-brand-blue text-white flex items-center justify-center text-3xl font-bold cursor-pointer hover:brightness-110 transition disabled:cursor-not-allowed disabled:hover:brightness-100"
                >
                  {formData.avatar ? (
                    <img src={formData.avatar} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    firstLetter
                  )}
                </button>

                {isEditing && (
                  <button type="button" onClick={handleAvatarClick} className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center text-xs shadow-md">
                    📷
                  </button>
                )}

                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" disabled={!isEditing} />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white">{formData.name || "Complete Your Profile"}</h2>
                <p className="text-gray-400">{formData.email || "Add your email"}</p>
                <p className="mt-1 text-sm text-gray-500">Complete your profile to get personalized AI recommendations.</p>

                {formData.avatar && isEditing && (
                  <button type="button" onClick={handleRemoveAvatar} className="mt-2 text-xs text-red-300 hover:text-red-200">
                    Remove photo
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {!isEditing ? (
                <button type="button" onClick={handleEditClick} className="px-6 py-3 rounded-xl font-semibold border border-white/15 text-white bg-blue-500 hover:bg-white/10 transition">
                  ✏️ Edit
                </button>
              ) : (
                <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-3 rounded-xl font-semibold border border-white/15 text-gray-300 bg-blue-500 hover:bg-white/10 transition">
                  Cancel
                </button>
              )}

              <button
                type="button"
                onClick={handleSave}
                disabled={!isEditing}
                style={{ backgroundColor: "#5b8def", color: "#ffffff" }}
                className="px-6 py-3 rounded-xl font-semibold border border-white/15 text-gray-300 bg-blue-500 hover:bg-white/10 transition"
              >
                Save Profile
              </button>
            </div>

          </div>

          {savedMessage && (
            <div className="mt-5 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm">{savedMessage}</div>
          )}

          {!isEditing && (
            <div className="mt-5 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 text-sm">
              Click "Edit" above to make changes to your profile.
            </div>
          )}
        </section>

        {/* PROFILE COMPLETION */}
        <section className="bg-brand-navy border border-white/10 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm text-gray-400">Profile Completion</p>
              <p className="text-2xl font-bold text-white mt-1">{profileCompletion}%</p>
            </div>
            <span className="text-sm text-brand-blue">{formData.skills.length} skills</span>
          </div>

          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full bg-brand-blue rounded-full transition-all duration-500" style={{ width: `${profileCompletion}%` }} />
          </div>
        </section>

        <PersonalInfoSection formData={formData} handleChange={handleChange} isEditing={isEditing} />
        <EducationSection formData={formData} handleNestedChange={handleNestedChange} isEditing={isEditing} />
        <CareerSection formData={formData} handleNestedChange={handleNestedChange} isEditing={isEditing} />
        <InterestsSection formData={formData} toggleInterest={toggleInterest} isEditing={isEditing} interestOptions={interestOptions} />
        <SkillsSection formData={formData} addSkill={addSkill} updateSkill={updateSkill} removeSkill={removeSkill} isEditing={isEditing} skillOptions={skillOptions} skillLevels={skillLevels} />
        <ExperienceSection formData={formData} handleNestedChange={handleNestedChange} isEditing={isEditing} />
        <ProjectsSection formData={formData} addProject={addProject} updateProject={updateProject} removeProject={removeProject} isEditing={isEditing} />
        <LearningPreferencesSection formData={formData} handleNestedChange={handleNestedChange} toggleDay={toggleDay} isEditing={isEditing} days={days} />

        {/* AI SUMMARY */}
        <section className="bg-brand-gradient border border-brand-blue/20 rounded-2xl p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-brand-blue/20 flex items-center justify-center text-xl">🤖</div>

            <div className="flex-1">
              <h3 className="text-xl font-bold text-white">AI Learning Profile</h3>
              <p className="text-gray-400 mt-2 text-sm leading-6">
                Once saved, this information can be used by the AI system to analyze your current skills, identify skill gaps and generate your personalized learning roadmap.
              </p>

              <div className="mt-5 grid sm:grid-cols-3 gap-3">
                <SummaryCard title="Career Goal" value={formData.career.targetRole || "Not set"} />
                <SummaryCard title="Skills" value={`${formData.skills.length} added`} />
                <SummaryCard title="Interests" value={`${formData.interests.length} selected`} />
              </div>
            </div>
          </div>
        </section>

        {/* FINAL SAVE */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleSave}
            disabled={!isEditing}
            style={{ backgroundColor: "#5b8def", color: "#ffffff" }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold hover:brightness-110 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:brightness-100"
          >
            Save Profile & Continue →
          </button>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default Profile;