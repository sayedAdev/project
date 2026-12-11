import type { ReactNode } from 'react';

/* بدائل محلية لمكوّنات الاستضافة، عشان المشروع يشتغل لوحده بـ React عادي */

export function FileCard({ children, lang, dir }: { children: ReactNode; lang?: string; dir?: 'rtl' | 'ltr' }) {
    return <div className="file-card" lang={lang} dir={dir}>{children}</div>;
}

export function Closing({ children }: { children: ReactNode }) {
    return <p className="file-closing">{children}</p>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
    return <a href={href} target="_blank" rel="noreferrer">{children}</a>;
}

type Bar = { label: string; value: number; valueLabel?: string; highlight?: boolean };

export function BarChart({ label, data }: { label: string; data: Bar[] }) {
    const max = Math.max(...data.map((item) => item.value), 1);
    return <div className="nrdz-chart" role="group" aria-label={label}>
        <p className="nrdz-chart-label">{label}</p>
        {data.map((item) => <div className="nrdz-chart-row" key={item.label}>
            <span className="nrdz-chart-name">{item.label}</span>
            <span className="nrdz-chart-track">
                <span className={item.highlight ? 'nrdz-chart-fill is-hi' : 'nrdz-chart-fill'} style={{ width: `${Math.round((item.value / max) * 100)}%` }} />
            </span>
            <span className="nrdz-chart-value">{item.valueLabel ?? item.value}</span>
        </div>)}
    </div>;
}
