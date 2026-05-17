import React from 'react';
import { useAuth } from '../context/AuthContext';
import ProPlaylists from '../pages/ProPlaylists';
import Booking from '../pages/Booking';

export default function BookOrPlaylists() {
	const { isPro, loading } = useAuth();

	if (loading) return <div className="loading">Loading...</div>;

	return isPro ? <ProPlaylists /> : <Booking />;
}
