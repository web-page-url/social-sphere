
import React, { useState, useCallback } from 'react';
import { ContentInput } from './components/ContentInput';
import { ResultCard } from './components/ResultCard';
import { SparklesIcon, LogoIcon } from './components/icons';
import { createImagePrompt, generateSocialMediaPosts, generateImage } from './services/geminiService';
import type { Tone, GeneratedContent, Platform } from './types';
import { TONES, PLATFORM_CONFIG } from './constants';

const App: React.FC = () => {
    const [generatedContent, setGeneratedContent] = useState<GeneratedContent>({});
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = useCallback(async (idea: string, tone: Tone) => {
        if (!idea.trim()) {
            setError("Please enter an idea to generate content.");
            return;
        }
        
        setIsLoading(true);
        setError(null);
        setGeneratedContent({});

        try {
            const imagePrompt = await createImagePrompt(idea);
            
            const textPromise = generateSocialMediaPosts(idea, tone);
            
            const imagePromises = (Object.keys(PLATFORM_CONFIG) as Platform[]).map(platform => 
                generateImage(imagePrompt, PLATFORM_CONFIG[platform].aspectRatio)
            );

            const [textContent, ...imageUrls] = await Promise.all([textPromise, ...imagePromises]);

            const newContent: GeneratedContent = {
                linkedin: { text: textContent.linkedin, imageUrl: imageUrls[0] },
                twitter: { text: textContent.twitter, imageUrl: imageUrls[1] },
                instagram: { text: textContent.instagram, imageUrl: imageUrls[2] },
            };
            
            setGeneratedContent(newContent);

        } catch (err: any) {
            setError(err.message || "An unexpected error occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800">
            <div className="container mx-auto px-4 py-8 md:py-12">
                <header className="text-center mb-8 md:mb-12">
                    <div className="flex items-center justify-center gap-3 mb-4">
                      <LogoIcon className="h-10 w-10 text-indigo-600" />
                      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">Social Sphere</h1>
                    </div>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Your AI-powered content creation studio. Turn one idea into tailored posts for all your platforms.
                    </p>
                </header>

                <main>
                    <ContentInput onGenerate={handleGenerate} isLoading={isLoading} />

                    {error && (
                        <div className="mt-6 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md shadow-sm" role="alert">
                            <p className="font-bold">Error</p>
                            <p>{error}</p>
                        </div>
                    )}

                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {(Object.keys(PLATFORM_CONFIG) as Platform[]).map((platform) => (
                            <ResultCard
                                key={platform}
                                platform={platform}
                                content={generatedContent[platform]}
                                isLoading={isLoading}
                            />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;
