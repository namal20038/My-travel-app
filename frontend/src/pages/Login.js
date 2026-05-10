import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { username, password } = formData;

    // Input fields වල දත්ත වෙනස් වන විට state එක update කිරීම
    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            // Backend එකේ අපි හදපු Login route එකට දත්ත යැවීම
            const res = await axios.post('http://localhost:5000/api/login', { username, password });

            // සාර්ථක නම් ලැබෙන Token එක Browser එකේ save කිරීම
            localStorage.setItem('token', res.data.token);
            
            alert("සාර්ථකව ඇතුළු වුණා!");
            navigate('/'); // Home page එකට යැවීම
            window.location.reload(); // Navbar එක update වීමට
        } catch (err) {
            setError(err.response?.data?.msg || "Login වීමේ දෝෂයක් පවතී");
        }
    };

    return (
        <div style={styles.container}>
            <form style={styles.form} onSubmit={onSubmit}>
                <h2>Admin Login</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                
                <div style={styles.inputGroup}>
                    <label>Username:</label>
                    <input 
                        type="text" name="username" 
                        value={username} onChange={onChange} required 
                    />
                </div>

                <div style={styles.inputGroup}>
                    <label>Password:</label>
                    <input 
                        type="password" name="password" 
                        value={password} onChange={onChange} required 
                    />
                </div>

                <button type="submit" style={styles.button}>Login</button>
            </form>
        </div>
    );
};

// සරල CSS Styles
const styles = {
    container: { display: 'flex', justifyContent: 'center', marginTop: '50px' },
    form: { padding: '30px', border: '1px solid #ccc', borderRadius: '10px', width: '350px' },
    inputGroup: { marginBottom: '15px', display: 'flex', flexDirection: 'column' },
    button: { padding: '10px', background: '#007bff', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '5px' }
};

export default Login;