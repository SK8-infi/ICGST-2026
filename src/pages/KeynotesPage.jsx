import { useState } from 'react';
import HeroSection from '../components/home/HeroSection';
import { keynoteTalks } from '../data/keynotesData';

export default function KeynotesPage() {
    return (
        <div className="bg-neutral-50 pb-16">
            <HeroSection
                title="Keynote Talks"
                subtitle="Distinguished speakers at ICGST-2026."
            />

            <section className="py-8 md:py-10">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 text-center">
                        Keynotes Delivered at ICGST-2026
                    </h2>
                    {keynoteTalks.map((talk) => (
                        <KeynoteCard key={talk.id} talk={talk} />
                    ))}
                </div>
            </section>
        </div>
    );
}

function SpeakerPhoto({ talk }) {
    const [failed, setFailed] = useState(false);
    const initials = talk.speaker
        .split(' ')
        .filter((w) => !['Dr.', 'Prof.'].includes(w))
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="w-44 h-52 md:w-48 md:h-56 rounded-xl border border-slate-200/80 shadow-sm overflow-hidden bg-slate-50 flex items-center justify-center flex-shrink-0">
            {talk.image && !failed ? (
                <img
                    src={talk.image}
                    alt={talk.speaker}
                    onError={() => setFailed(true)}
                    className="w-full h-full object-cover object-top"
                />
            ) : (
                <span className="text-slate-700 font-bold text-3xl">{initials}</span>
            )}
        </div>
    );
}

function KeynoteCard({ talk }) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start hover:shadow-md transition-shadow">
            <div className="flex flex-col items-center text-center gap-3">
                <SpeakerPhoto talk={talk} />
                <div className="max-w-[12rem]">
                    {talk.profileUrl ? (
                        <a href={talk.profileUrl} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-neutral-900 hover:text-primary-600 transition-colors">
                            {talk.speaker}
                        </a>
                    ) : (
                        <h3 className="text-lg font-bold text-neutral-900">{talk.speaker}</h3>
                    )}
                    <p className="text-sm text-neutral-600 leading-snug mt-1">{talk.affiliation}</p>
                </div>
            </div>

            <div className="flex-1 text-left">
                <p className="text-xs font-bold text-primary-700 uppercase tracking-wider mb-2">{talk.talkLabel}</p>
                <h2 className="text-xl md:text-2xl font-bold text-neutral-900 leading-snug mb-4">{talk.title}</h2>
                <ul className="text-sm text-neutral-700 space-y-1 mb-4">
                    <li><span className="font-semibold">When:</span> {talk.day}, {talk.time}</li>
                </ul>
                <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider mb-1">About the speaker</h3>
                <p className="text-sm md:text-base text-neutral-700 leading-relaxed">{talk.bio}</p>
            </div>
        </div>
    );
}
