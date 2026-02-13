export const STAGES = [
    { id: 1, name: "Semester 1", teacher: "Arslan Tariq Andar Ki Baat: (Mute Button Ki Talaash)", avatar: "👨‍🏫", difficulty: 0.8 },
    { id: 2, name: "Semester 2", teacher: "Fazain ul Mustafa Andar_Ki_Baat:(Mood_Ka_Koi_Bharosa_Nahi)", avatar: "👩‍🏫", difficulty: 1.0 },
    { id: 3, name: "Semester 3", teacher: "Ahtar Ikhlaq Andar_Ki_Baat:(Code_Hard_Niyyat_Soft)", avatar: "👨‍🔬", difficulty: 1.2 },
    { id: 4, name: "Semester 4", teacher: "Ammar Nasir Andar_Ki_Baat:(Lab_Ka_Romeo)", avatar: "👩‍🔬", difficulty: 1.0 },
    { id: 5, name: "Semester 5", teacher: "Faheem Andar_Ki_Baat:(Attention_Ka_Zaalim)", avatar: "🧐", difficulty: 1.0 },
    { id: 6, name: "Semester 6", teacher: "Kainat Andar_Ki_Baat:(Anti_Shadi_Commander)", avatar: "👴", difficulty: 1.0 },
    { id: 7, name: "Semester 7", teacher: "Iqra Tariq Andar_Ki_Baat:(Meri_Marzi)", avatar: "😈", difficulty: 1.0 },
    { id: 8, name: "Semester 8", teacher: "Aneeka Shayan Andar_Ki_Baat:(Kuch ni bola ga)", avatar: "☠️", difficulty: 1.0 },
];

export const TEACHER_ATTACKS = [
    { name: "Class Participation", damage: 5, type: "stress", cooldown: 2, msg: "You were called on to answer a question!" },
    { name: "Pop Quiz", damage: 10, type: "stress", cooldown: 3, msg: "Surprise quiz! Put away your notes." },
    { name: "Assignment", damage: 15, type: "energy", cooldown: 2, msg: "A wild assignment appeared! It uses your energy." },
    { name: "Group Project", damage: 15, type: "stress", cooldown: 4, msg: "Your group members are ghosting you. Stress rising." },
    { name: "Midterm Exam", damage: 20, type: "stress", cooldown: 5, msg: "Heavy damage from the Midterm!" },
];

export const STUDENT_ACTIONS = [
    { id: 'attack_ontime', name: "On-Time Submission", type: "attack", cost: 5, damage: 20, stat: "energy", msg: "You submitted perfectly on time. The teacher is pleased." },
    { id: 'attack_extra', name: "Extra Credit", type: "attack", cost: 15, damage: 35, stat: "energy", msg: "You did the optional reading. Critical hit!" },
    { id: 'attack_smart', name: "Smart Question", type: "attack", cost: 0, damage: 10, stat: "energy", msg: "You asked a thoughtful question. The class is impressed." },
    { id: 'defend_notes', name: "Take Notes", type: "defense", cost: 5, effect: "reduce_stress", value: 20, stat: "energy", msg: "You took detailed notes. Prepared for the next attack." },
    { id: 'defend_sleep', name: "Power Nap", type: "heal", cost: 0, effect: "restore_energy", value: 40, stat: "time", msg: "You slept through a lecture. Energy restored, but you missed info." },
];
