import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { logout, loadUser } from '../store/authSlice'; // Added loadUser
import { resetGame, setGameState } from '../store/gameSlice';
import socket from '../socket';
import axios from 'axios';

const Dashboard = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { stage, isGameOver, gpa } = useSelector((state) => state.game);

    const onLogout = () => {
        dispatch(logout());
        dispatch(resetGame());
        navigate('/login');
    };

    // Initial Load: Fetch User & Game State
    useEffect(() => {
        dispatch(loadUser());

        const loadGame = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;

                const res = await axios.get('http://localhost:5001/api/game', {
                    headers: { 'x-auth-token': token }
                });

                if (res.data) {
                    dispatch(setGameState(res.data));
                }
            } catch (err) {
                console.error("Failed to load game state", err);
            }
        };
        loadGame();
    }, [dispatch]);

    // Socket Join (depends on user being loaded)
    useEffect(() => {
        if (user) {
            socket.emit('join_game', user.username);
        }
    }, [user]);
    // actually, if we include 'user' and loadUser updates 'user', it might loop? 
    // loadUser updates user -> Effect runs -> loadUser -> updates user...
    // Yes, we should probably ONLY run on mount.
    // But we need 'user.username' for socket. 
    // Let's split changes. Or just use a separate effect for mount.

    // Better: 
    // UseEffect 1: [] -> loadUser()
    // UseEffect 2: [user] -> socket stuff.


    return (
        <div className="dashboard-container mt-4">
            <div className="row mb-4">
                <div className="col-md-8">
                    <h1 className="display-4">Welcome, {user && user.username}</h1>
                    <p className="lead">Ready to survive another semester?</p>
                    <Link to="/how-to-play" className="btn btn-outline-info btn-sm">📖 How to Play</Link>
                </div>
                <div className="col-md-4 text-end">
                    <button className="btn btn-outline-danger" onClick={onLogout}>
                        Logout
                    </button>
                </div>
            </div>

            <div className="row">
                <div className="col-md-4 mb-3">
                    <div className="card h-100 text-center">
                        <div className="card-body d-flex flex-column justify-content-center">
                            <h3 className="card-title">Semester {stage}</h3>
                            <p className="card-text">Current Academic Stage</p>
                            <Link to="/battle" className="btn btn-success btn-lg mt-3">
                                {isGameOver ? "Repeat Semester" : "Enter Class"}
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card h-100 text-center">
                        <div className="card-body d-flex flex-column justify-content-center">
                            <h3 className="card-title">Leaderboard</h3>
                            <p className="card-text">See top performing students</p>
                            <Link to="/leaderboard" className="btn btn-primary mt-3">
                                View Rankings
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card h-100">
                        <div className="card-body">
                            <h5 className="card-title">Student Profile</h5>
                            <ul className="list-group list-group-flush bg-transparent">
                                <li className="list-group-item bg-transparent text-white">Name: {user && user.username}</li>
                                <li className="list-group-item bg-transparent text-white">Current GPA: <span className="text-warning fw-bold">{gpa}</span></li>
                                <li className="list-group-item bg-transparent text-white">Top Semester: {user && (user.highScore || 1)}</li>
                                <li className="list-group-item bg-transparent text-white">Status: {isGameOver ? "Expelled" : "Active Student"}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
