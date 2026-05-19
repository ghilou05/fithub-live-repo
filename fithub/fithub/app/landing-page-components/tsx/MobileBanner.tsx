export default function MobileBanner() {
    return (
        <div className="mobile-banner">
            <div className="mobile-banner__text">
                <div className="mobile-banner__text__title">FITHUB <br />in your pocket</div>
                <div className="mobile-banner__text__desc">Your performance data never stops moving. Whether you're in the gym or at your desk, the FITHUB web and mobile apps stay in sync. Log a set on your phone and see the analysis instantly on the big screen</div>
                <div className="mobile-banner__text__download-logos"></div>
            </div>
            <div className="mobile-banner__image">
                <div className="flex-1 relative">
{/* <!-- Decorative Glow --> */}
<div className="absolute inset-0 bg-brand-lime/20 blur-[120px] rounded-full scale-75"></div>
{/* <!-- Phone Frame --> */}
<div className="relative mx-auto w-[280px] h-[580px] bg-black rounded-[3rem] border-8 border-brand-border shadow-2xl overflow-hidden ring-1 ring-brand-lime/20">
{/* <!-- Notch --> */}
<div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20"></div>
{/* <!-- App Content Mockup --> */}
<div className="h-full bg-brand-dark p-6 pt-12">
<div className="flex items-center justify-between mb-8">
<div className="w-6 h-6 bg-brand-lime rounded flex items-center justify-center">
<svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20"><path d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
</div>
<div className="w-8 h-8 rounded-full bg-brand-border"></div>
</div>
<div className="space-y-6">
<div className="h-4 w-32 bg-brand-border rounded"></div>
<div className="h-32 w-full bg-brand-surface rounded-xl border border-brand-border p-4 flex flex-col justify-end">
<div className="h-4 w-2/3 bg-brand-lime/20 rounded mb-2"></div>
<div className="h-6 w-1/2 bg-brand-lime rounded"></div>
</div>
<div className="grid grid-cols-2 gap-4">
<div className="h-24 bg-brand-surface rounded-xl border border-brand-border"></div>
<div className="h-24 bg-brand-surface rounded-xl border border-brand-border"></div>
</div>
<div className="h-40 bg-brand-surface rounded-xl border border-brand-border relative overflow-hidden">
<div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-brand-lime/10 to-transparent"></div>
</div>
</div>
</div>
</div>
</div>
            </div>
        </div>
    )
}