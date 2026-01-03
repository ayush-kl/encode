import type { Insight } from '../components';

/**
 * MOCK AI REASONING ENGINE
 * 
 * This is a simplified mock that demonstrates the insight generation logic.
 * To replace with a real LLM:
 * 1. Call your LLM API (OpenAI, Anthropic, etc.) with the ingredient list
 * 2. Parse the response to extract:
 *    - verdict (calm, non-prescriptive summary)
 *    - 2-3 key insights with reasoning
 * 3. Ensure language follows the product tone guidelines (see comments)
 * 
 * Real LLM replacement: See README.md for integration steps
 */

interface AnalysisResult {
    verdict: string;
    verdictContext?: string;
    insights: Insight[];
}

// Known ingredient database for mock responses
const INGREDIENT_DATABASE: Record<string, {
    knowledge: string;
    concern?: string;
}> = {
    // Beneficial
    'banana': { knowledge: 'High in potassium, supports energy' },
    'greek yogurt': { knowledge: 'Protein-rich, contains probiotics' },
    'berries': { knowledge: 'Antioxidants and fiber' },
    'oats': { knowledge: 'Soluble fiber, sustained energy' },
    'honey': { knowledge: 'Natural sweetness, antimicrobial properties' },
    'almond milk': { knowledge: 'Low calorie, often fortified with vitamins' },
    'olive oil': { knowledge: 'Heart-healthy monounsaturated fats' },
    'garlic': { knowledge: 'Bioactive compounds, traditional use' },

    // Concerning
    'caffeine': { knowledge: 'Stimulant', concern: 'May affect sleep, varies by sensitivity' },
    'taurine': { knowledge: 'Amino acid supplement', concern: 'Long-term effects still studied' },
    'sugar': { knowledge: 'Quick energy', concern: 'May spike blood sugar, frequency matters' },
    'artificial sweeteners': { knowledge: 'Low calorie', concern: 'Mixed evidence on long-term effects' },
    'sodium': { knowledge: 'Essential mineral', concern: 'High intake may affect blood pressure' },
};

function parseIngredients(text: string): string[] {
    return text
        .split(/[,;]/g)
        .map(s => s.trim().toLowerCase())
        .filter(s => s.length > 0)
        .slice(0, 20); // Cap at 20 for mock
}

function findKnownIngredients(ingredients: string[]): string[] {
    return ingredients.filter(ing =>
        Object.keys(INGREDIENT_DATABASE).some(known =>
            ing.includes(known) || known.includes(ing)
        )
    );
}

/**
 * TONE GUIDELINES (do NOT ignore):
 * - Use "seems", "may", "often" instead of absolutes
 * - NEVER say "you should" or prescribe
 * - NEVER use fear language ("bad", "dangerous", "avoid")
 * - Acknowledge tradeoffs and context
 * - Surface 2-3 insights max
 * - Every insight must include explicit uncertainty
 */
function generateVerdict(ingredients: string[]): string {
    const known = findKnownIngredients(ingredients);
    const hasConcerns = known.some(ing => INGREDIENT_DATABASE[ing]?.concern);

    if (known.length === 0) {
        return "No ingredient details available in our database. These ingredients seem like they could be reasonable, but we'd recommend checking with a nutritionist for personalized guidance.";
    }

    if (hasConcerns) {
        return "This mix includes some ingredients with mixed evidence or context-dependent properties. The overall balance seems reasonable for occasional consumption, though some items may matter more if consumed frequently.";
    }

    return "This ingredient list seems balanced for occasional use. Most components are generally recognized as safe and may offer some nutritional benefit.";
}

function generateInsights(ingredients: string[]): Insight[] {
    const insights: Insight[] = [];
    const known = findKnownIngredients(ingredients);

    // Insight 1: Sugar or stimulants
    const hasSugar = known.includes('sugar') || known.includes('artificial sweeteners');
    const hasCaffeine = known.includes('caffeine');

    if (hasSugar || hasCaffeine) {
        insights.push({
            title: 'Stimulants & sweetness',
            description: 'This product contains caffeine and/or sweeteners that may affect energy levels and blood sugar response.',
            context: 'More significant if consumed daily vs. occasionally',
            uncertainty: 'Evidence on artificial sweeteners is evolving; impact varies by individual sensitivity',
            reasoning: {
                agreed: 'Caffeine is a well-studied stimulant; sweeteners are regulated as safe at typical levels',
                unclear: 'Long-term effects of frequent artificial sweetener use remain debated in nutrition science',
                why: 'Frequency and individual tolerance vary widely, so context matters'
            }
        });
    }

    // Insight 2: Nutrient density
    const hasProtein = known.some(ing => ['greek yogurt', 'almond milk'].includes(ing));
    const hasAntioxidants = known.some(ing => ['berries', 'honey', 'garlic'].includes(ing));

    if (hasProtein || hasAntioxidants) {
        insights.push({
            title: 'Nutrient density',
            description: 'Several ingredients provide micronutrients like antioxidants and protein.',
            context: 'More valuable as part of varied diet',
            uncertainty: 'Bioavailability of plant compounds varies; whole foods context matters',
            reasoning: {
                agreed: 'Protein and antioxidants are recognized as beneficial nutrients',
                unclear: 'How much of these compounds remain bioavailable after processing',
                why: 'We flagged this because it offers nutritional variety alongside other components'
            }
        });
    }

    // Insight 3: Processing or additives
    if (ingredients.length > 5) {
        insights.push({
            title: 'Product complexity',
            description: 'This formulation includes multiple ingredients, which may have cumulative effects.',
            context: 'Simpler is often easier for the body to process',
            uncertainty: 'Individual tolerance for multi-ingredient products varies significantly',
            reasoning: {
                agreed: 'More ingredients can mean more potential interactions',
                unclear: 'How formulation affects overall digestibility and tolerance',
                why: 'You have 8+ ingredients; we flagged the complexity as worth noting'
            }
        });
    }

    return insights.slice(0, 3); // Max 3 insights
}

/**
 * Main mock analysis function
 * Replace this entire function when integrating a real LLM
 */
export async function analyzeIngredients(ingredientText: string, apiKey?: string): Promise<AnalysisResult> {
    // If an API key is provided, call the LLM provider directly from the browser.
    // NOTE: Calling provider APIs directly from the browser may be blocked by CORS
    // or expose your key to end users. This is intended for quick local testing only.
    if (apiKey) {
        const systemPrompt = `You are a calm, non-judgmental food analyst. Follow these rules strictly:\n
- Use probabilistic language such as "seems", "may", "often" rather than absolutes.\n- Never give prescriptive instructions (do NOT say "you should").\n- Avoid fear-based wording (do not use "dangerous", "bad", "avoid").\n- Surface a maximum of 2-3 prioritized insights.\n- For each insight, include: title, description, context (when it matters more/less), explicit uncertainty, and short reasoning with "agreed", "unclear", and "why" fields.\n\nReturn a JSON object: { "verdict": string, "verdictContext": string, "insights": [ { title, description, context, uncertainty, reasoning: { agreed, unclear, why } } ] }`;

        const userPrompt = `Analyze these ingredients and output the JSON described above. Ingredients:\n${ingredientText}`;

        try {
            const res = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: 'gpt-4o-mini',
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: userPrompt }
                    ],
                    temperature: 0.25,
                    max_tokens: 800
                })
            });

            const data = await res.json();
            const raw = data?.choices?.[0]?.message?.content || data?.choices?.[0]?.text || '';

            // Try to extract JSON from the model output
            const start = raw.indexOf('{');
            const end = raw.lastIndexOf('}');
            if (start !== -1 && end !== -1) {
                const json = raw.slice(start, end + 1);
                try {
                    const parsed = JSON.parse(json);
                    // Basic validation
                    if (parsed && parsed.verdict && Array.isArray(parsed.insights)) {
                        return parsed as AnalysisResult;
                    }
                } catch (e) {
                    // fallthrough to use raw output below
                }
            }

            // Fallback: return raw assistant text inside one insight
            return {
                verdict: 'Analysis provided by LLM (raw output).',
                verdictContext: 'Direct LLM output; parsing may be imperfect.',
                insights: [{
                    title: 'LLM output',
                    description: typeof raw === 'string' ? raw.slice(0, 1000) : String(raw),
                    context: 'See raw output',
                    uncertainty: 'Could not parse structured JSON; interpret with caution',
                    reasoning: {
                        agreed: '',
                        unclear: '',
                        why: 'Raw LLM response included free text rather than strict JSON.'
                    }
                }]
            };
        } catch (err) {
            // If the network/LLM call fails, fall back to the local mock below
            // eslint-disable-next-line no-console
            console.error('LLM call failed, falling back to mock:', err);
        }
    }

    // Default: local deterministic mock (fast, privacy-friendly)
    // Simulate API latency
    await new Promise(resolve => setTimeout(resolve, 800));

    const ingredients = parseIngredients(ingredientText);

    if (ingredients.length === 0) {
        return {
            verdict: 'No ingredients detected. Please provide a comma or semicolon-separated list.',
            insights: []
        };
    }

    const verdict = generateVerdict(ingredients);
    const insights = generateInsights(ingredients);

    return {
        verdict,
        verdictContext: 'Based on available evidence and common usage patterns',
        insights
    };
}

/**
 * REPLACING WITH REAL LLM:
 * 
 * Example with OpenAI API:
 * ```ts
 * import OpenAI from 'openai';
 * 
 * const client = new OpenAI({ apiKey: process.env.REACT_APP_OPENAI_KEY });
 * 
 * export async function analyzeIngredients(ingredientText: string): Promise<AnalysisResult> {
 *   const response = await client.chat.completions.create({
 *     model: 'gpt-4o-mini',
 *     messages: [{
 *       role: 'user',
 *       content: `Analyze these ingredients and provide:
 *         1. A calm, non-prescriptive verdict (never say "you should")
 *         2. Max 3 insights with explicit uncertainty disclosure
 *         3. Include reasoning and context for each insight
 *         4. Use probabilistic language ("may", "seems", "often")
 *         
 *         Format as JSON:
 *         { verdict, verdictContext, insights: [{ title, description, context, uncertainty, reasoning }] }
 *         
 *         Ingredients: ${ingredientText}`
 *     }]
 *   });
 *   
 *   return JSON.parse(response.choices[0].message.content || '{}');
 * }
 * ```
 */
