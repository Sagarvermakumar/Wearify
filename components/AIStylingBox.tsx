"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AIStylingBoxProps {
    productName: string;
    category: string;
    description: string;
}

export default function AIStylingBox({ productName, category, description }: AIStylingBoxProps) {
    const [prompt, setPrompt] = useState("");
    const [suggestion, setSuggestion] = useState("");
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        if (!prompt.trim()) return;

        setLoading(true);
        try {
            const response = await fetch("/api/ai-style", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    productData: `Product: ${productName}, Category: ${category}, Description: ${description}`,
                    userPrompt: prompt,
                }),
            });

            const data = await response.json();
            if (data.suggestion) {
                setSuggestion(data.suggestion);
            } else {
                setSuggestion("Sorry, I couldn't generate a suggestion at this time.");
            }
        } catch (error) {
            console.error("Error fetching AI suggestion:", error);
            setSuggestion("An error occurred while generating suggestions.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="mt-12 border-zinc-200 bg-zinc-50/50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                    <Sparkles className="h-5 w-5 text-purple-500" />
                    AI Styling Suggestions
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Textarea
                    placeholder="Ask for styling suggestions (e.g., 'What shoes go well with this?')"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[100px]"
                />
                <Button
                    onClick={handleGenerate}
                    disabled={loading || !prompt.trim()}
                    className="w-full md:w-auto"
                >
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Generating...
                        </>
                    ) : (
                        "Get Styling Advice"
                    )}
                </Button>

                {suggestion && (
                    <div className="mt-6 p-4 bg-white rounded-lg border border-zinc-200 prose prose-sm max-w-none">
                        <h4 className="font-semibold mb-2">AI Suggestion:</h4>
                        <p className="whitespace-pre-wrap text-muted-foreground">{suggestion}</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
