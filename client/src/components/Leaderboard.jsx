import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Leaderboard = () => {
    const [leaders, setLeaders] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const res = await axios.get('http://localhost:5001/api/game/leaderboard');
                setLeaders(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchLeaderboard();
    }, []);

    const filteredLeaders = leaders.filter(leader =>
        leader.username.includes(searchTerm)
    );

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Dean's List (Leaderboard)</h2>

            <div className="row justify-content-center mb-4">
                <div className="col-md-6">
                    <input
                        type="text"
                        className="form-control bg-dark text-white border-secondary"
                        placeholder="Apna naam dhoondo, parhai toh waisay bhi nahi karni..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="card">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-dark table-striped table-hover">
                            <thead>
                                <tr>
                                    <th scope="col">#</th>
                                    <th scope="col">Student</th>
                                    <th scope="col">GPA</th>
                                    <th scope="col">High Score</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredLeaders.length > 0 ? filteredLeaders.map((leader, index) => (
                                    <tr key={index}>
                                        <th scope="row">{index + 1}</th>
                                        <td>{leader.username}</td>
                                        <td>{leader.gpa?.toFixed(2) || '4.00'}</td>
                                        <td>{leader.highScore}</td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="4" className="text-center">No scores yet. Be the first!</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="text-center mt-4">
                <Link to="/" className="btn btn-secondary">Back to Dashboard</Link>
            </div>
        </div>
    );
};

export default Leaderboard;
