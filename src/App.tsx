import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Closing, FileCard } from './kit';
import { project, sections } from './content';
import type { SectionId } from './content';
import { fileHref } from './ui';
import { CrapSection, InferenceSection, MeasureSection, PdcaSection, QuestionSection, ResultsSection, SourcesSection, TeamSection, TechSection, UserSection } from './sections';

const bodies: Record<SectionId, () => JSX.Element> = {
    question: QuestionSection,
    team: TeamSection,
    tech: TechSection,
    user: UserSection,
    crap: CrapSection,
    measure: MeasureSection,
    pdca: PdcaSection,
    results: ResultsSection,
    inference: InferenceSection,
    sources: SourcesSection,
};

function initialSection(): SectionId {
    const hash = typeof window === 'undefined' ? '' : window.location.hash.replace('#', '');
    return (sections.some((section) => section.id === hash) ? hash : 'question') as SectionId;
}

export function App() {
    const [active, setActive] = useState<SectionId>(initialSection);
    const panelRef = useRef<HTMLDivElement | null>(null);
    const tabsRef = useRef<HTMLDivElement | null>(null);
    const index = sections.findIndex((section) => section.id === active);
    const Body = bodies[active];

    function go(next: SectionId) {
        setActive(next);
        window.setTimeout(() => {
            panelRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
        }, 30);
    }

    function start() {
        tabsRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }

    function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        const last = sections.length - 1;
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            go(sections[Math.min(index + 1, last)].id);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            go(sections[Math.max(index - 1, 0)].id);
        } else if (event.key === 'Home') {
            event.preventDefault();
            go(sections[0].id);
        } else if (event.key === 'End') {
            event.preventDefault();
            go(sections[last].id);
        }
    }

    return <FileCard lang="ar" dir="rtl">
        <div className="nrdz">
            <div className="nrdz-hero">
                <div className="nrdz-kicker">
                    <span className="nrdz-badge">مشروع بحثي · {project.subject}</span>
                    <span className="nrdz-badge nrdz-badge--green">فريق {project.team}</span>
                    <span>{project.klass}</span>
                </div>
                <h1 className="nrdz-title">
                    تصميم تجربة المستخدم
                    <span>والتحسين التكراري للمواقع</span>
                </h1>
                <p className="nrdz-sub">{project.school} · {project.admin}</p>

                <div className="nrdz-question">
                    <span>السؤال الرئيسي</span>
                    <p>{project.question}</p>
                </div>

                <div className="nrdz-cta">
                    <button type="button" className="nrdz-btn nrdz-btn--primary" onClick={start}>ابدأ من المحاور ←</button>
                    <a className="nrdz-btn" href={fileHref('nrdz-research.pdf')}>حمّل البحث كامل (PDF)</a>
                </div>
            </div>

            <div className="nrdz-tabs" role="tablist" aria-label="محاور البحث" onKeyDown={onKeyDown} ref={tabsRef}>
                {sections.map((section) => <button key={section.id} type="button" role="tab" className="nrdz-tab"
                    id={`tab-${section.id}`} aria-selected={section.id === active} aria-controls={`panel-${section.id}`}
                    tabIndex={section.id === active ? 0 : -1}
                    onClick={() => go(section.id)}>
                    <b>{section.num}</b>
                    <span>{section.tab}</span>
                </button>)}
            </div>

            <div ref={panelRef} role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`}>
                <Body />
            </div>

            <div className="nrdz-nav">
                <button type="button" className="nrdz-btn" disabled={index === 0}
                    onClick={() => go(sections[Math.max(index - 1, 0)].id)}>→ المحور السابق</button>
                <button type="button" className="nrdz-btn nrdz-btn--primary" disabled={index === sections.length - 1}
                    onClick={() => go(sections[Math.min(index + 1, sections.length - 1)].id)}>المحور التالي ←</button>
            </div>

            <div className="nrdz-foot">
                <div><b>فريق {project.team}</b> · {project.klass} · {project.school}</div>
                <div>{project.admin} · مادة {project.subject}</div>
                <div>الموقع ملخص تفاعلي للبحث. ملف الـ PDF فيه النسخة المكتوبة كاملة.</div>
            </div>

            <Closing>مفيش أي بيانات بتتسجل من الصفحة دي. كل التفاعل بيحصل على جهازك.</Closing>
        </div>
    </FileCard>;
}
