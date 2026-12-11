import { useState } from 'react';
import type { ReactNode } from 'react';
import { crap, criteria, curriculum, journey, members, metrics, pdcaLoop, stages, subQuestions, techLayers } from './content';

export function PanelHead({ num, title, summary }: { num: string; title: string; summary: string }) {
    return <header>
        <div className="nrdz-eyebrow"><span className="nrdz-num">{num}</span><span>محور البحث</span></div>
        <h2 className="nrdz-h2">{title}</h2>
        <p className="nrdz-lead">{summary}</p>
    </header>;
}

export function Card({ tag, title, children }: { tag?: string; title: string; children: ReactNode }) {
    return <div className="nrdz-card">
        {tag ? <span className="nrdz-tag">{tag}</span> : null}
        <h3 className="nrdz-h3">{title}</h3>
        {children}
    </div>;
}

export function Why({ label, children }: { label?: string; children: ReactNode }) {
    return <div className="nrdz-why">
        <b>{label ?? 'الخلاصة'}</b>
        {children}
    </div>;
}

export function Stat({ value, unit, label }: { value: string; unit?: string; label: string }) {
    return <div className="nrdz-stat">
        <div className="nrdz-stat-value">{value}{unit ? <small>{unit}</small> : null}</div>
        <div className="nrdz-stat-label">{label}</div>
    </div>;
}

export function Rows({ rows, two }: { rows: { key: string; values: string[] }[]; two?: boolean }) {
    return <div className="nrdz-rows">
        {rows.map((row) => <div className={two ? 'nrdz-row nrdz-row--two' : 'nrdz-row'} key={row.key}>
            <div className="nrdz-row-key">{row.key}</div>
            {row.values.map((value, index) => <div className="nrdz-row-val" key={index}>{value}</div>)}
        </div>)}
    </div>;
}

/* ---------- data flow ---------- */

const flowNodes = [
    { label: 'المستخدم', sub: 'ضغط على الزر', x: 560 },
    { label: 'الواجهة', sub: 'HTML + CSS + JS', x: 380 },
    { label: 'السيرفر', sub: 'يستقبل ويتحقق', x: 200 },
    { label: 'قاعدة البيانات', sub: 'تحفظ الطلب', x: 20 },
];

const flowSteps = [
    { node: 0, title: 'المستخدم يضغط «إرسال»', what: 'الضغطة هي أول حدث في السلسلة كلها. من هنا بيبدأ كل حاجة.', seen: 'الزر بيتغير شكله في نفس اللحظة، وده أول رد فعل لازم يحسه المستخدم.' },
    { node: 1, title: 'الواجهة تتحقق من البيانات', what: 'JavaScript بيقرأ الحقول ويتأكد إنها مكتملة قبل أي إرسال.', seen: 'رسالة تحت الحقل الناقص فورًا، من غير ما الصفحة تعمل reload.' },
    { node: 1, title: 'الواجهة تجهّز الطلب وتبعته', what: 'البيانات بتتحول لصيغة السيرفر بيفهمها (زي JSON) وبتتبعت في طلب واحد.', seen: 'الزر بيبقى «جاري الإرسال…» عشان المستخدم ميدوسش مرتين.' },
    { node: 2, title: 'السيرفر يستقبل ويتحقق تاني', what: 'السيرفر مابيثقش في المتصفح: بيعيد التحقق ويحدد إذا الطلب مقبول.', seen: 'مفيش حاجة لسه باينة للمستخدم، وده بالظبط وقت الانتظار اللي لازم يتغطى بمؤشر.' },
    { node: 3, title: 'قاعدة البيانات تحفظ الطلب', what: 'الطلب بيتسجل برقم فريد، والرقم ده هو اللي هيرجع للمستخدم.', seen: 'مفيش حاجة باينة، بس ده اللي بيخلي التأكيد حقيقي مش مجاملة.' },
    { node: 1, title: 'السيرفر يرد والواجهة تعرض التأكيد', what: 'الرد بيرجع للواجهة، والواجهة بتحوّله لرسالة مفهومة فيها رقم الطلب.', seen: 'رسالة نجاح واضحة: «تم تسجيل طلبك، رقم الطلب 2041».' },
];

export function DataFlow() {
    const [step, setStep] = useState(0);
    const current = flowSteps[step];
    const packetX = flowNodes[current.node].x + 70;
    return <div className="nrdz-lab">
        <div className="nrdz-diagram" style={{ margin: 0, boxShadow: 'none', border: 'none', padding: 0 }}>
            <svg viewBox="0 0 720 210" role="img" aria-label="مسار الطلب من المستخدم إلى الواجهة إلى السيرفر إلى قاعدة البيانات ثم الرجوع">
                <defs>
                    <marker id="flow-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#c8ced6" />
                    </marker>
                </defs>
                {flowNodes.slice(0, 3).map((node) => <line key={node.label} x1={node.x - 6} y1={105} x2={node.x - 194} y2={105}
                    stroke="#dfe4ea" strokeWidth="2" markerEnd="url(#flow-arrow)" />)}
                <path d="M 90 145 C 90 195, 450 195, 450 145" fill="none" stroke={step === 5 ? '#22c55e' : '#eef1f4'} strokeWidth="2" strokeDasharray="5 5" />
                <text x="270" y="190" textAnchor="middle" fontSize="11" fill="#8b94a3">الرد بيرجع لنفس الطريق</text>
                {flowNodes.map((node, index) => <g key={node.label}>
                    <rect x={node.x} y={70} width={140} height={70} rx="16"
                        fill={current.node === index ? '#ecfdf5' : '#ffffff'}
                        stroke={current.node === index ? '#22c55e' : '#e8eaee'} strokeWidth={current.node === index ? 2 : 1} />
                    <text x={node.x + 70} y={98} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0b1220">{node.label}</text>
                    <text x={node.x + 70} y={118} textAnchor="middle" fontSize="10.5" fill="#8b94a3">{node.sub}</text>
                </g>)}
                <g style={{ transform: `translateX(${packetX}px)`, transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
                    <circle cx={0} cy={48} r={9} fill="#22c55e" opacity={0.18} />
                    <circle cx={0} cy={48} r={5} fill="#16a34a" />
                </g>
            </svg>
        </div>

        <div className="nrdz-stage-detail" style={{ marginBlock: '10px 12px' }}>
            <dl>
                <div>
                    <dt>الخطوة {step + 1} من {flowSteps.length} — إيه اللي بيحصل</dt>
                    <dd><span className="nrdz-strong">{current.title}.</span> {current.what}</dd>
                </div>
                <div>
                    <dt>اللي بيشوفه المستخدم في اللحظة دي</dt>
                    <dd>{current.seen}</dd>
                </div>
            </dl>
        </div>

        <div className="nrdz-lab-bar">
            <button type="button" className="nrdz-btn nrdz-btn--primary" disabled={step === flowSteps.length - 1}
                onClick={() => setStep((value) => Math.min(value + 1, flowSteps.length - 1))}>الخطوة اللي بعدها ←</button>
            <button type="button" className="nrdz-btn" disabled={step === 0} onClick={() => setStep((value) => Math.max(value - 1, 0))}>→ رجوع</button>
            <button type="button" className="nrdz-btn" onClick={() => setStep(0)}>من الأول</button>
        </div>
        <p className="nrdz-caption">في مشروعنا الواجهة بسيطة ومن غير سيرفر: التحقق كله بيحصل في المتصفح. الرسمة دي بتوضح المسار الكامل لما يكون فيه سيرفر، عشان تفهم مكان كل طبقة.</p>
    </div>;
}

/* ---------- cycle ---------- */

const cycle = [
    { title: 'خطة', num: '1', color: '#c95f5b', from: -80, to: -12 },
    { title: 'تنفيذ', num: '2', color: '#b98935', from: 12, to: 80 },
    { title: 'قياس', num: '3', color: '#22c55e', from: 100, to: 168 },
    { title: 'تصحيح', num: '4', color: '#5c76ad', from: 192, to: 260 },
];

function point(cx: number, cy: number, r: number, deg: number) {
    const rad = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)] as const;
}

export function CycleDiagram() {
    const cx = 170;
    const cy = 150;
    const r = 92;
    return <div className="nrdz-diagram">
        <svg viewBox="0 0 340 300" role="img" aria-label="دورة PDCA: خطة ثم تنفيذ ثم قياس ثم تصحيح، وتتكرر">
            <defs>
                {cycle.map((item) => <marker key={item.num} id={`arrow-${item.num}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill={item.color} />
                </marker>)}
            </defs>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f1f3f5" strokeWidth="14" />
            {cycle.map((item) => {
                const [x1, y1] = point(cx, cy, r, item.from);
                const [x2, y2] = point(cx, cy, r, item.to);
                return <path key={item.num} d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`} fill="none" stroke={item.color} strokeWidth="7" strokeLinecap="round" markerEnd={`url(#arrow-${item.num})`} />;
            })}
            {cycle.map((item) => {
                const mid = (item.from + item.to) / 2;
                const [lx, ly] = point(cx, cy, r + 26, mid);
                return <g key={item.title}>
                    <text x={lx} y={ly} textAnchor="middle" fontSize="14" fontWeight="700" fill="#0b1220">{item.title}</text>
                    <text x={lx} y={ly + 15} textAnchor="middle" fontSize="10" fill="#8b94a3">المرحلة {item.num}</text>
                </g>;
            })}
            <text x={cx} y={cy - 4} textAnchor="middle" fontSize="15" fontWeight="700" fill="#0b1220">دورة واحدة</text>
            <text x={cx} y={cy + 16} textAnchor="middle" fontSize="11" fill="#8b94a3">وبعدها نكرّر</text>
        </svg>
        <p className="nrdz-caption">الدورة بتلف: كل تصحيح بيدخل كخطة جديدة للدورة اللي بعدها.</p>
    </div>;
}

/* ---------- wireframe ---------- */

export function Wireframe() {
    return <div className="nrdz-diagram">
        <svg viewBox="0 0 360 470" role="img" aria-label="مخطط هيكلي لصفحة على الموبايل: شريط علوي، عنوان، وصف، حقلان، زر أساسي، رسالة تأكيد">
            <rect x="60" y="8" width="240" height="452" rx="26" fill="#fbfcfd" stroke="#0b1220" strokeWidth="2" />
            <rect x="150" y="18" width="60" height="6" rx="3" fill="#e3e7ec" />
            <rect x="78" y="40" width="204" height="38" rx="8" fill="#f4f6f8" stroke="#e3e7ec" />
            <text x="270" y="64" textAnchor="end" fontSize="11" fill="#5b6472">الشعار واسم المدرسة</text>
            <rect x="78" y="92" width="150" height="14" rx="4" fill="#0b1220" />
            <rect x="78" y="112" width="110" height="10" rx="4" fill="#c9ced6" />
            <rect x="78" y="132" width="204" height="8" rx="4" fill="#eceff3" />
            <rect x="78" y="146" width="180" height="8" rx="4" fill="#eceff3" />
            <text x="282" y="130" textAnchor="end" fontSize="10" fill="#16a34a">عنوان + وصف قصير</text>
            <rect x="78" y="176" width="60" height="9" rx="4" fill="#5b6472" />
            <rect x="78" y="190" width="204" height="34" rx="8" fill="#fff" stroke="#c9ced6" />
            <text x="270" y="211" textAnchor="end" fontSize="10" fill="#8b94a3">ليبل + حقل</text>
            <rect x="78" y="240" width="60" height="9" rx="4" fill="#5b6472" />
            <rect x="78" y="254" width="204" height="34" rx="8" fill="#fff" stroke="#c9ced6" />
            <rect x="78" y="300" width="204" height="44" rx="12" fill="#16a34a" />
            <text x="180" y="327" textAnchor="middle" fontSize="12" fill="#fff">الزر الأساسي (44 بكسل)</text>
            <rect x="78" y="360" width="204" height="42" rx="10" fill="#ecfdf5" stroke="#22c55e" strokeDasharray="4 4" />
            <text x="180" y="386" textAnchor="middle" fontSize="11" fill="#15803d">رسالة تأكيد بعد الإرسال</text>
            <text x="180" y="432" textAnchor="middle" fontSize="10" fill="#8b94a3">ترتيب واحد: أهم حاجة فوق، والزر قبل النهاية</text>
        </svg>
        <p className="nrdz-caption">المخطط الهيكلي بيرتّب العناصر قبل أي كود: كل مستطيل بقى عنصر حقيقي بعدين.</p>
    </div>;
}

/* ---------- layer picker ---------- */

export function LayerPicker() {
    const [active, setActive] = useState(0);
    const layer = techLayers[active];
    return <>
        <div className="nrdz-picker nrdz-picker--three">
            {techLayers.map((item, index) => <button key={item.tag} type="button" className="nrdz-stage" aria-pressed={index === active}
                onClick={() => setActive(index)}>{item.tag} — {item.title}</button>)}
        </div>
        <div className="nrdz-stage-detail">
            <dl>
                <div>
                    <dt>وظيفتها</dt>
                    <dd>{layer.line}</dd>
                </div>
                <div>
                    <dt>إزاي المستخدم بيحس بيها</dt>
                    <dd>{layer.user}</dd>
                </div>
                <div>
                    <dt>مثال من واجهتنا</dt>
                    <dd>{layer.detail}</dd>
                </div>
            </dl>
        </div>
    </>;
}

/* ---------- journey stepper ---------- */

export function JourneyStepper() {
    const [active, setActive] = useState(0);
    const item = journey[active];
    return <>
        <div className="nrdz-picker">
            {journey.map((step, index) => <button key={step.step} type="button" className="nrdz-stage" aria-pressed={index === active}
                onClick={() => setActive(index)}>{step.step}</button>)}
        </div>
        <div className="nrdz-stage-detail">
            <dl>
                <div>
                    <dt>اللي بيقوله في دماغه</dt>
                    <dd style={{ fontWeight: 700 }}>{item.feel}</dd>
                </div>
                <div>
                    <dt>اللي عملناه عشان نتجنبه</dt>
                    <dd>{item.fix}</dd>
                </div>
            </dl>
        </div>
    </>;
}

/* ---------- metric picker ---------- */

const metricNotes = [
    { how: 'ساعة إيقاف من أول ما الصفحة تفتح لحد ظهور رسالة التأكيد.', why: 'أسرع مؤشر على إن الواجهة مش بتعطّل المستخدم.' },
    { how: 'عدد اللي كمّلوا المهمة من أول محاولة ÷ عدد المشاركين.', why: 'الموقع ممكن يكون سريع وبرضه الناس تسيبه في النص.' },
    { how: 'سؤال واحد بعد التجربة: قيّم من 1 لـ 5.', why: 'الرقم ده بيقيس الإحساس مش السرعة، ومهم للاعتماد على الموقع.' },
    { how: 'عدّاد أخطاء الإدخال في كل 10 محاولات.', why: 'الأخطاء بتكشف غموض التصميم مش غلط المستخدم.' },
];

export function MetricPicker() {
    const [active, setActive] = useState(0);
    return <>
        <div className="nrdz-picker">
            {metrics.map((metric, index) => <button key={metric.name} type="button" className="nrdz-stage" aria-pressed={index === active}
                onClick={() => setActive(index)}>{metric.name}</button>)}
        </div>
        <div className="nrdz-stage-detail">
            <dl>
                <div>
                    <dt>إزاي نقيسه</dt>
                    <dd>{metricNotes[active].how}</dd>
                </div>
                <div>
                    <dt>ليه مهم</dt>
                    <dd>{metricNotes[active].why}</dd>
                </div>
            </dl>
        </div>
    </>;
}

/* ---------- sub-question accordion ---------- */

export function SubQuestions() {
    const [open, setOpen] = useState(0);
    return <div className="nrdz-toggles" style={{ gap: 10 }}>
        {subQuestions.map((item, index) => <div key={item.q} className="nrdz-card nrdz-card--tight">
            <button type="button" className="nrdz-toggle" style={{ border: 0, background: 'transparent', padding: 0, minHeight: 40, width: '100%' }}
                aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
                <span style={{ display: 'flex', gap: 8, alignItems: 'center', textAlign: 'start' }}>
                    <span className="nrdz-num">{index + 1}</span>
                    <span style={{ fontSize: 13, color: 'var(--ink3)' }}>{item.chapter}</span>
                </span>
                <span aria-hidden="true" style={{ color: 'var(--g2)', fontSize: 18 }}>{open === index ? '−' : '+'}</span>
            </button>
            {open === index ? <div style={{ marginBlockStart: 8 }}>
                <p className="nrdz-p" style={{ fontSize: 14.5, color: 'var(--ink)' }}>{item.q}</p>
                <p className="nrdz-p" style={{ fontSize: 13, color: 'var(--g2)', marginBlockStart: 6 }}>المسؤول: {members[index].name} — {members[index].short}</p>
            </div> : null}
        </div>)}
    </div>;
}

/* ---------- curriculum link ---------- */

export function Curriculum({ id }: { id: string }) {
    const item = curriculum[id];
    if (!item) return null;
    return <div className="nrdz-curriculum">
        <div className="nrdz-curriculum-top">
            <span className="nrdz-curriculum-chapter">من المنهج · {item.chapter}</span>
            <span className="nrdz-curriculum-terms">{item.terms.map((term) => <span key={term}>{term}</span>)}</span>
        </div>
        <p>{item.line}</p>
    </div>;
}

/* ---------- comparison ---------- */

export function Compare() {
    return <div className="nrdz-compare">
        {criteria.map((item) => <div className="nrdz-compare-row" key={item.name}>
            <div className="nrdz-compare-head">
                <b>{item.name}</b>
                <span>{item.how}</span>
            </div>
            <div className="nrdz-compare-cells">
                <div className="nrdz-compare-cell">
                    <em>Google</em>
                    <p>{item.google}</p>
                </div>
                <div className="nrdz-compare-cell">
                    <em>Yahoo</em>
                    <p>{item.yahoo}</p>
                </div>
            </div>
        </div>)}
    </div>;
}

/* ---------- CRAP ---------- */

const crapKeys = [
    { key: 'contrast', label: 'التباين' },
    { key: 'repetition', label: 'التكرار' },
    { key: 'alignment', label: 'المحاذاة' },
    { key: 'proximity', label: 'القرب' },
] as const;

type CrapKey = (typeof crapKeys)[number]['key'];

export function CrapDemo() {
    const [on, setOn] = useState<Record<CrapKey, boolean>>({ contrast: false, repetition: false, alignment: false, proximity: false });
    const score = Object.values(on).filter(Boolean).length;
    const classes = ['nrdz-sample'];
    crapKeys.forEach((item) => { if (on[item.key]) classes.push(`is-${item.key}`); });
    return <div className="nrdz-crap-demo">
        <div>
            <div className={classes.join(' ')}>
                <p className="s-head">حفل تكريم الطلاب المتفوقين</p>
                <p className="s-body">بالتعاون مع إدارة المدرسة، وبحضور أولياء الأمور، في قاعة الأنشطة بالدور الأرضي.</p>
                <p className="s-meta">الخميس 5 مساءً — قاعة الأنشطة</p>
                <button type="button" className="s-btn">احجز مكانك</button>
            </div>
            <p className="nrdz-caption">ده نموذج إعلان صغير. شغّل القواعد واحدة واحدة وشوف الفرق.</p>
        </div>
        <div>
            <div className="nrdz-toggles">
                {crapKeys.map((item) => <button key={item.key} type="button" className="nrdz-toggle" aria-pressed={on[item.key]}
                    onClick={() => setOn((current) => ({ ...current, [item.key]: !current[item.key] }))}>
                    <span>{item.label}</span>
                    <span className="nrdz-switch" aria-hidden="true" />
                </button>)}
            </div>
            <p className="nrdz-score" role="status">درجة الوضوح: {score} من 4</p>
        </div>
    </div>;
}

export function CrapList() {
    return <div className="nrdz-grid">
        {crap.map((item) => <Card key={item.tag} tag={item.tag} title={item.title}>
            <p>{item.body}</p>
            <Why label="القاعدة">{item.rule}</Why>
        </Card>)}
    </div>;
}

/* ---------- PDCA stepper ---------- */

export function PdcaStepper() {
    const [active, setActive] = useState(0);
    const stage = stages[active];
    return <>
        <div className="nrdz-picker">
            {stages.map((item, index) => <button key={item.key} type="button" className="nrdz-stage" aria-pressed={index === active}
                onClick={() => setActive(index)}>{item.title}</button>)}
        </div>
        <div className="nrdz-stage-detail">
            <dl>
                <div>
                    <dt>بنعمل إيه في المرحلة دي</dt>
                    <dd>{stage.do}</dd>
                </div>
                <div>
                    <dt>مثال من مشروعنا</dt>
                    <dd>{stage.example}</dd>
                </div>
                <div>
                    <dt>اللي بيخرج منها</dt>
                    <dd>{stage.out}</dd>
                </div>
            </dl>
        </div>
    </>;
}

/* ---------- lab ---------- */

export function LabDemo() {
    const [version, setVersion] = useState<'v1' | 'v3'>('v1');
    const [name, setName] = useState('');
    const [grade, setGrade] = useState('');
    const [tried, setTried] = useState(false);
    const [sent, setSent] = useState(false);

    const nameError = version === 'v3' && tried && name.trim().length === 0;
    const gradeError = version === 'v3' && tried && grade.trim().length === 0;

    function submit() {
        setTried(true);
        if (version === 'v1') {
            return;
        }
        if (name.trim().length > 0 && grade.trim().length > 0) {
            setSent(true);
        }
    }

    function switchTo(next: 'v1' | 'v3') {
        setVersion(next);
        setTried(false);
        setSent(false);
    }

    return <div className="nrdz-lab">
        <div className="nrdz-lab-bar">
            <button type="button" className="nrdz-btn" aria-pressed={version === 'v1'} onClick={() => switchTo('v1')}>النسخة الأولى</button>
            <button type="button" className="nrdz-btn" aria-pressed={version === 'v3'} onClick={() => switchTo('v3')}>بعد ثلاث دورات</button>
        </div>
        <div className={version === 'v1' ? 'nrdz-screen v1' : 'nrdz-screen v3'}>
            <h4>طلب الاشتراك في نشاط المدرسة</h4>
            <p className="s-desc">اكتب اسمك وصفك، وبعدها اضغط إرسال.</p>
            <div className="nrdz-field">
                {version === 'v3' ? <label htmlFor="nrdz-name">الاسم</label> : null}
                <input id="nrdz-name" value={name} placeholder={version === 'v1' ? 'الاسم' : 'اكتب اسمك بالكامل'}
                    className={nameError ? 'is-error' : ''} aria-invalid={nameError}
                    onChange={(event) => { setName(event.target.value); setSent(false); }} />
                {nameError ? <span className="nrdz-err">الاسم مطلوب.</span> : null}
            </div>
            <div className="nrdz-field">
                {version === 'v3' ? <label htmlFor="nrdz-grade">الصف</label> : null}
                <input id="nrdz-grade" value={grade} placeholder={version === 'v1' ? 'الصف' : 'مثال: 2-3'}
                    className={gradeError ? 'is-error' : ''} aria-invalid={gradeError}
                    onChange={(event) => { setGrade(event.target.value); setSent(false); }} />
                {gradeError ? <span className="nrdz-err">الصف مطلوب.</span> : null}
            </div>
            <button type="button" className="nrdz-submit" onClick={submit}>إرسال الطلب</button>
            {version === 'v3' && sent ? <div className="nrdz-success" role="status">تم تسجيل طلبك. رقم الطلب: 2041. هيتواصل معاك رائد النشاط.</div> : null}
            {version === 'v1' && tried ? <p className="nrdz-caption">مفيش أي رسالة ظهرت. المستخدم مش عارف طلبه اتسجل ولا لأ.</p> : null}
        </div>
        <div className="nrdz-lab-changes">
            {version === 'v1'
                ? <p>النسخة الأولى: مفيش ليبل، زر صغير، نص باهت، ومفيش تأكيد بعد الإرسال. ده اللي قِسناه في البداية.</p>
                : <p>بعد ثلاث دورات: ليبل واضح، حقول 44 بكسل، تحقق فوري، ورسالة تأكيد فيها رقم الطلب.</p>}
        </div>
    </div>;
}

/* ---------- PDCA loop centrepiece ---------- */

const stageKeys = [
    { key: 'plan', label: 'خطة' },
    { key: 'do', label: 'تنفيذ' },
    { key: 'check', label: 'قياس' },
    { key: 'act', label: 'تصحيح' },
] as const;

type StageKey = (typeof stageKeys)[number]['key'];

function MiniScreen({ round }: { round: number }) {
    const labels = round >= 1;
    const big = round >= 1;
    const error = round === 2;
    const success = round === 3;
    return <div className="nrdz-mini">
        <div className="nrdz-mini-head">طلب الاشتراك في نشاط المدرسة</div>
        <div className="nrdz-mini-desc">اكتب اسمك وصفك، وبعدها اضغط إرسال.</div>
        <div className="nrdz-mini-field">
            {labels ? <span className="nrdz-mini-label">الاسم</span> : null}
            <div className={error ? 'nrdz-mini-input is-bad' : 'nrdz-mini-input'}>{labels ? '' : 'الاسم'}</div>
            {error ? <span className="nrdz-mini-err">الاسم مطلوب.</span> : null}
        </div>
        <div className="nrdz-mini-field">
            {labels ? <span className="nrdz-mini-label">الصف</span> : null}
            <div className="nrdz-mini-input">{labels ? '2 - 3' : 'الصف'}</div>
        </div>
        <div className={big ? 'nrdz-mini-btn is-big' : 'nrdz-mini-btn'}>إرسال الطلب</div>
        {success ? <div className="nrdz-mini-ok">تم تسجيل طلبك — رقم الطلب 2041</div> : null}
    </div>;
}

export function PdcaLoop() {
    const [round, setRound] = useState(0);
    const [stage, setStage] = useState<StageKey>('plan');
    const item = pdcaLoop[round];
    const previous = round === 0 ? null : pdcaLoop[round - 1];
    return <div className="nrdz-loop">
        <div className="nrdz-loop-rounds" role="group" aria-label="دورات التحسين">
            {pdcaLoop.map((entry, index) => <button key={entry.round} type="button" className="nrdz-round" aria-pressed={index === round}
                onClick={() => setRound(index)}>
                <span>{entry.round}</span>
                <small>{entry.short}</small>
            </button>)}
        </div>

        <div className="nrdz-loop-body">
            <div>
                <div className="nrdz-picker nrdz-picker--three" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
                    {stageKeys.map((entry) => <button key={entry.key} type="button" className="nrdz-stage" aria-pressed={stage === entry.key}
                        onClick={() => setStage(entry.key)}>{entry.label}</button>)}
                </div>
                <div className="nrdz-stage-detail" style={{ marginBlockEnd: 0 }}>
                    <dl>
                        <div>
                            <dt>{item.round} — مرحلة {stageKeys.find((entry) => entry.key === stage)?.label}</dt>
                            <dd>{item.stages[stage]}</dd>
                        </div>
                    </dl>
                </div>
            </div>

            <div className="nrdz-loop-side">
                <MiniScreen round={item.screen} />
                <div className="nrdz-loop-metrics">
                    <div className="nrdz-loop-metric">
                        <span>زمن المهمة</span>
                        <b>{item.time}<small> ث</small></b>
                        {previous ? <em>{previous.time > item.time ? `أسرع ${previous.time - item.time} ث` : `أبطأ ${item.time - previous.time} ث`}</em> : <em>نقطة البداية</em>}
                    </div>
                    <div className="nrdz-loop-metric">
                        <span>نسبة الإتمام</span>
                        <b>{item.done}<small>%</small></b>
                        {previous ? <em>{item.done >= previous.done ? `+${item.done - previous.done} نقطة` : `${item.done - previous.done} نقطة`}</em> : <em>نقطة البداية</em>}
                    </div>
                </div>
            </div>
        </div>
        <p className="nrdz-caption">اختار دورة، وبعدها اختار مرحلة من الأربعة: كل خلية فيها اللي حصل فعلًا في الدورة دي، والواجهة على اليمين بتتغير معاها.</p>
    </div>;
}

/* ---------- the car: HTML / CSS / JS ---------- */

const carLayers = [
    { key: 'html', label: 'HTML', role: 'الهيكل', note: 'HTML بيعمل هيكل العربية: العجل، الشبابيك، والبدن. من غير HTML مفيش حاجة أصلًا على الشاشة.' },
    { key: 'css', label: 'CSS', role: 'الشكل', note: 'CSS بيدّي العربية لونها وشكلها: دهان، شبابيك، وخطوط نضيفة. نفس الهيكل، بس مريح للعين.' },
    { key: 'js', label: 'JS', role: 'الحركة', note: 'JavaScript بيخليها تتحرك: بيغيّر العناصر مع الوقت، وبيرد على المستخدم.' },
] as const;

type CarKey = (typeof carLayers)[number]['key'];

export function CarDemo() {
    const [on, setOn] = useState<Record<CarKey, boolean>>({ html: true, css: false, js: false });
    const [focus, setFocus] = useState<CarKey>('html');
    const classes = ['nrdz-car'];
    if (on.css) classes.push('is-css');
    if (on.js) classes.push('is-js');
    const active = carLayers.find((layer) => layer.key === focus)!;

    function toggle(key: CarKey) {
        setFocus(key);
        setOn((current) => ({ ...current, [key]: !current[key] }));
    }

    return <div className="nrdz-lab">
        <div className="nrdz-lab-bar">
            {carLayers.map((layer) => <button key={layer.key} type="button" className="nrdz-btn" aria-pressed={on[layer.key]}
                onClick={() => toggle(layer.key)}>
                {layer.label} <span style={{ fontSize: 11, opacity: 0.7 }}>— {layer.role}</span>
            </button>)}
        </div>

        <div className={classes.join(' ')}>
            <svg viewBox="0 0 420 220" role="img" aria-label="عربية بتتبني بثلاث طبقات: الهيكل بـ HTML، الشكل بـ CSS، والحركة بـ JavaScript">
                <defs>
                    <linearGradient id="nrdzPaint" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#4ade80" />
                        <stop offset="1" stopColor="#15803d" />
                    </linearGradient>
                </defs>
                <line className="car-road" x1="10" y1="192" x2="410" y2="192" stroke="#d6dbe2" strokeWidth="3" strokeDasharray="18 14" strokeLinecap="round" />
                <ellipse className="car-shadow" cx="212" cy="190" rx="150" ry="8" />
                <g className="car-rig" style={{ display: on.html ? 'block' : 'none' }}>
                    <path className="car-body" d="M 56 160 L 56 132 Q 56 118 72 115 L 138 106 L 170 76 Q 178 66 192 66 L 262 66 Q 276 66 284 76 L 314 108 L 356 116 Q 370 119 370 132 L 370 160 Z" />
                    <path className="car-window" d="M 186 76 L 216 76 L 216 104 L 166 104 Z" />
                    <path className="car-window" d="M 226 76 L 256 76 L 286 104 L 226 104 Z" />
                    <circle className="car-wheel" cx="130" cy="160" r="24" />
                    <circle className="car-wheel" cx="320" cy="160" r="24" />
                    <circle className="car-hub" cx="130" cy="160" r="9" />
                    <circle className="car-hub" cx="320" cy="160" r="9" />
                    <circle className="car-light" cx="366" cy="126" r="5" />
                    <g className="car-speed">
                        <line x1="18" y1="120" x2="44" y2="120" />
                        <line x1="26" y1="134" x2="48" y2="134" />
                    </g>
                </g>
            </svg>
        </div>

        <div className="nrdz-stage-detail" style={{ marginBlock: '10px 0' }}>
            <dl>
                <div>
                    <dt>{active.label} — {active.role}</dt>
                    <dd>{active.note}</dd>
                </div>
            </dl>
        </div>
        <p className="nrdz-caption">نفس العربية. دوس على الطبقة تشيلها وتشوف إيه اللي ناقص. الترتيب اللي بنشتغل بيه: هيكل، وبعده شكل، وبعده حركة.</p>
    </div>;
}

/* ---------- file links ---------- */

export function fileHref(name: string) {
    const search = typeof window === 'undefined' || !window.location ? '' : window.location.search;
    return name + search;
}
