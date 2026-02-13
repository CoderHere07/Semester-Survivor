import { useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { updateStats, setStage, switchTurn, resetGame, incrementAttackCount, resetAttackCount, updateGpa } from '../store/gameSlice';
import { STAGES, TEACHER_ATTACKS, STUDENT_ACTIONS } from '../gameData';
import socket from '../socket';
import axios from 'axios';

// Import Sounds
import assignmentSound from '../sounds/Assignment.mp3';
import classParticipationSound from '../sounds/cp.mp3';
import extraCreditSound from '../sounds/extracredit.mp3';
import midtermSound from '../sounds/midterm.mp3';
import ontimeSound from '../sounds/ontime.mp3';
import powernapSound from '../sounds/powernap.mp3';
import projectSound from '../sounds/project.mp3';
import quizSound from '../sounds/quiz.mp3';
import smartQuestionSound from '../sounds/question.mp3';
import takeNotesSound from '../sounds/takenotes.mp3';
import semesterClearSound from '../sounds/semester clear.mp3';
import semesterFailedSound from '../sounds/semester failed.mp3';

const BattleArena = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { stage, energy, stress, preparation, isGameOver, turn, gpa, attackCount } = useSelector((state) => state.game);
    const { user } = useSelector((state) => state.auth);

    const [teacherHP, setTeacherHP] = useState(100);
    const [currentStageData, setCurrentStageData] = useState(STAGES[0]);

    // Animation States
    const [teacherAnim, setTeacherAnim] = useState('animate-float');
    const [studentAnim, setStudentAnim] = useState('');
    const [floatingTexts, setFloatingTexts] = useState([]);
    const [projectile, setProjectile] = useState(null); // { type: 'student'|'teacher', icon: '📝' }
    const [showVictoryModal, setShowVictoryModal] = useState(false);
    const [isSoundPlaying, setIsSoundPlaying] = useState(false);

    const STUDENT_AVATAR = "😎";

    const playSound = (soundFile) => {
        return new Promise((resolve) => {
            const audio = new Audio(soundFile);
            setIsSoundPlaying(true);
            audio.onended = () => {
                setIsSoundPlaying(false);
                resolve();
            };
            audio.onerror = (e) => {
                console.error("Error playing sound:", e);
                setIsSoundPlaying(false);
                resolve();
            };
            audio.play().catch(e => {
                console.error("Play prevented or failed:", e);
                setIsSoundPlaying(false);
                resolve();
            });
        });
    };

    useEffect(() => {
        const stageData = STAGES.find(s => s.id === stage);
        if (stageData) setCurrentStageData(stageData);
        if (user && !isGameOver) socket.emit('start_stage', { username: user.username, stage });
    }, [stage, user, isGameOver]);


    useEffect(() => {
        if (isGameOver) {
            playSound(semesterFailedSound);
        }
    }, [isGameOver]);

    useEffect(() => {
        if (isGameOver || showVictoryModal) return;
        if (turn === 'teacher') {
            const timer = setTimeout(() => handleTeacherTurn(), 1000);
            return () => clearTimeout(timer);
        }
    }, [turn, isGameOver, showVictoryModal]);

    const addFloatingText = (text, type) => {
        const id = Date.now();
        const isStudentTarget = type === 'damage-student' || type === 'heal-student';
        const x = isStudentTarget ? '20%' : '80%';
        const y = '40%';
        let color = '#fff';
        if (type === 'damage-student') color = '#ff5252';
        if (type === 'damage-teacher') color = '#ffab40';
        if (type === 'heal-student') color = '#69f0ae';
        if (type === 'buff') color = '#40c4ff';

        setFloatingTexts(prev => [...prev, { id, text, x, y, color }]);
        setTimeout(() => setFloatingTexts(prev => prev.filter(ft => ft.id !== id)), 1000);
    };

    const triggerProjectile = (type, icon, callback) => {
        setProjectile({ type, icon });
        setTimeout(() => {
            setProjectile(null);
            callback();
        }, 600); // Sync with CSS animation duration
    };

    const handleTeacherTurn = () => {
        const attack = TEACHER_ATTACKS[Math.floor(Math.random() * TEACHER_ATTACKS.length)];
        const damage = Math.floor(attack.damage * currentStageData.difficulty);

        setTeacherAnim('action-teacher-attack');
        setTimeout(() => setTeacherAnim('animate-float'), 500);

        const attackSounds = {
            "Assignment": assignmentSound,
            "Class Participation": classParticipationSound,
            "Group Project": projectSound,
            "Midterm Exam": midtermSound,
            "Pop Quiz": quizSound
        };
        if (attackSounds[attack.name]) {
            playSound(attackSounds[attack.name]).then(() => {
                // Throw Projectile
                triggerProjectile('teacher', '🍎', () => {
                    // On Hit
                    setStudentAnim('animate-shake');
                    addFloatingText(`-${damage} ${attack.type === 'stress' ? '🤯' : '⚡'}`, 'damage-student');
                    setTimeout(() => setStudentAnim(''), 500);

                    if (attack.type === 'stress') {
                        dispatch(updateStats({ stress: damage }));
                    } else {
                        dispatch(updateStats({ energy: -damage }));
                    }
                    dispatch(switchTurn());
                });
            });
        } else {
            // Fallback if no sound
            triggerProjectile('teacher', '🍎', () => {
                setStudentAnim('animate-shake');
                addFloatingText(`-${damage} ${attack.type === 'stress' ? '🤯' : '⚡'}`, 'damage-student');
                setTimeout(() => setStudentAnim(''), 500);
                if (attack.type === 'stress') dispatch(updateStats({ stress: damage }));
                else dispatch(updateStats({ energy: -damage }));
                dispatch(switchTurn());
            });
        }
    };

    const handlePlayerAction = async (action) => {
        if (turn !== 'player' || isGameOver || isSoundPlaying) return;
        if (action.stat === 'energy' && energy < action.cost) {
            addFloatingText("No Energy! ❌", 'damage-student');
            return;
        }

        const actionSounds = {
            "attack_ontime": ontimeSound,
            "attack_extra": extraCreditSound,
            "attack_smart": smartQuestionSound,
            "defend_notes": takeNotesSound,
            "defend_sleep": powernapSound
        };

        if (actionSounds[action.id]) await playSound(actionSounds[action.id]);

        setStudentAnim('action-student-attack');
        setTimeout(() => setStudentAnim(''), 500);

        dispatch(incrementAttackCount());

        if (action.type === 'attack') {
            dispatch(updateStats({ energy: -action.cost }));
            // Throw Projectile
            triggerProjectile('student', '📝', () => {
                // On Hit
                setTeacherAnim('animate-shake');
                addFloatingText(`-${action.damage} HP 💥`, 'damage-teacher');
                setTimeout(() => setTeacherAnim('animate-float'), 500);

                const newHP = teacherHP - action.damage;
                setTeacherHP(Math.max(0, newHP));

                if (newHP <= 0) {
                    handleVictory(attackCount + 1);
                } else {
                    dispatch(switchTurn());
                }
            });
        } else {
            // Defense/Heal (Instant)
            triggerProjectile('student', '✨', () => {
                if (action.type === 'heal') addFloatingText(`+${action.value} Energy 🔋`, 'heal-student');
                if (action.type === 'defense') addFloatingText(`-${action.value} Stress 🧘`, 'buff');

                if (action.stat === 'energy') dispatch(updateStats({ energy: -action.cost }));

                if (action.type === 'defense') dispatch(updateStats({ stress: -action.value }));
                if (action.type === 'heal') dispatch(updateStats({ energy: action.value }));

                dispatch(switchTurn());
            });
        }
    };

    // Auto-Save on Turn Change (Mid-battle persistence)
    useEffect(() => {
        if (!isGameOver && currentStageData && user) {
            if (turn === 'player' || turn === 'teacher') {
                saveProgress(stage, energy, stress, preparation, gpa, attackCount);
            }
        }
    }, [turn, energy, stress, isGameOver]);

    const saveProgress = async (nextStage, currentEnergy, currentStress, currentPrep, currentGpa, currentAttacks) => {
        try {
            const token = localStorage.getItem('token');
            if (isNaN(currentEnergy) || isNaN(currentStress)) return;

            await axios.post('http://localhost:5001/api/game/save', {
                stage: nextStage,
                energy: currentEnergy,
                stress: currentStress,
                preparation: currentPrep,
                isGameOver: false,
                inventory: [],
                gpa: currentGpa,
                attackCount: currentAttacks
            }, {
                headers: { 'x-auth-token': token }
            });
        } catch (err) {
            console.error("Failed to save progress");
        }
    };

    const handleVictory = (finalActions = attackCount) => {
        playSound(semesterClearSound);
        socket.emit('clear_stage', { username: user.username, stage });

        // Calculate GPA based on finalActions (including the winning blow)
        // 4 or less actions = 4.0
        // each extra attack = -0.5
        const semesterGpa = finalActions <= 4 ? 4.0 : Math.max(1.0, 4.0 - (finalActions - 4) * 0.5);

        // Update cumulative GPA
        const newGpa = stage === 1 ? semesterGpa : (parseFloat(gpa) * (stage - 1) + semesterGpa) / stage;
        const formattedGpa = newGpa.toFixed(2);
        dispatch(updateGpa(formattedGpa));

        const nextStage = parseInt(stage) + 1;
        const recoveredEnergy = Math.min(100, energy + 10);
        const reducedStress = Math.max(0, stress - 10);

        if (stage < 8) {
            saveProgress(nextStage, recoveredEnergy, reducedStress, preparation, formattedGpa, 0);
            setTimeout(() => setShowVictoryModal(true), 1000);
        } else {
            handleGameWin(formattedGpa);
        }
    };

    const nextSemester = () => {
        const nextStage = parseInt(stage) + 1;
        setShowVictoryModal(false);
        dispatch(setStage(nextStage));
        dispatch(resetAttackCount());
        setTeacherHP(100);
        dispatch(updateStats({ stress: -10, energy: 10 })); // Reduced recovery (Harder)
        // Force Teacher Turn
        if (turn === 'player') dispatch(switchTurn());
    };

    const goToDashboard = () => {
        setShowVictoryModal(false);
        navigate('/');
    };

    const handleGameWin = async (finalGpa) => {
        // Final Save for graduation
        saveProgress(8, energy, stress, preparation, finalGpa, 0);
        navigate('/leaderboard');
    };

    if (isGameOver) {
        return (
            <div className="container text-center mt-5">
                <h1 className="text-danger display-1 animate-shake">GAME OVER</h1>
                <h3 className="text-white">Semesters Cleared: {stage - 1}</h3>
                <h4 className="text-warning">Final GPA: {gpa}</h4>
                <button className="btn btn-warning btn-lg mt-3" onClick={() => { dispatch(resetGame()); navigate('/'); }} disabled={isSoundPlaying}>Restart</button>
            </div>
        );
    }

    if (!currentStageData) return <div className="text-center mt-5 text-white"><h1>Loading...</h1></div>;

    const attacks = STUDENT_ACTIONS.filter(a => a.type === 'attack');
    const defenses = STUDENT_ACTIONS.filter(a => a.type === 'defense' || a.type === 'heal');

    return (
        <div className="container-fluid mt-4 position-relative" style={{ maxWidth: '1200px' }}>

            {/* Victory Modal */}
            {showVictoryModal && (
                <div className="modal-overlay">
                    <div className="card p-5 text-center" style={{ maxWidth: '500px' }}>
                        <h2 className="text-success mb-2">You Passed Semester {stage}!</h2>
                        <h4 className="text-warning mb-4">Semester GPA: {(attackCount <= 4 ? 4.0 : Math.max(1.0, 4.0 - (attackCount - 4) * 0.5)).toFixed(2)}</h4>
                        <p className="lead text-white-50">Cumulative GPA: <span className="text-white">{gpa}</span></p>
                        <div className="d-flex gap-3 justify-content-center mt-4">
                            <button className="btn btn-secondary" onClick={goToDashboard} disabled={isSoundPlaying}>Dashboard</button>
                            <button className="btn btn-success btn-lg" onClick={nextSemester} disabled={isSoundPlaying}>Next Semester ➡</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Projectile */}
            {projectile && (
                <div className={`projectile projectile-${projectile.type}`}
                    style={{
                        left: projectile.type === 'student' ? '25%' : '75%',
                        top: '40%'
                    }}>
                    {projectile.icon}
                </div>
            )}

            {/* Floating Text */}
            {floatingTexts.map(ft => (
                <div key={ft.id} className="floating-text" style={{ left: ft.x, top: ft.y, color: ft.color }}>
                    {ft.text}
                </div>
            ))}

            <div className="row mb-4">
                <div className="col text-center">
                    <span className="badge bg-secondary fs-6 p-2 mb-2">Semester {stage}/8</span>
                    <h2 className="text-white fw-bold">{currentStageData.name}</h2>
                </div>
            </div>

            <div className="row align-items-center">

                {/* Student */}
                <div className="col-md-4 order-md-1 mb-4">
                    <div className={`card border-success shadow-lg mb-3 ${studentAnim}`}>
                        <div className="card-body p-4 text-center">
                            <div className="display-1 mb-2">{STUDENT_AVATAR}</div>
                            <h3 className="card-title text-success fw-bold">{user?.username}</h3>
                            <div className="progress mt-2" style={{ height: '10px' }}><div className="progress-bar bg-success" style={{ width: `${energy}%` }}></div></div>
                            <small>Energy: {energy}%</small>
                            <div className="progress mt-2" style={{ height: '10px' }}><div className="progress-bar bg-danger" style={{ width: `${stress}%` }}></div></div>
                            <small>Stress: {stress}%</small>
                            <div className="mt-3">
                                <span className="badge bg-primary">GPA: {gpa}</span>
                                <span className="badge bg-secondary ms-2">Actions: {attackCount}</span>
                            </div>
                        </div>
                    </div>

                    <div className="row g-2">
                        <div className="col-12"><h5 className="text-danger border-bottom border-danger pb-1">Attacks</h5></div>
                        {attacks.map(action => (
                            <div key={action.id} className="col-12">
                                <button className="btn btn-outline-danger w-100 text-start"
                                    onClick={() => handlePlayerAction(action)} disabled={turn === 'teacher' || isSoundPlaying}>
                                    {action.name} <span className="float-end badge bg-dark">-{action.cost}⚡</span>
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="row g-2 mt-2">
                        <div className="col-12"><h5 className="text-info border-bottom border-info pb-1">Defense</h5></div>
                        {defenses.map(action => (
                            <div key={action.id} className="col-12">
                                <button className="btn btn-outline-info w-100 text-start"
                                    onClick={() => handlePlayerAction(action)} disabled={turn === 'teacher' || isSoundPlaying}>
                                    {action.name} <span className="float-end badge bg-dark">{action.cost > 0 ? `-${action.cost}⚡` : 'Free'}</span>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* VS Indicator */}
                <div className="col-md-4 order-md-2 mb-4">
                    <div className="text-center mb-4"><h1 className="display-1 fw-bold text-warning animate-pulse">VS</h1></div>
                </div>

                {/* Teacher */}
                <div className="col-md-4 order-md-3 mb-4 text-center">
                    <div className={`card border-danger shadow-lg ${teacherAnim}`}>
                        <div className="card-body p-5">
                            <div className="display-1 mb-3">{currentStageData.avatar}</div>
                            <h2 className="fw-bold text-danger">{currentStageData.teacher}</h2>
                            <div className="progress mt-4 ms-auto me-auto" style={{ width: '80%', height: '10px' }}>
                                <div className="progress-bar bg-danger" style={{ width: `${teacherHP}%` }}></div>
                            </div>
                            <p className="small text-muted">HP: {teacherHP}%</p>
                        </div>
                    </div>
                    {turn === 'teacher' && <div className="mt-3 text-danger fw-bold animate-pulse">Running Class...</div>}
                </div>

            </div>
        </div>
    );
};

export default BattleArena;
