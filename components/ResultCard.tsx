
import React, { useState, useEffect } from 'react';
import type { SocialPost, Platform } from '../types';
import { PLATFORM_CONFIG } from '../constants';
import { CopyIcon, CheckIcon } from './icons';

interface ResultCardProps {
    platform: Platform;
    content?: SocialPost;
    isLoading: boolean;
}

const SkeletonLoader: React.FC = () => (
    <div className="animate-pulse">
        <div className="bg-slate-300 rounded-lg aspect-video w-full mb-4"></div>
        <div className="space-y-3">
            <div className="h-2 bg-slate-300 rounded"></div>
            <div className="h-2 bg-slate-300 rounded"></div>
            <div className="grid grid-cols-3 gap-4">
                <div className="h-2 bg-slate-300 rounded col-span-2"></div>
                <div className="h-2 bg-slate-300 rounded col-span-1"></div>
            </div>
            <div className="h-2 bg-slate-300 rounded"></div>
        </div>
    </div>
);

export const ResultCard: React.FC<ResultCardProps> = ({ platform, content, isLoading }) => {
    const [isCopied, setIsCopied] = useState(false);
    const config = PLATFORM_CONFIG[platform];
    const IconComponent = config.icon;

    useEffect(() => {
        if (!isLoading) {
            setIsCopied(false);
        }
    }, [isLoading]);
    
    const handleCopy = () => {
        if (content?.text) {
            navigator.clipboard.writeText(content.text);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }
    };

    const aspectRatioClass = {
        '1:1': 'aspect-square',
        '16:9': 'aspect-video',
        '4:3': 'aspect-[4/3]',
    }[config.aspectRatio];

    return (
        <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-xl">
            <div className="p-5">
                <div className="flex items-center gap-3 mb-4">
                    <IconComponent className="w-7 h-7" />
                    <h3 className="text-xl font-bold text-slate-800">{config.name}</h3>
                </div>

                {isLoading ? (
                    <SkeletonLoader />
                ) : content ? (
                    <div>
                        <div className={`w-full rounded-lg overflow-hidden mb-4 bg-slate-200 ${aspectRatioClass}`}>
                            <img src={content.imageUrl} alt={`${config.name} post visual`} className="w-full h-full object-cover" />
                        </div>
                        <div className="relative">
                            <button
                                onClick={handleCopy}
                                className={`absolute top-0 right-0 p-1.5 rounded-md transition-colors duration-200 ${config.color}`}
                                aria-label="Copy post text"
                            >
                                {isCopied ? <CheckIcon className="w-5 h-5" /> : <CopyIcon className="w-5 h-5" />}
                            </button>
                            <p className="text-slate-700 whitespace-pre-wrap pr-8">{content.text}</p>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-10 text-slate-500">
                        <p>Content will appear here once generated.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
