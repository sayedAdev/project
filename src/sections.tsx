import { BarChart, TextLink } from './kit';
import { crud, goals, hypothesis, inferences, limits, members, metrics, persona, project, qualitative, recommendations, sources, timeline } from './content';
import { CarDemo, Card, Compare, CrapDemo, CrapList, Curriculum, CycleDiagram, DataFlow, JourneyStepper, LabDemo, MetricPicker, PanelHead, PdcaLoop, Rows, Stat, SubQuestions, Why, Wireframe, fileHref } from './ui';

const stageNames = ['البداية', 'دورة 1', 'دورة 2', 'دورة 3'];

export function QuestionSection() {
    return <section className="nrdz-panel">
        <PanelHead num="01" title="إيه اللي بندرسه، وليه" summary="سؤال رئيسي واحد، وخمسة أسئلة فرعية من خطة المشروع، وفرضية بنختبرها." />
        <div className="nrdz-grid">
            <Card title="المشكلة اللي بدأنا منها">
                <p>مواقع كتير بتتبني مرة واحدة وبعدها بتتساب. المستخدم بيدخل، بيتلخبط، ويمشي، ومحدش بيسأله ليه.</p>
                <Why label="يعني إيه">الفرق بين موقع مريح وموقع متعب مش في عدد المميزات، في تفاصيل صغيرة محدش قاسها.</Why>
            </Card>
            <Card title="ليه اخترنا المشروع ده">
                <p>الواجهة البسيطة بتخلينا نقيس كل تعديل لوحده، وPDCA طريقة مجرّبة في إدارة الجودة.</p>
                <Why label="سؤالنا">هل الدورة دي بتنفع في البرمجة زي ما بتنفع في المصانع؟</Why>
            </Card>
        </div>

        <div className="nrdz-question"><span>السؤال الرئيسي</span><p>{project.question}</p></div>

        <h3 className="nrdz-h3" style={{ marginTop: 24 }}>الأسئلة الفرعية</h3>
        <p className="nrdz-p nrdz-muted">خمسة أسئلة من خطة المشروع. دوس على أي سؤال يفتحلك نصه كامل والمسؤول عنه.</p>
        <SubQuestions />

        <h3 className="nrdz-h3" style={{ marginTop: 24 }}>أهداف البحث</h3>
        <ul className="nrdz-list nrdz-list--num">{goals.map((goal) => <li key={goal}>{goal}</li>)}</ul>

        <Why label="فرضية البحث">{hypothesis}</Why>
        <Curriculum id="question" />
    </section>;
}

export function TeamSection() {
    return <section className="nrdz-panel">
        <PanelHead num="02" title="الفريق والخطة" summary="خمسة أعضاء، مهمة عملية لكل واحد، وخطة زمنية من ديسمبر لحد مارس." />
        <div className="nrdz-grid">
            {members.map((member, index) => <div className="nrdz-member" key={member.name}>
                <div className="nrdz-avatar" aria-hidden="true">{['س', 'م', 'م', 'أ', 'ي'][index]}</div>
                <div>
                    <div className="nrdz-member-name">{member.name}</div>
                    <div className="nrdz-member-tag">{member.short}</div>
                    <div className="nrdz-member-axis">{member.axis}</div>
                </div>
            </div>)}
        </div>

        <Rows two rows={[
            { key: 'اسم الفريق', values: [project.team] },
            { key: 'الفصل', values: [project.klass] },
            { key: 'المادة', values: [project.subject] },
            { key: 'المدرسة', values: [project.school] },
            { key: 'الإدارة التعليمية', values: [project.admin] },
        ]} />

        <h3 className="nrdz-h3">الخطة الزمنية</h3>
        <div className="nrdz-timeline">
            {timeline.map((item) => <div className="nrdz-tl-item" key={item.date}>
                <div className="nrdz-tl-date">{item.date}</div>
                <div className="nrdz-tl-work">{item.work}</div>
            </div>)}
        </div>
        <Curriculum id="team" />
    </section>;
}

export function TechSection() {
    return <section className="nrdz-panel">
        <PanelHead num="03" title="HTML و CSS و JavaScript" summary="تلات طبقات بتتبني فوق بعض. جرّب بنفسك: شيل طبقة وشوف العربية بقت إيه." />
        <CarDemo />
        <h3 className="nrdz-h3">وبعدين الطلب بيمشي إزاي؟</h3>
        <p className="nrdz-p">الواجهة مش آخر المحطة. دوس «الخطوة اللي بعدها» وامشي مع الطلب من الإصبع لحد قاعدة البيانات ورجوعه للتأكيد.</p>
        <DataFlow />
        <Card tag="CRUD" title={crud.title}>
            <p>{crud.body}</p>
        </Card>
        <div style={{ marginTop: 14 }}>
            <Card title="ليه التقسيم ده مهم في بحثنا؟">
                <p>لأن كل تعديل في PDCA بيقع في طبقة معينة: تكبير الزر CSS، التحقق الفوري JavaScript، وترتيب الحقول HTML.</p>
                <Why label="الخلاصة">التحسين مش لازم يكون إعادة بناء، ومش لازم يلمس كل حاجة.</Why>
            </Card>
        </div>
        <Curriculum id="tech" />
    </section>;
}

export function UserSection() {
    return <section className="nrdz-panel">
        <PanelHead num="04" title="المستخدم قبل الكود" summary="شخصية المستخدم والمخطط الهيكلي: القرارين اللي قبل أول سطر كود." />
        <div className="nrdz-grid">
            <Card tag="User Persona" title={`${persona.name} — ${persona.meta}`}>
                <p>{persona.context}</p>
                <Why label="الجملة اللي بتلخّصه">«{persona.quote}»</Why>
            </Card>
            <Card title="أهدافه وإحباطاته">
                <ul className="nrdz-list">
                    {persona.goals.map((goal) => <li key={goal}>{goal}</li>)}
                </ul>
                <ul className="nrdz-list" style={{ marginTop: 10 }}>
                    {persona.pains.map((pain) => <li key={pain}>{pain}</li>)}
                </ul>
            </Card>
        </div>

        <h3 className="nrdz-h3">المخطط الهيكلي (Wireframe)</h3>
        <p className="nrdz-p">رسمنا الصفحة قبل الكود: كل مستطيل هنا بقى عنصر حقيقي بعدين، وكل قرار في الرسم له سبب من شخصية المستخدم.</p>
        <Wireframe />

        <h3 className="nrdz-h3">رحلة المستخدم في أربع خطوات</h3>
        <p className="nrdz-p">دوس على أي خطوة وشوف المستخدم بيقول إيه في دماغه، واللي عملناه عشان نتجنبه.</p>
        <JourneyStepper />
        <Curriculum id="user" />
    </section>;
}

export function CrapSection() {
    return <section className="nrdz-panel">
        <PanelHead num="05" title="أربع قواعد للتصميم" summary="مبادئ CRAP مش ذوق شخصي، دول قواعد بتخلي الواجهة مفهومة من غير شرح." />
        <CrapList />
        <h3 className="nrdz-h3">جرّبها بنفسك</h3>
        <p className="nrdz-p">النموذج ده صغير، بس الفرق بين أول نسخة وآخر نسخة هو نفس الفرق اللي قِسناه في الموقع.</p>
        <CrapDemo />
        <Why label="علاقة القواعد بالوصولية">التباين مش رفاهية: نسبة 4.5:1 هي الحد الأدنى في معايير WCAG للنص العادي، وأحجام اللمس 44 بكسل بتفرق مع أي مستخدم على الموبايل.</Why>
        <Curriculum id="crap" />
    </section>;
}

export function MeasureSection() {
    return <section className="nrdz-panel">
        <PanelHead num="06" title="إزاي نعرف إن الموقع نجح" summary="مقياس كمي ومقياس نوعي، واستبيان قصير بيقارن بين موقعين." />
        <div className="nrdz-grid">
            <Card title="قياس كمي (أرقام)">
                <ul className="nrdz-list">
                    <li>زمن التحميل وزمن إكمال المهمة.</li>
                    <li>نسبة اللي كمّلوا المهمة من أول محاولة.</li>
                    <li>عدد أخطاء الإدخال في 10 محاولات.</li>
                    <li>درجة SUS من 100 (عشرة أسئلة).</li>
                </ul>
            </Card>
            <Card title="قياس نوعي (كلام)">
                <ul className="nrdz-list">
                    <li>ملاحظة مباشرة: المستخدم بيعمل إيه فعلًا.</li>
                    <li>«فكّر بصوت عالي» وقت الاستخدام.</li>
                    <li>استبيان إلكتروني قصير بعد التجربة.</li>
                    <li>تسجيل الملاحظات المتكررة وترتيبها.</li>
                </ul>
            </Card>
        </div>

        <h3 className="nrdz-h3">المقاييس الأربعة بالتفصيل</h3>
        <p className="nrdz-p">دوس على أي مقياس تعرف إزاي نقيسه وليه مهم.</p>
        <MetricPicker />

        <h3 className="nrdz-h3">مقارنة موقعين: Google و Yahoo</h3>
        <p className="nrdz-p">الاستبيان بيقيس نفس الأسئلة على الموقعين: سرعة التحميل، سهولة التنقل، والتغذية الراجعة، وبعده سؤالان عن الإيجابيات والسلبيات والاقتراحات.</p>
        <Compare />
        <p className="nrdz-note">الملاحظات دي أولية من استخدام الفريق للموقعين، وبتتأكد بإجابات الاستبيان (5 إلى 10 مشاركين) قبل ما تتكتب في التقرير النهائي.</p>
        <Curriculum id="measure" />
    </section>;
}

export function PdcaSection() {
    return <section className="nrdz-panel">
        <PanelHead num="07" title="دورة التحسين المستمر" summary="خطط، نفّذ، تحقق، تطور. الدورة بتتكرر، والواجهة بتتحسن معاها." />
        <CycleDiagram />
        <h3 className="nrdz-h3">الدورة وهي بتشتغل على واجهتنا</h3>
        <p className="nrdz-p">اختار دورة، وبعدها مرحلة من الأربعة. هتشوف اللي حصل فعلًا، والواجهة بتتغير مع كل دورة.</p>
        <PdcaLoop />
        <h3 className="nrdz-h3">جرّب الواجهة بنفسك</h3>
        <p className="nrdz-p">نفس الفورم اللي قِسناه، في نسختين: الأولانية قبل أي تحسين، والتانية بعد تلات دورات.</p>
        <LabDemo />
        <Why label="ملاحظة على الأرقام">أرقام الدورات هنا نموذج توضيحي لطريقة القياس والعرض. اللي بيتثبت في التقرير هو نتايج الاستبيان الفعلي بنفس المقاييس.</Why>
        <Curriculum id="pdca" />
    </section>;
}

export function ResultsSection() {
    return <section className="nrdz-panel">
        <PanelHead num="08" title="الأرقام بعد كل دورة" summary="نفس المهمة، نفس عدد المستخدمين، ونفس المقاييس: الفرق هو اللي بيحكي." />
        <Why label="ملاحظة على الأرقام">الأرقام اللي تحت نموذج توضيحي لطريقة العرض (10 مستخدمين في كل قياس). بتتستبدل بنتايج الاستبيان الحقيقي بعد جمع الردود، والمقاييس نفسها هي اللي هتفضل.</Why>
        <div className="nrdz-charts">
            {metrics.map((metric) => <div key={metric.name}>
                <BarChart label={`${metric.name} (${metric.unit})`} data={metric.values.map((value, index) => ({
                    label: stageNames[index],
                    value,
                    valueLabel: `${value} ${metric.unit === '%' ? '%' : ''}`.trim(),
                    highlight: index === metric.values.length - 1,
                }))} />
            </div>)}
        </div>

        <h3 className="nrdz-h3">الملخص في جدول</h3>
        <Rows rows={metrics.map((metric) => ({
            key: metric.name,
            values: [`${metric.values[0]} ${metric.unit}`, `${metric.values[metric.values.length - 1]} ${metric.unit}`],
        }))} />

        <h3 className="nrdz-h3">اللي سمعناه من المستخدمين</h3>
        <p className="nrdz-p">دي أمثلة على نوع الملاحظات اللي بنسجلها في القياس النوعي، وكل ملاحظة بترتبط بتعديل في الدورة اللي بعدها.</p>
        <ul className="nrdz-list">{qualitative.map((item) => <li key={item}>{item}</li>)}</ul>
        <Curriculum id="results" />
    </section>;
}

export function InferenceSection() {
    return <section className="nrdz-panel">
        <PanelHead num="09" title="إيه اللي فهمناه" summary="الاستدلالات اللي طلعت من التجربة، والتوصيات العملية، وحدود البحث بصراحة." />
        <div className="nrdz-grid" style={{ gridTemplateColumns: '1fr' }}>
            {inferences.map((item) => <div className="nrdz-card nrdz-card--sand" key={item.seen}>
                <p className="nrdz-tag">اللي شفناه</p>
                <p className="nrdz-p" style={{ color: 'var(--ink)' }}>{item.seen}</p>
                <Why label="يعني إيه">{item.means}</Why>
            </div>)}
        </div>

        <h3 className="nrdz-h3">التوصيات</h3>
        <ul className="nrdz-list nrdz-list--num">{recommendations.map((item) => <li key={item}>{item}</li>)}</ul>

        <h3 className="nrdz-h3">حدود البحث</h3>
        <ul className="nrdz-list">{limits.map((item) => <li key={item}>{item}</li>)}</ul>

        <div className="nrdz-grid" style={{ marginTop: 18 }}>
            <Stat value="4" unit="مقاييس" label="زمن، إتمام، أخطاء، رضا" />
            <Stat value="3" unit="دورات" label="كل دورة بتعديل واحد واضح" />
        </div>
        <Curriculum id="inference" />
    </section>;
}

export function SourcesSection() {
    return <section className="nrdz-panel">
        <PanelHead num="10" title="المصادر والتحميل" summary="المراجع اللي اعتمدنا عليها، وملف البحث كامل، وكود الموقع." />
        <div className="nrdz-downloads">
            <a className="nrdz-btn nrdz-btn--primary nrdz-btn--download" href={fileHref('nrdz-research.pdf')}>
                <span style={{ fontFamily: 'var(--display)', fontSize: 15 }}>تحميل البحث كامل</span>
                <span>PDF · 9 صفحات</span>
            </a>
            <a className="nrdz-btn nrdz-btn--download" href={fileHref('nrdz-source.zip')}>
                <span style={{ fontFamily: 'var(--display)', fontSize: 15 }}>كود الموقع</span>
                <span>ZIP</span>
            </a>
        </div>
        <div className="nrdz-sources">
            {sources.map((source) => <div className="nrdz-source" key={source.title}>
                {source.url ? <TextLink href={source.url}>{source.title}</TextLink> : <span className="nrdz-strong">{source.title}</span>}
                <span>{source.note}</span>
            </div>)}
        </div>
        <Why label="إزاي تقرا الموقع ده">كل محور في صفحة لوحده. لو بتشرح قدام الفصل، امشي بالترتيب من 01 لـ 10، وكل صفحة فيها فكرة واحدة وأرقامها. ملف الـ PDF هو نفس البحث مكتوب كنص كامل.</Why>
        <Curriculum id="sources" />
    </section>;
}
