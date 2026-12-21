import type { CredentialItem, ProjectItem } from '../types/portfolio';

export function resolveAssetUrl(relativePath: string | null | undefined): string | null {
  if (!relativePath) return null;
  const trimmed = relativePath.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `./${trimmed.replace(/^\.?\//, '')}`;
}

export function formatPortfolioDate(date: string | null | undefined): string | null {
  if (!date) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const [y, m, d] = date.split('-').map(Number);
    const parsed = new Date(Date.UTC(y, m - 1, d));
    return parsed.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    });
  }
  if (/^\d{4}-\d{2}$/.test(date)) {
    const [y, m] = date.split('-').map(Number);
    const parsed = new Date(Date.UTC(y, m - 1, 1));
    return parsed.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    });
  }
  return date;
}

export interface StatusAppearance {
  text: string;
  tone: 'olive' | 'terracotta' | 'neutral';
}

export function getProjectStatusAppearance(status: string): StatusAppearance {
  const lower = status.toLowerCase();
  if (lower.includes('completed')) {
    return { text: status, tone: 'olive' };
  }
  if (lower.includes('working') || lower.includes('playable')) {
    return { text: status, tone: 'olive' };
  }
  if (lower.includes('idea stage') || lower.includes('experimental') || lower.includes('unfinished')) {
    return { text: status, tone: 'terracotta' };
  }
  return { text: status, tone: 'neutral' };
}

export function getProjectPrimaryImage(project: ProjectItem): {
  src: string;
  alt: string;
  isPoster: boolean;
} | null {
  const photos = project.localAssets?.photos ?? [];
  const screenshots = project.localAssets?.screenshots ?? [];
  const poster = project.localAssets?.poster;

  if (photos.length > 0) {
    // Prefer hardware prototype top view when available on cards
    const preferred =
      photos.find((p) => p.includes('prototype-top')) ??
      photos.find((p) => p.includes('prototype-front')) ??
      photos[0];
    const url = resolveAssetUrl(preferred);
    if (url) {
      return {
        src: url,
        alt: `${project.title} prototype photograph`,
        isPoster: false,
      };
    }
  }

  if (screenshots.length > 0) {
    const url = resolveAssetUrl(screenshots[0]);
    if (url) {
      return {
        src: url,
        alt: `${project.title} gameplay screenshot`,
        isPoster: false,
      };
    }
  }

  if (poster) {
    const url = resolveAssetUrl(poster);
    if (url) {
      return {
        src: url,
        alt: `${project.title} event poster`,
        isPoster: true,
      };
    }
  }

  return null;
}

export function getProjectNumberLabel(id: string): string {
  const match = id.match(/^(\d{2})/);
  return match ? `PROJECT ${match[1]}` : id.toUpperCase();
}

export function getPhotoCaption(filePath: string, projectTitle: string): string {
  const filename = filePath.split('/').pop() ?? filePath;
  if (filename.includes('team-ignivolt')) {
    return 'Team IGNIVOLT behind the demo table with the AEGIS CAP prototype, white cane, and project slide.';
  }
  if (filename.includes('demo-judging')) {
    return 'Live judging demonstration at FUSION Hardware Hackathon (5 December 2026).';
  }
  if (filename.includes('prototype-top')) {
    return 'Top-down hardware view: Arduino Uno, dual HC-SR04 ultrasonic sensors, breadboard, speaker, wiring, and USB power bank.';
  }
  if (filename.includes('prototype-front')) {
    return 'Front-angle close-up of the ultrasonic sensors, breadboard module, and Arduino Uno mounted on the cap.';
  }
  if (filename.includes('gameplay-01')) {
    return 'Living Ecosystem gameplay screenshot (view 1).';
  }
  if (filename.includes('gameplay-02')) {
    return 'Living Ecosystem gameplay screenshot (view 2).';
  }
  if (filename.includes('living-ecosystem-gameplay-')) {
    const num = filename.match(/gameplay-(\d+)/)?.[1] ?? '';
    return `Living Ecosystem gameplay screenshot${num ? ` (view ${Number(num)})` : ''}.`;
  }
  if (filename.includes('marsnav-hud')) {
    return 'MarsNav interface prototype (local dev build, 14 November 2026).';
  }
  if (filename.includes('typedev-screen-')) {
    const num = filename.match(/screen-(\d+)/)?.[1] ?? '';
    return `TypeDev frontend interface${num ? ` (view ${Number(num)})` : ''}.`;
  }
  if (filename.includes('mars-sentinel-')) {
    const num = filename.match(/sentinel-(\d+)/)?.[1] ?? '';
    return `Mars Sentinel Map (NASA Space Apps Challenge${num ? ` — view ${Number(num)}` : ''}).`;
  }
  if (filename.includes('poster')) {
    return `${projectTitle} event poster.`;
  }
  return `${projectTitle} visual record (${filename}).`;
}

export type CredentialGroupKey = 'badges' | 'completed' | 'participation' | 'learning';

export function groupCredentials(
  credentials: CredentialItem[],
): Record<CredentialGroupKey, CredentialItem[]> {
  const groups: Record<CredentialGroupKey, CredentialItem[]> = {
    badges: [],
    completed: [],
    participation: [],
    learning: [],
  };

  for (const item of credentials) {
    const label = item.label.toLowerCase();
    if (label.includes('digital badge') || label.includes('completion badge')) {
      groups.badges.push(item);
    } else if (label.includes('course completed')) {
      groups.completed.push(item);
    } else if (label.includes('participation')) {
      groups.participation.push(item);
    } else {
      groups.learning.push(item);
    }
  }

  return groups;
}
