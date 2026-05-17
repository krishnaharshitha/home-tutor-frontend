import React, { useState } from 'react';
import '../styles/pro.css';
import { useAuth } from '../context/AuthContext';

const PRO_PLAYLISTS = [
  {
    id: 1,
    title: "Advanced Data Structures & Algorithms",
    shortName: "DSA Mastery",
    author: "Tech Master Pro",
    thumbnailUrl: "https://img.youtube.com/vi/RBSGKlAvoiM/maxresdefault.jpg",
    playlistUrl: "https://www.youtube.com/playlist?list=PLWKjhJtqVAbmUE5IqyfGYEYjrZBYzaT4m",
    category: "Programming",
    rating: 4.9,
    topics: ["DSA", "Algorithms", "Data Structures"]
  },
  {
    id: 2,
    title: "System Design Master Class",
    shortName: "SysDesign",
    author: "System Design Pro",
    thumbnailUrl: "https://img.youtube.com/vi/Y6Ev8GIlbxc/maxresdefault.jpg",
    playlistUrl: "https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX",
    category: "System Design",
    rating: 4.8,
    topics: ["Architecture", "Scalability", "Design Patterns"]
  },
  {
    id: 3,
    title: "Advanced JavaScript Concepts",
    shortName: "JS Advanced",
    author: "JS Ninja",
    thumbnailUrl: "https://img.youtube.com/vi/8aGhZQkoFbQ/maxresdefault.jpg",
    playlistUrl: "https://www.youtube.com/playlist?list=PL0zVEGEvSaeEd9hlmCXrk5yUyqUag-n84",
    category: "Web Development",
    rating: 4.7,
    topics: ["JavaScript", "Advanced Concepts", "Performance"]
  },
  {
    id: 4,
    title: "Machine Learning From Scratch",
    shortName: "ML Master",
    author: "AI Academy",
    thumbnailUrl: "https://img.youtube.com/vi/jGwO_UgTS7I/maxresdefault.jpg",
    playlistUrl: "https://www.youtube.com/playlist?list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU",
    category: "AI & ML",
    rating: 4.9,
    topics: ["Machine Learning", "Neural Networks", "Deep Learning"]
  },
  {
    id: 5,
    title: "React & Next.js Advanced Patterns",
    shortName: "React Pro",
    author: "Frontend Masters",
    thumbnailUrl: "https://img.youtube.com/vi/Z5iWr6Srsj8/maxresdefault.jpg",
    playlistUrl: "https://www.youtube.com/playlist?list=PLC3y8-rFHvwgg3vaYJgHGnModB54rxOk3",
    category: "Web Development",
    rating: 4.8,
    topics: ["React", "Next.js", "Performance Optimization"]
  },
  {
    id: 6,
    title: "Cloud Architecture & DevOps",
    shortName: "Cloud Pro",
    author: "Cloud Guru",
    thumbnailUrl: "https://img.youtube.com/vi/k1RI5locZE4/maxresdefault.jpg",
    playlistUrl: "https://www.youtube.com/playlist?list=PLOspHqNVtKAC-_ZAGresP-i0okHe5FjcJ",
    category: "DevOps",
    rating: 4.9,
    topics: ["AWS", "Kubernetes", "CI/CD"]
  },
  {
    id: 7,
    title: "iOS Development with SwiftUI",
    shortName: "iOS Pro",
    author: "Apple Dev Expert",
    thumbnailUrl: "https://img.youtube.com/vi/bqu6BquVi2M/maxresdefault.jpg",
    playlistUrl: "https://www.youtube.com/playlist?list=PLpGHT1n4-mAsxuRxVPv7kj4-dQYoC3VVu",
    category: "Mobile Dev",
    rating: 4.7,
    topics: ["iOS", "SwiftUI", "App Architecture"]
  },
  {
    id: 8,
    title: "Blockchain & Smart Contracts",
    shortName: "Web3 Pro",
    author: "Blockchain Academy",
    thumbnailUrl: "https://img.youtube.com/vi/M576WGiDBdQ/maxresdefault.jpg",
    playlistUrl: "https://www.youtube.com/playlist?list=PLsJWgOB5mIMCxvxOxvf3BJhOhHMwGnm1f",
    category: "Blockchain",
    rating: 4.8,
    topics: ["Ethereum", "Smart Contracts", "DApps"]
  },
  {
    id: 9,
    title: "Python for Data Science",
    shortName: "DataSci Pro",
    author: "Data Science Hub",
    thumbnailUrl: "https://img.youtube.com/vi/LHBE6Q9XlzI/maxresdefault.jpg",
    playlistUrl: "https://www.youtube.com/playlist?list=PLQVvvaa0QuDfSfqQuee6K8opKtZsh7sA9",
    category: "Data Science",
    rating: 4.9,
    topics: ["Python", "Pandas", "Data Analysis"]
  }
];

function PlaylistCard({ playlist }) {
  const short = playlist.shortName || playlist.title.split(' ').slice(0,2).join(' ');
  return (
    <div className="pro-playlist-card">
      <div className="pro-playlist-thumbnail">
        <img src={playlist.thumbnailUrl} alt={playlist.title} />
        <div className="pro-playlist-overlay">
          <div className="pro-playlist-short">{short}</div>
        </div>
        <div className="pro-playlist-rating">{playlist.rating} ⭐</div>
      </div>
      <div className="pro-playlist-content">
        <h3 className="pro-playlist-title">{playlist.title}</h3>
        <p className="pro-playlist-author">by {playlist.author}</p>
        <div className="pro-playlist-topics">
          {playlist.topics.map(topic => (
            <span key={topic} className="pro-topic-tag">{topic}</span>
          ))}
        </div>
        <a href={playlist.playlistUrl} target="_blank" rel="noopener noreferrer" className="pro-watch-button">
          Open Playlist
        </a>
      </div>
    </div>
  );
}

export default function ProPlaylists() {
  const { isPro } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');

  if (!isPro) {
    return (
      <div className="pro-upgrade-container">
        <h2>🌟 Upgrade to Pro</h2>
        <p>Get access to premium educational playlists and resources.</p>
        <button className="pro-upgrade-button" onClick={() => window.location.href = '/pricing'}>
          Upgrade Now
        </button>
      </div>
    );
  }

  const filteredPlaylists = selectedCategory === 'all' 
    ? PRO_PLAYLISTS 
    : PRO_PLAYLISTS.filter(p => p.category === selectedCategory);

  const categories = ['all', ...new Set(PRO_PLAYLISTS.map(p => p.category))];

  return (
    <div className="pro-playlists-container">
      <h1>Top Playlists</h1>
      <p className="pro-subtitle">Curated and up-to-date playlists — short names make it easy to find what you want.</p>
      
      <div className="pro-category-filters">
        {categories.map(category => (
          <button
            key={category}
            className={`pro-category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
            style={{textTransform: 'capitalize'}}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      <div className="pro-playlists-grid">
        {filteredPlaylists.map(playlist => (
          <PlaylistCard key={playlist.id} playlist={playlist} />
        ))}
      </div>
    </div>
  );
}