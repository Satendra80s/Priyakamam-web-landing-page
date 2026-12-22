import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import { generateId } from '../../lib/utils';
import {
  CurriculumModule,
  FaqItem,
  IconName,
  LearningTopic,
  ProjectItem,
  TestimonialItem,
} from '../../types/site';
import { AVAILABLE_ICON_NAMES } from '../ui/IconRenderer';
import { FieldLabel, LinesEditor, TextAreaInput, TextInput } from './AdminFields';

function moveItem<T>(list: T[], index: number, dir: -1 | 1): T[] {
  const nextIdx = index + dir;
  if (nextIdx < 0 || nextIdx >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(index, 1);
  copy.splice(nextIdx, 0, item);
  return copy;
}

export function LearningTopicsEditor() {
  const { data, saveLearningTopics } = useSiteData();
  const [items, setItems] = useState<LearningTopic[]>(data.learningTopics);

  const update = (id: string, patch: Partial<LearningTopic>) => {
    setItems((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">Learning Outcomes</h2>
          <p className="text-xs text-muted-foreground">Edit the topic cards shown in "What You Will Learn".</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              setItems((prev) => [
                ...prev,
                { id: generateId('topic'), title: 'New Topic', description: 'Describe what learners will master.', icon: 'Cloud', tag: 'Core' },
              ])
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:border-primary/45"
          >
            <Plus className="h-3.5 w-3.5" /> Add Topic
          </button>
          <button
            type="button"
            onClick={() => saveLearningTopics(items)}
            className="btn-plum inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
          >
            <Save className="h-3.5 w-3.5" /> Save Changes
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item, idx) => (
          <div key={item.id} className="surface-card space-y-3 rounded-2xl p-4.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold text-primary">Topic #{idx + 1}</span>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => setItems((p) => moveItem(p, idx, -1))} className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground" aria-label="Move up"><ArrowUp className="h-3.5 w-3.5" /></button>
                <button type="button" onClick={() => setItems((p) => moveItem(p, idx, 1))} className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground" aria-label="Move down"><ArrowDown className="h-3.5 w-3.5" /></button>
                <button type="button" onClick={() => setItems((p) => p.filter((x) => x.id !== item.id))} className="rounded p-1 text-rose-600 hover:bg-rose-50" aria-label="Delete topic"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextInput label="Title" value={item.title} onChange={(v) => update(item.id, { title: v })} />
              <TextInput label="Tag" value={item.tag} onChange={(v) => update(item.id, { tag: v })} />
            </div>
            <div>
              <FieldLabel>Icon</FieldLabel>
              <select
                value={item.icon}
                onChange={(e) => update(item.id, { icon: e.target.value as IconName })}
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
              >
                {AVAILABLE_ICON_NAMES.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </div>
            <TextAreaInput label="Description" rows={2} value={item.description} onChange={(v) => update(item.id, { description: v })} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CurriculumEditor() {
  const { data, saveCurriculum } = useSiteData();
  const [items, setItems] = useState<CurriculumModule[]>(data.curriculum);

  const update = (id: string, patch: Partial<CurriculumModule>) => {
    setItems((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">Curriculum &amp; Modules</h2>
          <p className="text-xs text-muted-foreground">Manage interactive syllabus modules, lesson topics, durations, and video previews.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              setItems((prev) => [
                ...prev,
                {
                  id: generateId('mod'),
                  moduleNumber: String(prev.length + 1).padStart(2, '0'),
                  title: 'New Module',
                  summary: 'Brief overview of module learning outcome.',
                  duration: '1 Week · 6 hrs',
                  topics: ['Topic 1', 'Topic 2'],
                  videoPreviewTitle: '',
                  videoPreviewUrl: '',
                },
              ])
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:border-primary/45"
          >
            <Plus className="h-3.5 w-3.5" /> Add Module
          </button>
          <button
            type="button"
            onClick={() => saveCurriculum(items)}
            className="btn-plum inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
          >
            <Save className="h-3.5 w-3.5" /> Save Curriculum
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((mod, idx) => (
          <div key={mod.id} className="surface-card space-y-3 rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-primary">Module {mod.moduleNumber}</span>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => setItems((p) => moveItem(p, idx, -1))} className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"><ArrowUp className="h-3.5 w-3.5" /></button>
                <button type="button" onClick={() => setItems((p) => moveItem(p, idx, 1))} className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"><ArrowDown className="h-3.5 w-3.5" /></button>
                <button type="button" onClick={() => setItems((p) => p.filter((x) => x.id !== mod.id))} className="rounded p-1 text-rose-600 hover:bg-rose-50"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-4">
              <TextInput label="No." value={mod.moduleNumber} onChange={(v) => update(mod.id, { moduleNumber: v })} />
              <div className="sm:col-span-2">
                <TextInput label="Module Title" value={mod.title} onChange={(v) => update(mod.id, { title: v })} />
              </div>
              <TextInput label="Duration" value={mod.duration} onChange={(v) => update(mod.id, { duration: v })} />
            </div>
            <TextInput label="Summary" value={mod.summary} onChange={(v) => update(mod.id, { summary: v })} />
            <LinesEditor label="Topics Covered" items={mod.topics} onChange={(topics) => update(mod.id, { topics })} />
            <div className="grid gap-3 sm:grid-cols-2">
              <TextInput
                label="Video Preview Title (optional)"
                value={mod.videoPreviewTitle || ''}
                onChange={(v) => update(mod.id, { videoPreviewTitle: v })}
                placeholder="Preview: PySpark Tuning"
              />
              <TextInput
                label="Video Preview URL (YouTube/Vimeo/MP4)"
                value={mod.videoPreviewUrl || ''}
                onChange={(v) => update(mod.id, { videoPreviewUrl: v })}
                placeholder="https://youtube.com/watch?v=..."
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsEditor() {
  const { data, saveProjects } = useSiteData();
  const [items, setItems] = useState<ProjectItem[]>(data.projects);

  const update = (id: string, patch: Partial<ProjectItem>) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">Real-World Projects</h2>
          <p className="text-xs text-muted-foreground">Edit project thumbnails, tech stacks, descriptions, and skills gained.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              setItems((prev) => [
                ...prev,
                {
                  id: generateId('proj'),
                  name: 'New Cloud Project',
                  category: 'Data Pipeline',
                  description: 'Describe the architecture and problem solved.',
                  thumbnail: '/images/project-lakehouse.jpg',
                  technologies: ['AWS S3', 'PySpark'],
                  skillsGained: ['ETL design'],
                  architectureHighlights: '',
                },
              ])
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:border-primary/45"
          >
            <Plus className="h-3.5 w-3.5" /> Add Project
          </button>
          <button
            type="button"
            onClick={() => saveProjects(items)}
            className="btn-plum inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
          >
            <Save className="h-3.5 w-3.5" /> Save Projects
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((proj, idx) => (
          <div key={proj.id} className="surface-card space-y-3 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-primary">Project #{idx + 1}</span>
              <button type="button" onClick={() => setItems((p) => p.filter((x) => x.id !== proj.id))} className="rounded p-1 text-rose-600 hover:bg-rose-50"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextInput label="Project Name" value={proj.name} onChange={(v) => update(proj.id, { name: v })} />
              <TextInput label="Category" value={proj.category} onChange={(v) => update(proj.id, { category: v })} />
            </div>
            <TextInput label="Thumbnail Image URL" value={proj.thumbnail} onChange={(v) => update(proj.id, { thumbnail: v })} />
            <TextAreaInput label="Description" rows={2} value={proj.description} onChange={(v) => update(proj.id, { description: v })} />
            <TextInput label="Architecture Highlight (optional)" value={proj.architectureHighlights || ''} onChange={(v) => update(proj.id, { architectureHighlights: v })} />
            <div className="grid gap-3 sm:grid-cols-2">
              <LinesEditor label="Technologies Used" items={proj.technologies} onChange={(technologies) => update(proj.id, { technologies })} />
              <LinesEditor label="Skills Gained" items={proj.skillsGained} onChange={(skillsGained) => update(proj.id, { skillsGained })} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TestimonialsEditor() {
  const { data, saveTestimonials } = useSiteData();
  const [items, setItems] = useState<TestimonialItem[]>(data.testimonials);

  const update = (id: string, patch: Partial<TestimonialItem>) => {
    setItems((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">Student Testimonials</h2>
          <p className="text-xs text-muted-foreground">Manage student reviews, photos, career transition stories, and video testimonial URLs.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              setItems((prev) => [
                ...prev,
                {
                  id: generateId('test'),
                  name: 'New Student',
                  role: 'Data Engineer',
                  previousRole: '',
                  company: '',
                  photo: '',
                  review: 'Share the learner’s honest experience.',
                  careerStory: '',
                  rating: 5,
                  videoUrl: '',
                  cohort: 'Cohort 09',
                },
              ])
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:border-primary/45"
          >
            <Plus className="h-3.5 w-3.5" /> Add Testimonial
          </button>
          <button
            type="button"
            onClick={() => saveTestimonials(items)}
            className="btn-plum inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
          >
            <Save className="h-3.5 w-3.5" /> Save Testimonials
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {items.map((t, idx) => (
          <div key={t.id} className="surface-card space-y-3 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-primary">Story #{idx + 1}</span>
              <button type="button" onClick={() => setItems((p) => p.filter((x) => x.id !== t.id))} className="rounded p-1 text-rose-600 hover:bg-rose-50"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextInput label="Student Name" value={t.name} onChange={(v) => update(t.id, { name: v })} />
              <TextInput label="Current Role" value={t.role} onChange={(v) => update(t.id, { role: v })} />
              <TextInput label="Previous Role" value={t.previousRole || ''} onChange={(v) => update(t.id, { previousRole: v })} />
              <TextInput label="Company" value={t.company || ''} onChange={(v) => update(t.id, { company: v })} />
              <TextInput label="Cohort" value={t.cohort || ''} onChange={(v) => update(t.id, { cohort: v })} />
              <TextInput label="Rating (1-5)" type="number" value={t.rating} onChange={(v) => update(t.id, { rating: Math.min(5, Math.max(1, Number(v) || 5)) })} />
            </div>
            <TextInput label="Photo URL (leave blank for monogram avatar)" value={t.photo || ''} onChange={(v) => update(t.id, { photo: v })} />
            <TextAreaInput label="Review Quote" rows={3} value={t.review} onChange={(v) => update(t.id, { review: v })} />
            <TextInput label="Career Story Highlight" value={t.careerStory || ''} onChange={(v) => update(t.id, { careerStory: v })} />
            <TextInput label="Video Testimonial URL (optional)" value={t.videoUrl || ''} onChange={(v) => update(t.id, { videoUrl: v })} placeholder="https://youtube.com/..." />
          </div>
        ))}
      </div>
    </div>
  );
}

export function FaqsEditor() {
  const { data, saveFaqs } = useSiteData();
  const [items, setItems] = useState<FaqItem[]>(data.faqs);

  const update = (id: string, patch: Partial<FaqItem>) => {
    setItems((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">Frequently Asked Questions</h2>
          <p className="text-xs text-muted-foreground">Add, edit, or reorder accordion items displayed on the landing page.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              setItems((prev) => [
                ...prev,
                { id: generateId('faq'), question: 'New question?', answer: 'Clear, concise answer.', category: 'General' },
              ])
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:border-primary/45"
          >
            <Plus className="h-3.5 w-3.5" /> Add FAQ
          </button>
          <button
            type="button"
            onClick={() => saveFaqs(items)}
            className="btn-plum inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
          >
            <Save className="h-3.5 w-3.5" /> Save FAQs
          </button>
        </div>
      </div>

      <div className="space-y-3.5">
        {items.map((faq, idx) => (
          <div key={faq.id} className="surface-card space-y-3 rounded-2xl p-4.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-primary">FAQ #{idx + 1}</span>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => setItems((p) => moveItem(p, idx, -1))} className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"><ArrowUp className="h-3.5 w-3.5" /></button>
                <button type="button" onClick={() => setItems((p) => moveItem(p, idx, 1))} className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"><ArrowDown className="h-3.5 w-3.5" /></button>
                <button type="button" onClick={() => setItems((p) => p.filter((x) => x.id !== faq.id))} className="rounded p-1 text-rose-600 hover:bg-rose-50"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <TextInput label="Question" value={faq.question} onChange={(v) => update(faq.id, { question: v })} />
              </div>
              <TextInput label="Category" value={faq.category} onChange={(v) => update(faq.id, { category: v })} />
            </div>
            <TextAreaInput label="Answer" rows={2} value={faq.answer} onChange={(v) => update(faq.id, { answer: v })} />
          </div>
        ))}
      </div>
    </div>
  );
}
