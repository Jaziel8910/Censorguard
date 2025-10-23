
import type { CensorSettings, CensorResult, Change, Profanity, Stats } from '../types';
import { CensorshipLevel, CensorshipStyle } from '../types';
import { SPANISH_PROFANITIES } from '../constants/words';

const GRAWLIX_CHARS = '!@#$%^&*?';

function generateGrawlix(word: string): string {
  let grawlix = '';
  for (let i = 0; i < word.length; i++) {
    if (i % 2 === 1 && word.length > 2) {
      grawlix += GRAWLIX_CHARS[Math.floor(Math.random() * GRAWLIX_CHARS.length)];
    } else {
      grawlix += word[i];
    }
  }
  return grawlix;
}

function getCensoredWord(word: string, style: CensorshipStyle, profanity: Profanity): string {
  switch (style) {
    case CensorshipStyle.Asterisk:
      return word[0] + '*'.repeat(word.length - 2) + word[word.length - 1];
    case CensorshipStyle.Grawlix:
      return generateGrawlix(word);
    case CensorshipStyle.Emoji:
      return profanity.emojis || '😶';
    case CensorshipStyle.Positive:
      return profanity.positiveReplacement || 'agradable';
    case CensorshipStyle.CensorGuard:
      return '(PALABRA CENSURADA POR CENSORGUARD)';
    case CensorshipStyle.CensorGuardHint:
      return `(CENSURADO - pista: ${profanity.hint || 'sin pista'})`;
    default:
      return '*'.repeat(word.length);
  }
}

export function censorText(text: string, settings: CensorSettings, fileName: string): CensorResult {
    const profanityMap = new Map<string, Profanity>();
    const customWordSet = new Set(settings.customWords.map(w => w.toLowerCase().trim()));
    
    SPANISH_PROFANITIES.forEach(p => profanityMap.set(p.word.toLowerCase(), p));
    customWordSet.forEach(word => {
        if (!profanityMap.has(word)) {
            profanityMap.set(word, {
                word, level: 3, contextual: false, hint: 'Palabra personalizada',
                positiveReplacement: 'contenido', emojis: '🚫'
            });
        }
    });

    const blacklist = new Set(settings.blacklist.map(w => w.toLowerCase().trim()));
    const lines = text.split('\n');
    const changes: Change[] = [];
    let changeId = 0;
    const censoredLines: string[] = [];
    const stats: Stats = {
        totalWords: 0,
        censoredWords: 0,
        profanityScore: 0,
        readabilityScore: 100,
        categoryCounts: { 'Nivel 1': 0, 'Nivel 2': 0, 'Nivel 3': 0, 'Personalizada': 0 },
    };

    lines.forEach((line, lineIndex) => {
        const words = line.split(/(\s+)/);
        stats.totalWords += words.filter(w => w.trim() !== '').length;
        let originalLineScore = 0;

        const newWords = words.map(word => {
            const cleanWord = word.replace(/[.,¡!¿?]/g, '').toLowerCase();
            if (blacklist.has(cleanWord) || !profanityMap.has(cleanWord)) {
                return word;
            }

            const profanity = profanityMap.get(cleanWord)!;
            originalLineScore += profanity.level;
            
            let shouldCensor = false;
            switch (settings.level) {
                case CensorshipLevel.All:
                    shouldCensor = true;
                    break;
                case CensorshipLevel.NonContextual:
                    shouldCensor = !profanity.contextual;
                    break;
                case CensorshipLevel.Strongest:
                    shouldCensor = profanity.level >= 3;
                    break;
                case CensorshipLevel.Contextual:
                    if (profanity.contextual && profanity.exceptions) {
                        shouldCensor = !profanity.exceptions.test(line);
                    } else {
                        shouldCensor = true;
                    }
                    break;
            }

            if (shouldCensor) {
                const censored = getCensoredWord(word, settings.style, profanity);
                changes.push({
                    id: changeId++,
                    original: word,
                    censored,
                    wordData: profanity,
                    lineNumber: lineIndex + 1,
                });
                stats.censoredWords++;
                const category = customWordSet.has(cleanWord) ? 'Personalizada' : `Nivel ${profanity.level}`;
                stats.categoryCounts[category] = (stats.categoryCounts[category] || 0) + 1;
                return censored;
            }
            return word;
        });
        
        stats.profanityScore += originalLineScore;
        censoredLines.push(newWords.join(''));
    });

    // Simple readability score - decreases with more censorship
    if (stats.totalWords > 0) {
        const censorDensity = stats.censoredWords / stats.totalWords;
        stats.readabilityScore = Math.max(0, Math.round((1 - censorDensity * 2) * 100));
        // Normalize profanity score
        stats.profanityScore = Math.min(100, Math.round((stats.profanityScore / stats.totalWords) * 100));

    } else {
       stats.profanityScore = 0;
       stats.readabilityScore = 100;
    }


    return {
        originalText: text,
        censoredText: censoredLines.join('\n'),
        fileName,
        settings,
        changes,
        stats,
    };
}
