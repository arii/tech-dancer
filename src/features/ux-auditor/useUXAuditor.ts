
import { useState, useEffect, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSnapshotManager } from './useSnapshotManager';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged, User } from 'firebase/auth';
import {
  getFirestore,
  collection,
  onSnapshot,
  doc,
  updateDoc,
  setDoc,
  query,
  orderBy,
  initializeFirestore,
  persistentLocalCache
} from 'firebase/firestore';


// --- Configuration & Constants ---
const env = (typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {}) as Record<string, string>;
const apiKey = env.VITE_OPENAI_API_KEY || env.VITE_GEMINI_API_KEY || "";
declare const __app_id: string | undefined;
declare const __firebase_config: string | undefined;
declare const __initial_auth_token: string | undefined;

const appId = typeof __app_id !== 'undefined' ? __app_id : 'ux-auditor-v2';
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : null;

import { VIEWPORTS } from '@/constants/visual-viewports';
import { DEFAULT_GEMINI_MODEL } from '@/lib/geminiModelConfig';

export { VIEWPORTS };

export type AnalysisFocus = 'Core Layout & Spacing' | 'Accessibility (WCAG)' | 'Typography' | 'Interactive Density';

export type DesignPreset = 'Flat / Minimal' | 'Modern Semi-Flat (Depth/Shadows)' | 'Unrestricted';

export interface Improvement {
  element: string;
  issue: string;
  suggestion: string;
  severity: number;
}

export interface ViewportAnalysis {
  summary: string;
  improvements: Improvement[];
  unavailable?: 'Capture unavailable' | 'Analysis unavailable';
}

export interface UXReport {
  id: string;
  url: string;
  timestamp: number;
  status: 'processing' | 'completed' | 'partial' | 'unavailable';
  [key: string]: string | number | ViewportAnalysis | undefined; // Allow dynamic keys like findings_mobile, image_mobile
}

export function useUXAuditor() {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<User | null>(null);
  const [activeReportId, setActiveReportId] = useState<string | null>(null);
  const [url, setUrl] = useState(import.meta.env.VITE_APP_URL || 'https://boomtick.blog/');
  const [customApiKey, setCustomApiKey] = useState("");
  const { snapshotService, setSnapshotService, getSnapshotUrl, fetchSnapshot } = useSnapshotManager();
  const [selectedViewports, setSelectedViewports] = useState<string[]>(['Mobile', 'Tablet', 'Desktop']);
  const [selectedFoci, setSelectedFoci] = useState<AnalysisFocus[]>(['Core Layout & Spacing', 'Accessibility (WCAG)']);
  const [selectedPreset, setSelectedPreset] = useState<DesignPreset>('Flat / Minimal');
  const [isCopiedMarkdown, setIsCopiedMarkdown] = useState(false);
  const [isExportingToGithub, setIsExportingToGithub] = useState(false);

  // Transient state resets with cleanup
  useEffect(() => {
    if (!isCopiedMarkdown) return;
    const timer = setTimeout(() => setIsCopiedMarkdown(false), 2000);
    return () => clearTimeout(timer);
  }, [isCopiedMarkdown]);

  useEffect(() => {
    if (!isExportingToGithub) return;
    const timer = setTimeout(() => setIsExportingToGithub(false), 1000);
    return () => clearTimeout(timer);
  }, [isExportingToGithub]);

  // Firebase Init
  useEffect(() => {
    if (!firebaseConfig) return;
    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

    // Enable local persistence for offline support
    try {
      initializeFirestore(app, {
        localCache: persistentLocalCache({})
      });
    } catch {
      // ignore if already initialized
    }

    const auth = getAuth(app);

    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error("Firebase auth error:", err);
      }
    };
    initAuth();

    const unsubscribeAuth = onAuthStateChanged(auth, setUser);
    return () => unsubscribeAuth();
  }, []);

  // Fetch Reports (Real-time with TanStack Query)
  const { data: reports = [] } = useQuery({
    queryKey: ['ux-reports', user?.uid],
    queryFn: () => queryClient.getQueryData(['ux-reports', user?.uid]) ?? [],
    enabled: !!user && !!firebaseConfig,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  // Real-time listener that updates TanStack Query cache
  useEffect(() => {
    if (!user || !firebaseConfig) return;
    const db = getFirestore();
    const q = query(
      collection(db, 'artifacts', appId, 'users', user.uid, 'ux_reports'),
      orderBy('timestamp', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UXReport));
      queryClient.setQueryData(['ux-reports', user.uid], data);
    }, (err) => console.error("Firestore error:", err));

    return () => unsubscribe();
  }, [user, queryClient]);

  const updateReport = useCallback(async (reportId: string, updates: Partial<UXReport>) => {
    // Update local cache
    queryClient.setQueryData(['ux-reports', user?.uid], (old: UXReport[] = []) =>
      old.map(r => r.id === reportId ? { ...r, ...updates } : r)
    );

    // Update Firestore if available
    if (user && firebaseConfig) {
      const db = getFirestore();
      await updateDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'ux_reports', reportId), updates);
    }
  }, [user, queryClient]);

  const auditMutation = useMutation({
    mutationFn: async (targetUrl: string) => {
      const reportId = Date.now().toString();

      const newReport: UXReport = {
        id: reportId,
        url: targetUrl,
        timestamp: Date.now(),
        status: 'processing',
      };

      setActiveReportId(reportId);

      // Initial local state
      queryClient.setQueryData(['ux-reports', user?.uid], (old: UXReport[] = []) => [newReport, ...old]);

      if (user && firebaseConfig) {
        const db = getFirestore();
        await setDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'ux_reports', reportId), newReport);
      }

      const activeViewports = VIEWPORTS.filter(vp => selectedViewports.includes(vp.name));
      let successes = 0;

      for (const vp of activeViewports) {
        const key = vp.name.toLowerCase();
        let snapshot: string;

        try {
          const snapshotUrl = getSnapshotUrl(targetUrl, vp);
          snapshot = await fetchSnapshot(snapshotUrl);
        } catch {
          await updateReport(reportId, {
            [`findings_${key}`]: {
              unavailable: 'Capture unavailable',
              summary: 'Capture the viewport with pnpm ux:capture and audit the image manually.',
              improvements: [],
            },
          });
          continue;
        }

        const analysis = await analyzeViewport(vp, targetUrl, snapshot);
        if (!analysis.unavailable) successes++;

        await updateReport(reportId, {
          [`findings_${key}`]: analysis,
          [`image_${key}`]: snapshot,
        });
      }

      const status = successes === 0 ? 'unavailable' : successes === activeViewports.length ? 'completed' : 'partial';
      await updateReport(reportId, { status });
      return { ...newReport, status };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ux-reports', user?.uid] });
    },
  });

  const runUXAudit = useCallback((targetUrl: string) => {
    if (auditMutation.isPending) return;

    auditMutation.mutate(targetUrl);
  }, [auditMutation]);

  const analyzeViewport = async (viewport: { name: string, width: number, height: number }, targetUrl: string, base64DataUri: string): Promise<ViewportAnalysis> => {
    const fociText = selectedFoci.join(', ');
    const systemPrompt = `You are a specialized ${viewport.name} UX engineer. Analyze ONLY the attached ${viewport.name} (${viewport.width}x${viewport.height}) viewport snapshot for ${targetUrl}.

Evaluation Focus Areas: ${fociText}
Design System Constraint: ${selectedPreset}

Strict Spatial & UX Rules:
1. Centering Sickness: Prevent center-alignment on multi-line body text and nav links that break western F-shaped scanning.
2. Grid Interval Compliance: Normalize disjointed padding/margin intervals.
3. Ultrawide Line Length (SEV 4.0): Flag body prose exceeding 75-80 characters per line without max-w-3xl / max-w-prose limits.
4. Tablet Breakpoint Collisions (SEV 4.5): Flag awkward or broken multi-column grid densities during intermediate tablet viewport scaling.
5. Cardocalypse: Identify carousel cards or card stacks that overlap or exceed container boundary limits.
6. Design Preset Enforcement:
   - Flat / Minimal: Enforce clean borders, structural whitespace, and zero unnecessary drop-shadows or heavy gradients. Do not request shadows on flat UI.
   - Modern Semi-Flat: Expect subtle elevation shadows and refined depth.
   - Unrestricted: Do not police subjective visual styling unless spatial rules are broken.

Limit response to the top 3-5 highest-severity, actionable issues. Respond strictly in JSON.`;

    const userQuery = `Perform scoped ${viewport.name} UX analysis for ${targetUrl}. Focus on ${fociText} under ${selectedPreset} design rules.`;

    try {
      const effectiveApiKey = customApiKey || apiKey;
      if (!effectiveApiKey) {
        throw new Error("API Key missing");
      }

      const parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }> = [{ text: userQuery }];
      if (base64DataUri) {
        // Extract data and mimeType from data URI: data:image/png;base64,xxxx
        const match = base64DataUri.match(/^data:(image\/[a-z]+);base64,(.+)$/);
        if (match) {
          parts.push({
            inline_data: {
              mime_type: match[1],
              data: match[2]
            }
          });
        }
      }

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${DEFAULT_GEMINI_MODEL}:generateContent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': effectiveApiKey
        },
        body: JSON.stringify({
          contents: [{ parts }],
          systemInstruction: { parts: [{ text: systemPrompt }] },
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: {
                summary: { type: "STRING" },
                improvements: {
                  type: "ARRAY",
                  items: {
                    type: "OBJECT",
                    properties: {
                      element: { type: "STRING" },
                      issue: { type: "STRING" },
                      suggestion: { type: "STRING" },
                      severity: { type: "NUMBER" }
                    }
                  }
                }
              }
            }
          }
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      if (!result.candidates?.[0]?.content?.parts?.[0]?.text) {
        throw new Error("Invalid API response structure");
      }

      const analysis = JSON.parse(result.candidates[0].content.parts[0].text) as ViewportAnalysis | null;
      if (typeof analysis?.summary !== 'string' || !Array.isArray(analysis.improvements) ||
        !analysis.improvements.every(item => item && typeof item.element === 'string' &&
          typeof item.issue === 'string' && typeof item.suggestion === 'string' &&
          typeof item.severity === 'number' && Number.isFinite(item.severity))) {
        throw new Error("Invalid analysis payload");
      }
      return { summary: analysis.summary, improvements: analysis.improvements };
    } catch (err: unknown) {
      console.error("Gemini API Error:", err);
      return {
        unavailable: 'Analysis unavailable',
        summary: `Attach the captured image and ask a reviewer to audit ${viewport.name} for layout, accessibility, and visual bugs.`,
        improvements: [],
      };
    }
  };

  const activeReport = reports.find(r => r.id === activeReportId) || null;

  const getMarkdown = () => {
    if (!activeReport) return "";
    let md = `# Visual UX Audit Matrix: ${activeReport.url}\n\n`;
    for (const vp of VIEWPORTS) {
      const data = activeReport[`findings_${vp.name.toLowerCase()}`] as ViewportAnalysis | undefined;
      if (data) md += `- ${vp.name}: ${data.unavailable ?? 'Audit complete'}.${data.unavailable ? ` ${data.summary}` : ''}\n`;
    }
    md += '\n';
    md += `| Component | Viewport | Severity | Identified Issue | Structural Fix |\n`;
    md += `| --- | --- | --- | --- | --- |\n`;

    VIEWPORTS.forEach(vp => {
      const data = activeReport[`findings_${vp.name.toLowerCase()}`] as ViewportAnalysis;
      if (data?.improvements) {
        data.improvements.forEach(i => {
          const sanitizedSuggestion = i.suggestion.replace(/data:image\/[^;]+;base64,[^\s|)]+/g, '[Base64 Image Omitted]');
          const sevBadge = i.severity >= 4.0 ? `🔴 SEV ${i.severity}` : i.severity >= 3.0 ? `🟡 SEV ${i.severity}` : `🔵 SEV ${i.severity}`;
          md += `| ${i.element} | ${vp.name} | ${sevBadge} | ${i.issue} | ${sanitizedSuggestion} |\n`;
        });
      }
    });
    md += `\n`;
    return md;
  };

  const exportToGithub = async () => {
    if (!activeReport) return;
    setIsExportingToGithub(true);
    const body = encodeURIComponent(getMarkdown());
    const title = encodeURIComponent(`UX Audit Findings: ${activeReport.url}`);

    // Attempt to parse repository from URL
    let repoBase = "https://github.com/new";
    try {
      const urlObj = new URL(activeReport.url);
      if (urlObj.hostname.endsWith('.github.io')) {
        const userPart = urlObj.hostname.split('.')[0];
        const repo = urlObj.pathname.split('/')[1];
        if (userPart && repo) repoBase = `https://github.com/${userPart}/${repo}/issues/new`;
      }
    } catch {
      // Ignore URL parsing errors
    }

    window.open(`${repoBase}?title=${title}&body=${body}`, '_blank');
  };

  const copyMarkdown = async () => {
    const md = getMarkdown();
    try {
      await navigator.clipboard.writeText(md);
      setIsCopiedMarkdown(true);
    } catch (err) {
      console.error('Failed to copy markdown:', err);
    }
  };

  return {
    user,
    reports,
    isAnalyzing: auditMutation.isPending,
    activeReport,
    setActiveReport: (r: UXReport | null) => setActiveReportId(r?.id || null),
    url,
    setUrl,
    customApiKey,
    setCustomApiKey,
    snapshotService,
    setSnapshotService,
    selectedViewports,
    setSelectedViewports,
    selectedFoci,
    setSelectedFoci,
    selectedPreset,
    setSelectedPreset,
    isCopiedMarkdown,
    isExportingToGithub,
    runUXAudit,
    exportToGithub,
    copyMarkdown,
    firebaseConfig // Exported just to check if it's initialized in the UI if needed
  };
}
