const UI = ({ activeSection, setActiveSection }) => {
    if (!activeSection) return null;

    return (
        <div 
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'rgba(5, 5, 10, 0.7)',
                backdropFilter: 'blur(10px)',
                zIndex: 100,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontFamily: '"Inter", "Segoe UI", sans-serif'
            }}
        >
            <div 
                style={{
                    backgroundColor: 'rgba(20, 25, 40, 0.85)',
                    border: '1px solid rgba(80, 140, 255, 0.3)',
                    color: '#e0e5ff',
                    padding: '40px',
                    borderRadius: '16px',
                    width: '80%',
                    maxWidth: '800px',
                    boxShadow: '0 0 40px rgba(80, 140, 255, 0.2)',
                }}
            >
                <h1 style={{ marginTop: 0, color: '#6ab0ff', textShadow: '0 0 10px rgba(106, 176, 255, 0.4)' }}>
                    {activeSection}
                </h1>
                
                <div style={{ lineHeight: '1.6', fontSize: '1.1rem', marginBottom: '30px' }}>
                    <p style={{ color: '#a0b0d0' }}>Here is where you will list your experience with {activeSection}.</p>
                    <ul style={{ paddingLeft: '20px' }}>
                        <li style={{ marginBottom: '8px' }}>Developed RESTful APIs...</li>
                        <li style={{ marginBottom: '8px' }}>Integrated modern solutions...</li>
                        <li style={{ marginBottom: '8px' }}>Managed dynamic infrastructure...</li>
                    </ul>
                </div>

                <button 
                    onClick={() => setActiveSection(null)}
                    style={{
                        padding: '12px 24px',
                        fontSize: '1rem',
                        background: 'linear-gradient(135deg, #4A90E2, #0056b3)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        boxShadow: '0 4px 15px rgba(74, 144, 226, 0.4)',
                        transition: 'transform 0.2s',
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                >
                    Close & Return
                </button>
            </div>
        </div>
    );
}

export default UI;