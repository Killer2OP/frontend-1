"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";

const Hero = () => {
  const [heroContent, setHeroContent] = useState({
    title: "Transforming Spaces",
    subtitle: "Shaping Futures.",
    description: "Inspiring People to Build Better. The world needs new solutions for the way we live and move, making it a better place for generations to come.",
    videoUrl: "/images/hero_bg.mp4" // Start with empty videoUrl to properly reflect database content
  });

  useEffect(() => {
    // Fetch dynamic content from API
    const fetchHeroContent = async () => {
      try {
        console.log('Fetching hero content...');
        const response = await axios.get('/api/content/hero/home', {
          headers: {
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache'
          }
        });
        console.log('Hero content response:', response.data);

        if (response.data && response.data.content) {
          console.log('Setting hero content:', response.data.content);
          setHeroContent(prevContent => ({
            ...prevContent,
            ...response.data.content
          }));
        } else {
          console.log('No content found in database, using defaults');
        }
      } catch (error) {
        console.log("Failed to fetch hero content, using defaults", error);
        // Keep the default content if API fails completely
      }
    };

    fetchHeroContent();
  }, []);
  return (
    <div>
      <section className="relative w-full h-[600px]">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          {heroContent.videoUrl ? (
            <video
              className="w-full h-full object-cover"
              autoPlay
              loop
              preload="auto"
              poster="/images/bg_poster.png"
              muted
              playsInline
              src={heroContent.videoUrl}
              onError={(e) => {
                console.error('Video failed to load:', heroContent.videoUrl, e);
                // Hide the video element and show a fallback background
                const target = e.target as HTMLVideoElement;
                target.style.display = 'none';
                // Show fallback background image
                const parent = target.parentElement;
                if (parent && !parent.querySelector('.video-fallback')) {
                  const fallback = document.createElement('div');
                  fallback.className = 'video-fallback absolute inset-0 bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900';
                  fallback.style.backgroundImage = 'url("/images/bg_poster.png")';
                  fallback.style.backgroundSize = 'cover';
                  fallback.style.backgroundPosition = 'center';
                  parent.appendChild(fallback);
                }
              }}
              onLoadStart={() => {
                console.log('Video loading started:', heroContent.videoUrl);
              }}
              onCanPlay={() => {
                console.log('Video can play:', heroContent.videoUrl);
              }}
            />
          ) : (
            // Fallback background when no video URL is set
            <div
              className="w-full h-full bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900"
              style={{
                backgroundImage: 'url("/images/bg_poster.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />
          )}
        </div>

        <div className="container h-full mx-auto relative z-10 text-white">
          <div className="w-full md:w-8/12 lg:w-6/12 mx-auto text-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <h1 className="text-4xl xl:text-[56px] xl:leading-[60px] pb-8">
              {heroContent.title}
              <span className="font-semibold block">{heroContent.subtitle}</span>
            </h1>
            <div className="text-lg">
              <p>{heroContent.description}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;