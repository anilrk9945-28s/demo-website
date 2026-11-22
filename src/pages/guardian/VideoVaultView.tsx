import React, { useState } from 'react';
import { 
  Sparkles, 
  Upload, 
  Plus, 
  CheckCircle, 
  Trash2, 
  RefreshCw, 
  Video, 
  Play, 
  Eye, 
  Clock, 
  Music,
  Heart
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { GeneratedVideo } from '../../types';

export const VideoVaultView: React.FC = () => {
  const { 
    memories, 
    videos, 
    addMemory, 
    deleteMemory, 
    startVideoGeneration, 
    approveVideo, 
    regenerateVideo, 
    deleteVideo,
    activePatientId,
    patients 
  } = useAppStore();

  const activePatient = patients.find((p) => p.id === activePatientId) || patients[0];
  const patientMemories = memories.filter((m) => m.patientId === activePatient?.id);
  const patientVideos = videos.filter((v) => v.patientId === activePatient?.id);

  // Selection for new video generation
  const [selectedMemoryIds, setSelectedMemoryIds] = useState<string[]>(
    patientMemories.slice(0, 2).map((m) => m.id)
  );
  const [videoTitle, setVideoTitle] = useState('Festivals & Grandchildren Stories');
  const [audioTheme, setAudioTheme] = useState('Nostalgic Acoustic Guitar & Warm Sitar');
  const [isGenerating, setIsGenerating] = useState(false);

  // New Memory Photo Form modal
  const [showAddMemory, setShowAddMemory] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newYear, setNewYear] = useState('2025');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');

  // Active Preview Video Modal
  const [previewingVideo, setPreviewingVideo] = useState<GeneratedVideo | null>(null);

  const toggleSelectMemory = (id: string) => {
    setSelectedMemoryIds((prev) =>
      prev.includes(id) ? prev.filter((mId) => mId !== id) : [...prev, id]
    );
  };

  const handleStartGeneration = async () => {
    if (selectedMemoryIds.length === 0) return;
    setIsGenerating(true);
    try {
      await startVideoGeneration(selectedMemoryIds, videoTitle, audioTheme);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCreateMemory = (e: React.FormEvent) => {
    e.preventDefault();
    addMemory({
      patientId: activePatient?.id || 'p-201',
      title: newTitle || 'Family Milestone',
      description: newDesc || 'Memories shared with loved ones',
      photoUrl: newPhotoUrl || 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80',
      year: newYear || '2025',
      tags: ['Family', 'Memories'],
    });

    // Reset form
    setNewTitle('');
    setNewDesc('');
    setNewPhotoUrl('');
    setShowAddMemory(false);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-[#f7f4ee]">
            Family Memories & AI Video Vault
          </h2>
          <p className="text-sm font-serif text-[#c7beaf] mt-1">
            Features F8 & F9: Transform family photos and stories into AI reward videos played when {activePatient?.name || 'Maa'} takes her medication.
          </p>
        </div>

        <button
          onClick={() => setShowAddMemory(true)}
          className="px-4 py-2.5 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] text-sm font-sans-ui font-bold shadow flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Memory Photo</span>
        </button>
      </div>

      {/* Generation Bar & Trigger */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#2a221b] to-[#1c1815] border border-[#c3a47b]/40 shadow-xl space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c3a47b]/20 text-[#c3a47b] text-xs font-sans-ui font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Video Generator (5-10s Background Job)</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#f7f4ee]">
              Generate a New Emotional Memory Video
            </h3>
            <p className="text-xs sm:text-sm font-serif text-[#c7beaf]">
              Select 1 or more memories below, choose an audio theme, and generate a video that unlocks upon confirmed dose.
            </p>
          </div>

          <button
            onClick={handleStartGeneration}
            disabled={isGenerating || selectedMemoryIds.length === 0}
            className="px-6 py-3.5 rounded-2xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] font-serif font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Job Dispatched...</span>
              </>
            ) : (
              <>
                <Video className="w-5 h-5" />
                <span>Generate Video from {selectedMemoryIds.length} Selected Photos</span>
              </>
            )}
          </button>
        </div>

        {/* Video Parameters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
          <div>
            <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">Video Title / Dedication</label>
            <input
              type="text"
              value={videoTitle}
              onChange={(e) => setVideoTitle(e.target.value)}
              placeholder="e.g. Diwalis & Kabir's Laughs"
              className="w-full px-4 py-2 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] text-sm font-serif focus:outline-none focus:border-[#c3a47b]"
            />
          </div>
          <div>
            <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1 flex items-center gap-1.5">
              <Music className="w-3.5 h-3.5 text-[#c3a47b]" />
              <span>Background Soundtrack Theme</span>
            </label>
            <select
              value={audioTheme}
              onChange={(e) => setAudioTheme(e.target.value)}
              className="w-full px-4 py-2 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] text-sm font-serif focus:outline-none focus:border-[#c3a47b]"
            >
              <option value="Nostalgic Acoustic Guitar & Warm Sitar">Nostalgic Acoustic Guitar & Warm Sitar</option>
              <option value="Gentle Flute & Strings">Gentle Flute & Strings</option>
              <option value="Joyful Tabla & Folk Lullaby">Joyful Tabla & Folk Lullaby</option>
              <option value="Morning Ragini & Birds">Morning Ragini & Birds</option>
            </select>
          </div>
        </div>
      </div>

      {/* Generated Videos Library Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-serif font-bold text-[#f7f4ee] flex items-center gap-2">
            <Video className="w-5 h-5 text-[#c3a47b]" />
            <span>Approved Videos in Patient Rotation ({patientVideos.filter(v => v.isApproved).length})</span>
          </h3>
          <span className="text-xs font-sans-ui text-stone-400">
            Rotate automatically across daily doses
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {patientVideos.map((vid) => (
            <div
              key={vid.id}
              className={`rounded-2xl overflow-hidden bg-[#1c1815] border transition-all ${
                vid.isApproved ? 'border-[#c3a47b]/50 shadow-lg' : 'border-white/10 opacity-90'
              }`}
            >
              {/* Thumbnail with overlay status */}
              <div className="relative aspect-video bg-black overflow-hidden group">
                <img
                  src={vid.thumbnailUrl}
                  alt={vid.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {vid.status === 'generating' || vid.status === 'queued' ? (
                  <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-4">
                    <RefreshCw className="w-8 h-8 text-[#c3a47b] animate-spin mb-2" />
                    <span className="text-xs font-sans-ui text-[#c3a47b] font-bold">
                      Generating AI Video... {vid.progress}%
                    </span>
                    <div className="w-3/4 h-2 bg-[#26211d] rounded-full mt-2 overflow-hidden">
                      <div
                        className="h-full bg-[#c3a47b] transition-all duration-300"
                        style={{ width: `${vid.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setPreviewingVideo(vid)}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/20 transition-colors"
                    aria-label={`Preview video ${vid.title}`}
                  >
                    <div className="w-12 h-12 rounded-full bg-[#c3a47b]/90 text-[#120f0d] flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </button>
                )}

                <div className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-sans-ui text-[#f7f4ee] flex items-center gap-1 border border-white/10">
                  <Clock className="w-3 h-3 text-[#c3a47b]" />
                  <span>{vid.durationSeconds}s</span>
                </div>

                {vid.isApproved && (
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-emerald-950/80 backdrop-blur-md text-[10px] font-sans-ui text-emerald-300 flex items-center gap-1 border border-emerald-500/30">
                    <CheckCircle className="w-3 h-3" />
                    <span>Approved for Elder</span>
                  </div>
                )}
              </div>

              {/* Video Info & Controls */}
              <div className="p-4 space-y-3">
                <div>
                  <h4 className="text-base font-serif font-bold text-[#f7f4ee] line-clamp-1">
                    {vid.title}
                  </h4>
                  <p className="text-xs font-sans-ui text-stone-400 mt-0.5 line-clamp-1">
                    {vid.audioTheme}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                  <button
                    onClick={() => approveVideo(vid.id, !vid.isApproved)}
                    disabled={vid.status !== 'ready'}
                    className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-sans-ui font-medium flex items-center justify-center gap-1.5 transition-all ${
                      vid.isApproved
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                        : 'bg-[#26211d] text-[#c3a47b] border border-[#c3a47b]/30 hover:bg-[#332a22]'
                    }`}
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>{vid.isApproved ? 'Approved' : 'Approve for Dose'}</span>
                  </button>

                  <button
                    onClick={() => regenerateVideo(vid.id)}
                    disabled={vid.status === 'generating'}
                    className="p-2 rounded-lg bg-[#26211d] text-stone-400 hover:text-[#c3a47b] border border-white/5"
                    title="Regenerate with different memories"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => deleteVideo(vid.id)}
                    className="p-2 rounded-lg bg-[#26211d] text-stone-400 hover:text-red-400 border border-white/5"
                    title="Delete video"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Family Memory Album Photos Section */}
      <div className="space-y-4 pt-4 border-t border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-serif font-bold text-[#f7f4ee] flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#c3a47b]" />
              <span>Family Memory Albums ({patientMemories.length})</span>
            </h3>
            <p className="text-xs font-serif text-[#c7beaf]">
              Click photos to check or uncheck them for the next AI video generation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {patientMemories.map((mem) => {
            const isSelected = selectedMemoryIds.includes(mem.id);
            return (
              <div
                key={mem.id}
                onClick={() => toggleSelectMemory(mem.id)}
                className={`relative rounded-2xl overflow-hidden bg-[#1c1815] border-2 cursor-pointer transition-all duration-200 group ${
                  isSelected ? 'border-[#c3a47b] shadow-xl scale-[1.02]' : 'border-transparent hover:border-white/20'
                }`}
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={mem.photoUrl}
                    alt={mem.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>

                  <div className="absolute top-2 right-2">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      isSelected ? 'bg-[#c3a47b] text-[#120f0d]' : 'bg-black/50 text-white/50 border border-white/30'
                    }`}>
                      {isSelected ? '✓' : ''}
                    </span>
                  </div>

                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/60 text-[10px] font-mono text-[#c3a47b]">
                    {mem.year}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-left">
                    <p className="text-sm font-serif font-bold text-[#f7f4ee] line-clamp-1">
                      {mem.title}
                    </p>
                    <p className="text-xs font-serif text-[#c7beaf] line-clamp-2 mt-0.5">
                      {mem.description}
                    </p>
                  </div>
                </div>

                <div className="p-2.5 bg-[#171412] flex items-center justify-between text-xs text-stone-400">
                  <span>{mem.tags.join(' · ')}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteMemory(mem.id);
                    }}
                    className="hover:text-red-400 p-1"
                    title="Delete memory"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Memory Modal */}
      {showAddMemory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-[#1c1815] border border-[#c3a47b]/40 rounded-3xl p-6 sm:p-8 space-y-4">
            <h3 className="text-2xl font-serif font-bold text-[#f7f4ee]">
              Upload Family Memory Photo
            </h3>
            <p className="text-xs font-serif text-[#c7beaf]">
              Add photos of grandchildren, anniversaries, or childhood homes to personalize {activePatient?.name || 'Maa'}'s rewards.
            </p>

            <form onSubmit={handleCreateMemory} className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">Memory Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Kabir's First Cricket Match with Dadi"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-serif text-sm focus:outline-none focus:border-[#c3a47b]"
                />
              </div>

              <div>
                <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">Year or Approximate Date</label>
                <input
                  type="text"
                  value={newYear}
                  onChange={(e) => setNewYear(e.target.value)}
                  placeholder="e.g. 2024 or Diwali 2023"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-serif text-sm focus:outline-none focus:border-[#c3a47b]"
                />
              </div>

              <div>
                <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">Story or Heartfelt Note</label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Write what this photo means to your family..."
                  className="w-full p-3 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-serif text-sm focus:outline-none focus:border-[#c3a47b]"
                />
              </div>

              <div>
                <label className="block text-xs font-sans-ui text-[#c7beaf] mb-1">Photo Image URL or Preset</label>
                <input
                  type="url"
                  value={newPhotoUrl}
                  onChange={(e) => setNewPhotoUrl(e.target.value)}
                  placeholder="https://... (or leave blank for warm family stock)"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#120f0d] border border-[#c3a47b]/30 text-[#f7f4ee] font-sans-ui text-xs focus:outline-none focus:border-[#c3a47b]"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddMemory(false)}
                  className="flex-1 py-3 rounded-xl bg-[#120f0d] hover:bg-[#26211d] text-[#c7beaf] text-sm font-sans-ui"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-[2] py-3 rounded-xl bg-[#c3a47b] hover:bg-[#dfc8a7] text-[#120f0d] font-serif font-bold text-sm shadow flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  <span>Save Memory to Album</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal for Guardian */}
      {previewingVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#1c1815] border-2 border-[#c3a47b] rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-4 bg-[#2a221b] flex items-center justify-between border-b border-[#c3a47b]/20">
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-[#c3a47b]" />
                <h3 className="font-serif font-bold text-[#f7f4ee] text-lg">
                  Preview: {previewingVideo.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewingVideo(null)}
                className="text-stone-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="bg-black aspect-video flex items-center justify-center">
              <video
                src={previewingVideo.videoUrl}
                poster={previewingVideo.thumbnailUrl}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 bg-[#171412] flex items-center justify-between">
              <span className="text-xs font-sans-ui text-[#c7beaf]">
                Will be delivered when patient taps 'TAKEN'
              </span>
              <button
                onClick={() => {
                  approveVideo(previewingVideo.id, true);
                  setPreviewingVideo(null);
                }}
                className="px-5 py-2 rounded-xl bg-[#c3a47b] text-[#120f0d] text-sm font-serif font-bold"
              >
                Approve & Return
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
