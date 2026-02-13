import { useState, useEffect } from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';
import socket from '../socket';

const NotificationToast = () => {
    const [show, setShow] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        socket.on('activity_log', (msg) => {
            setMessage(msg);
            setShow(true);
        });

        return () => {
            socket.off('activity_log');
        };
    }, []);

    return (
        <ToastContainer position="top-end" className="p-3" style={{ zIndex: 9999 }}>
            <Toast onClose={() => setShow(false)} show={show} delay={3000} autohide bg="dark">
                <Toast.Header>
                    <strong className="me-auto">Semester Update</strong>
                </Toast.Header>
                <Toast.Body className="text-white">{message}</Toast.Body>
            </Toast>
        </ToastContainer>
    );
};

export default NotificationToast;
