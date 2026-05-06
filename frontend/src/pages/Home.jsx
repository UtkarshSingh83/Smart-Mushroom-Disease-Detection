import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, BarChart2, UploadCloud } from 'lucide-react';

const Home = () => {
    return (
        <div className="home-container">
            <header className="hero text-center py-5 bg-gradient-primary-dark text-white rounded-4 shadow-lg mb-5">
                <div className="container py-5">
                    <h1 className="display-3 fw-bold mb-3 animate-fade-in">Smart Mushroom Disease Detection</h1>
                    <p className="lead mb-4 opacity-75">AI-powered diagnostic system for commercial mushroom farming.</p>
                    <div className="d-flex justify-content-center gap-3">
                        <Link to="/register" className="btn btn-light btn-lg px-5 rounded-pill fw-bold shadow">Get Started</Link>
                        <Link to="/login" className="btn btn-outline-light btn-lg px-5 rounded-pill">Login</Link>
                    </div>
                </div>
            </header>

            <section className="features row g-4 py-5">
                <div className="col-md-3 text-center">
                    <div className="feature-card p-4 rounded-4 bg-white shadow-sm border-0 h-100">
                        <div className="icon-box bg-primary-soft text-primary mb-3 mx-auto">
                            <UploadCloud size={32} />
                        </div>
                        <h5>Instant Upload</h5>
                        <p className="text-muted small">Quickly upload high-resolution mushroom images for analysis.</p>
                    </div>
                </div>
                <div className="col-md-3 text-center">
                    <div className="feature-card p-4 rounded-4 bg-white shadow-sm border-0 h-100">
                        <div className="icon-box bg-success-soft text-success mb-3 mx-auto">
                            <ShieldCheck size={32} />
                        </div>
                        <h5>90%+ Accuracy</h5>
                        <p className="text-muted small">Powered by MobileNetV2 deep learning architecture.</p>
                    </div>
                </div>
                <div className="col-md-3 text-center">
                    <div className="feature-card p-4 rounded-4 bg-white shadow-sm border-0 h-100">
                        <div className="icon-box bg-warning-soft text-warning mb-3 mx-auto">
                            <Zap size={32} />
                        </div>
                        <h5>Real-time Results</h5>
                        <p className="text-muted small">Get results in under 3 seconds with treatment advice.</p>
                    </div>
                </div>
                <div className="col-md-3 text-center">
                    <div className="feature-card p-4 rounded-4 bg-white shadow-sm border-0 h-100">
                        <div className="icon-box bg-info-soft text-info mb-3 mx-auto">
                            <BarChart2 size={32} />
                        </div>
                        <h5>Analytics Hub</h5>
                        <p className="text-muted small">Track disease trends and farm health over time.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
