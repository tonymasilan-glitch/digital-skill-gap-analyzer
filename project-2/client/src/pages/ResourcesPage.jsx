import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchLearningResources } from '../services/roadmapService';
import { fetchSkillGapAnalysis } from '../services/skillGapService';

export default function ResourcesPage() {
  const { user } = useAuth();
  const [resources, setResources] = useState([]);
  const [skills, setSkills] = useState([]);
  const [careerTitle, setCareerTitle] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setSelectedSkill('all');
    Promise.all([fetchLearningResources(), fetchSkillGapAnalysis()])
      .then(([resList, gapData]) => {
        setResources(Array.isArray(resList) ? resList : []);
        setSkills(gapData?.skills || []);
        setCareerTitle(gapData?.career?.title || user?.selected_career_title || 'Selected Career');
      })
      .finally(() => setLoading(false));
  }, [user?.selected_career_id]);

  const filtered = resources.filter((item) => {
    const matchesSkill = selectedSkill === 'all' || Number(item.skill_id) === Number(selectedSkill);
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.skill_name.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q);
    return matchesSkill && matchesSearch;
  });

  if (loading) {
    return (
      <div className="container py-5 text-center" style={{ color: '#241E2B' }}>
        <div className="spinner-border mb-3" style={{ color: '#6D597A' }} />
        <p>Loading Curated Study Resources...</p>
      </div>
    );
  }

  return (
    <div className="container py-4" style={{ maxWidth: '1040px', color: '#241E2B' }}>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Curated Learning Resources</h2>
          <p className="text-muted mb-0">
            Showing study guides strictly tailored to your target role: <strong>{careerTitle}</strong>
          </p>
        </div>
        <span className="badge rounded-pill px-3 py-2" style={{ backgroundColor: '#F3EFF7', color: '#6D597A' }}>
          {filtered.length} Relevant Modules
        </span>
      </div>

      <div className="card border-0 shadow-sm p-3 mb-4" style={{ backgroundColor: '#FFFFFF', borderRadius: '14px' }}>
        <div className="row g-3">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search by topic, skill, or format..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <select
              className="form-select"
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
            >
              <option value="all">All Skills for {careerTitle}</option>
              {skills.map((s) => (
                <option key={s.skill_id} value={s.skill_id}>
                  {s.skill_name} {s.gap > 0 ? `(Gap: ${s.gap}%)` : ''}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {filtered.map((res) => (
          <div key={res.id} className="col-md-6">
            <div className="card border-0 shadow-sm p-4 h-100" style={{ backgroundColor: '#FFFFFF', borderRadius: '14px' }}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="badge rounded-pill px-3 py-1" style={{ backgroundColor: '#F3EFF7', color: '#6D597A' }}>
                  {res.skill_name}
                </span>
                <span className="small text-muted">
                  {res.type} · {res.duration}
                </span>
              </div>
              <h5 className="fw-bold mb-2">{res.title}</h5>
              <p className="text-muted small mb-3">
                {res.description}
              </p>
              <div className="mt-auto d-flex justify-content-between align-items-center">
                <span className="badge" style={{ backgroundColor: '#F7F6FA', color: '#6B9AC4' }}>
                  {res.provider || 'Docs'} · {res.level}
                </span>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm text-white px-3"
                  style={{ backgroundColor: '#6D597A' }}
                >
                  Open Study Guide &rarr;
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}