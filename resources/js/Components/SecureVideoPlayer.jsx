import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Hls from 'hls.js';

export default function SecureVideoPlayer({ videoId, videoUrl, user, provider = 'local' }) {
    const hlsRef = useRef(null);
    const videoRef = useRef(null);
    const [watermarkPos, setWatermarkPos] = useState({ top: '10%', left: '10%' });

    // Helper to extract YouTube ID and format as embed URL
    const getYoutubeEmbedUrl = (url) => {
        if (!url) return '';
        let videoId = '';
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        if (match && match[2].length === 11) {
            videoId = match[2];
        }
        return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0` : url;
    };

    // Handle HLS Playback (only for local provider)
    useEffect(() => {
        if (provider !== 'local') return;
        
        const video = videoRef.current;
        if (!video) return;

        if (Hls.isSupported()) {
            const hls = new Hls({
                maxBufferLength: 30,
                enableWorker: true,
            });
            hlsRef.current = hls;
            hls.loadSource(videoUrl);
            hls.attachMedia(video);
            hls.on(Hls.Events.MANIFEST_PARSED, () => {
                video.play().catch(e => console.log("Autoplay blocked", e));
            });
            hls.on(Hls.Events.ERROR, (event, data) => {
                if (data.fatal) {
                    console.error("HLS fatal error:", data);
                    switch (data.type) {
                        case Hls.ErrorTypes.NETWORK_ERROR:
                            hls.startLoad();
                            break;
                        case Hls.ErrorTypes.MEDIA_ERROR:
                            hls.recoverMediaError();
                            break;
                        default:
                            hls.destroy();
                            break;
                    }
                }
            });
        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            // Native support for HLS (Safari)
            video.src = videoUrl;
        } else {
            // Fallback for MP4 or direct links
            video.src = videoUrl;
        }

        return () => {
            if (hlsRef.current) {
                hlsRef.current.destroy();
            }
        };
    }, [videoUrl, provider]);

    // Dynamic watermark movement to prevent static cropping
    useEffect(() => {
        const moveInterval = setInterval(() => {
            setWatermarkPos({
                top: `${Math.floor(Math.random() * 70) + 15}%`,
                left: `${Math.floor(Math.random() * 60) + 10}%`,
            });
        }, 8000); // Move every 8 seconds

        return () => clearInterval(moveInterval);
    }, []);

    // Heartbeat for accurate tracking (works for both local and YouTube if active)
    useEffect(() => {
        const heartbeatInterval = setInterval(() => {
            const isLocalReady = provider === 'local' && videoRef.current && !videoRef.current.paused;
            const isYoutubeActive = provider === 'youtube'; // For YouTube we just ping active status

            if (isLocalReady || isYoutubeActive) {
                const currentTime = isLocalReady ? Math.floor(videoRef.current.currentTime) : 0;
                const isEnded = isLocalReady ? videoRef.current.ended : false;

                axios.post(`/api/student/video-progress/${videoId}/heartbeat`, {
                    current_position: currentTime,
                    is_completed: isEnded
                }).catch(err => console.error("Heartbeat sync failed", err));
            }
        }, 10000); // Lower frequency for heartbeat to save resources

        return () => clearInterval(heartbeatInterval);
    }, [videoId, provider]);

    // Disable right-click
    const handleContextMenu = (e) => {
        e.preventDefault();
        return false;
    };

    return (
        <div
            className="position-relative w-100 bg-dark rounded-4 shadow-lg overflow-hidden d-flex flex-column"
            onContextMenu={handleContextMenu}
            style={{ userSelect: 'none', aspectRatio: '16/9', minHeight: '300px' }}
        >
            {/* Custom Header / Frame Decor */}
            <div className="position-absolute top-0 start-0 w-100 p-3 pt-4" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 100%)', zIndex: 15, pointerEvents: 'none' }}>
                <div className="d-flex align-items-center justify-content-between text-white px-2">
                    <span className="badge bg-danger rounded-pill px-3 py-2 fw-bold shadow-sm" style={{ letterSpacing: '1px' }}>
                        <i className={`fas ${provider === 'youtube' ? 'fa-play-circle' : 'fa-shield-alt'} me-2`}></i> 
                        {provider === 'youtube' ? 'YOUTUBE STREAM' : 'SECURE STREAM'}
                    </span>
                    <span className="small font-monospace opacity-50">CONFIDENTIAL</span>
                </div>
            </div>

            {provider === 'youtube' ? (
                <iframe
                    className="w-100 h-100 border-0"
                    src={getYoutubeEmbedUrl(videoUrl)}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="YouTube Video"
                ></iframe>
            ) : (
                <video
                    ref={videoRef}
                    controls
                    controlsList="nodownload noremoteplayback"
                    disablePictureInPicture
                    className="w-100 h-100"
                    style={{ backgroundColor: '#000', outline: 'none' }}
                >
                    Your browser does not support the video tag.
                </video>
            )}

            {/* Dynamic Anti-Piracy Watermark overlay */}
            <div
                className="position-absolute pointer-events-none transition"
                style={{
                    top: watermarkPos.top,
                    left: watermarkPos.left,
                    transition: 'all 3s ease-in-out',
                    pointerEvents: 'none',
                    zIndex: 50,
                    textShadow: '2px 2px 4px rgba(0,0,0,0.9), -2px -2px 4px rgba(0,0,0,0.9)',
                    color: 'rgba(255, 255, 255, 0.35)'
                }}
            >
                {user && (
                    <div className="text-center" style={{ fontSize: '1rem', rotate: '-15deg' }}>
                        <div className="fw-bolder fs-4 mb-0 opacity-75">{user.name}</div>
                        <div className="font-monospace small mb-1 opacity-75">{user.email}</div>
                        <div style={{ fontSize: '0.65rem', letterSpacing: '3px', color: 'rgba(255,50,50,0.8)' }} className="fw-bold fw-black mt-2">
                            TRACEABLE
                        </div>
                    </div>
                )}
            </div>

            {/* Transparent blocker to stop easy interacting overlay bypassing */}
            <div className="position-absolute top-0 start-0 w-100" style={{ height: '70%', pointerEvents: 'none', zIndex: 10 }}></div>
        </div>
    );
}
