import type { GeneratedVideo, Language } from '../types';
import { storageService } from './storageService';

/**
 * VideoGenerationService Interface & Mock Implementation
 * 
 * PRODUCTION PLUG-IN GUIDE:
 * To integrate with real video generative AI pipelines:
 * 1. Runway Gen-3 Alpha / Luma Dream Machine API (Image-to-Video generation)
 * 2. Remotion Serverless / Cloud Rendering (Compositing family photos, Ken Burns pan/zoom, subtitles, and background audio)
 * 3. HeyGen / D-ID (For animated avatar or memory synthesis)
 * 4. Google Imagen Video / DeepMind Veo API
 */
export interface IVideoGenerationService {
  startGeneration(
    patientId: string,
    memoryIds: string[],
    title: string,
    language: Language,
    theme: string
  ): Promise<string>; // returns jobId / videoId
  getVideo(videoId: string): GeneratedVideo | undefined;
  approveVideo(videoId: string, isApproved: boolean): void;
  regenerateVideo(videoId: string): Promise<string>;
  deleteVideo(videoId: string): void;
}

// Sample video pool for realistic playback demonstration
const SAMPLE_REWARD_VIDEOS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
];

class VideoGenerationService implements IVideoGenerationService {
  // Listeners for live progress updates
  private progressListeners: Map<string, (video: GeneratedVideo) => void> = new Map();

  onProgress(videoId: string, callback: (video: GeneratedVideo) => void) {
    this.progressListeners.set(videoId, callback);
    return () => this.progressListeners.delete(videoId);
  }

  async startGeneration(
    patientId: string,
    memoryIds: string[],
    title: string,
    language: Language,
    theme: string
  ): Promise<string> {
    const videoId = `vid-${Date.now()}`;
    const memories = storageService.getMemories().filter((m) => memoryIds.includes(m.id));
    const thumb = memories.length > 0
      ? memories[0].photoUrl
      : 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80';

    const newVideo: GeneratedVideo = {
      id: videoId,
      patientId,
      title: title || 'Warm Family Memories & Blessings',
      videoUrl: SAMPLE_REWARD_VIDEOS[Math.floor(Math.random() * SAMPLE_REWARD_VIDEOS.length)],
      thumbnailUrl: thumb,
      durationSeconds: 15,
      status: 'queued',
      progress: 0,
      memoriesUsed: memoryIds,
      isApproved: false, // Guardian must preview & approve before it plays to elder
      language,
      createdAt: new Date().toISOString(),
      audioTheme: theme || 'Acoustic Guitar & Warm Sitar',
    };

    const videos = storageService.getVideos();
    storageService.saveVideos([newVideo, ...videos]);

    // Kick off simulated background generation job (approx 7 seconds total)
    this.runSimulatedJob(videoId);

    return videoId;
  }

  private runSimulatedJob(videoId: string): void {
    let progress = 10;
    const interval = setInterval(() => {
      progress += 15;
      const videos = storageService.getVideos();
      const targetIndex = videos.findIndex((v) => v.id === videoId);

      if (targetIndex === -1) {
        clearInterval(interval);
        return;
      }

      if (progress < 100) {
        videos[targetIndex].status = 'generating';
        videos[targetIndex].progress = progress;
        storageService.saveVideos(videos);

        const listener = this.progressListeners.get(videoId);
        if (listener) listener(videos[targetIndex]);
      } else {
        clearInterval(interval);
        videos[targetIndex].status = 'ready';
        videos[targetIndex].progress = 100;
        storageService.saveVideos(videos);

        const listener = this.progressListeners.get(videoId);
        if (listener) listener(videos[targetIndex]);
      }
    }, 1000);
  }

  getVideo(videoId: string): GeneratedVideo | undefined {
    return storageService.getVideos().find((v) => v.id === videoId);
  }

  approveVideo(videoId: string, isApproved: boolean): void {
    const videos = storageService.getVideos().map((v) =>
      v.id === videoId ? { ...v, isApproved } : v
    );
    storageService.saveVideos(videos);
  }

  async regenerateVideo(videoId: string): Promise<string> {
    const target = this.getVideo(videoId);
    if (!target) throw new Error('Video not found');

    return this.startGeneration(
      target.patientId,
      target.memoriesUsed,
      `${target.title} (Regenerated)`,
      target.language,
      target.audioTheme
    );
  }

  deleteVideo(videoId: string): void {
    const videos = storageService.getVideos().filter((v) => v.id !== videoId);
    storageService.saveVideos(videos);
  }
}

export const videoGenerationService = new VideoGenerationService();
