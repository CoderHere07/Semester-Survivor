import { Link } from 'react-router-dom';

const HowToPlay = () => {
    return (
        <div className="container mt-4 animate-float">
            <div className="card shadow-lg">
                <div className="card-body p-5">
                    <div className="text-center mb-5">
                        <h1 className="display-4 text-warning fw-bold">🎓 How to Graduate</h1>
                        <p className="lead">Survive 8 Semesters against the Academic Faculty!</p>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="p-3 border border-secondary rounded h-100 bg-dark">
                                <h3 className="text-success">🔋 Energy</h3>
                                <p>Your life force. If it hits 0, you fall asleep and fail the semester.</p>
                                <p className="small text-muted">Restore it by Sleeping or taking calculated breaks.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="p-3 border border-secondary rounded h-100 bg-dark">
                                <h3 className="text-danger">🤯 Stress</h3>
                                <p>Accumulates as Teachers attack. If it hits 100%, you drop out.</p>
                                <p className="small text-muted">Lower it by defending properly and being prepared.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="p-3 border border-secondary rounded h-100 bg-dark">
                                <h3 className="text-info">🛡️ Mechanics</h3>
                                <ul className="list-unstyled">
                                    <li><strong>Attacks:</strong> Use energy to damage the Teacher's HP.</li>
                                    <li><strong>Defenses:</strong> Mitigate incoming stress or restore stats.</li>
                                    <li><strong>Turn-Based:</strong> Manage your resources wisely!</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 text-center">
                        <h3>Tips for Success</h3>
                        <ul className="list-inline">
                            <li className="list-inline-item mx-3">💡 Keep Stress low</li>
                            <li className="list-inline-item mx-3">💡 Don't Spam Attacks</li>
                            <li className="list-inline-item mx-3">💡 Sleep when needed</li>
                        </ul>
                    </div>

                    <div className="d-grid gap-2 col-6 mx-auto mt-5">
                        <Link to="/" className="btn btn-primary btn-lg">Back to Dashboard</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowToPlay;
