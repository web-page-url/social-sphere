
import React, { useState } from 'react';
import type { Tone } from '../types';
import { TONES } from '../constants';
import { SparklesIcon } from './icons';

interface ContentInputProps {
    onGenerate: (idea: string, tone: Tone) => void;
    isLoading: boolean;
}

export const ContentInput: React.FC<ContentInputProps> = ({ onGenerate, isLoading }) => {
    const [idea, setIdea] = useState<string>('');
    const [tone, setTone] = useState<Tone>(TONES[0]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onGenerate(idea, tone);
    };

    return (
        <div className="max-w-3xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-slate-200">
            <form onSubmit={handleSubmit}>
                <div className="mb-6">
                    <label htmlFor="idea" className="block text-lg font-semibold text-slate-700 mb-2">
                        Your Content Idea
                    </label>
                    <textarea
                        id="idea"
                        value={idea}
                        onChange={(e) => setIdea(e.target.value)}
                        placeholder="e.g., The launch of our new eco-friendly product line"
                        className="w-full h-28 p-3 text-slate-700 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-none"
                        disabled={isLoading}
                    />
                </div>

                <div className="mb-6">
                    <h3 className="text-lg font-semibold text-slate-700 mb-3">Choose a Tone</h3>
                    <div className="flex flex-wrap gap-2">
                        {TONES.map((t) => (
                            <button
                                key={t}
                                type="button"
                                onClick={() => setTone(t)}
                                disabled={isLoading}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                                    tone === t
                                        ? 'bg-indigo-600 text-white shadow-md'
                                        : 'bg-white text-slate-600 border border-slate-300 hover:bg-slate-100'
                                } disabled:opacity-50 disabled:cursor-not-allowed`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isLoading || !idea}
                    className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 disabled:bg-slate-400 disabled:cursor-not-allowed shadow-sm"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating...
                        </>
                    ) : (
                        <>
                            <SparklesIcon className="w-5 h-5" />
                            Generate Content
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};
