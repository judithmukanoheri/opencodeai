const styles = {
  wrapper: {
    position: 'relative',
    overflow: 'hidden',
  },
  bg: {
    position: 'absolute',
    inset: 0,
    backgroundSize: '400% 400%',
    animation: 'gradientShift 15s ease infinite',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%)',
  },
  content: {
    position: 'relative',
    zIndex: 10,
    height: '100%',
  },
};

const gradients = {
  burger: 'linear-gradient(-45deg, #1a0a00, #3d1a00, #6b3000, #8b4513)',
  pizza: 'linear-gradient(-45deg, #1a0000, #4a0000, #8b0000, #cd5c5c)',
  food: 'linear-gradient(-45deg, #0a1a00, #1a3d00, #2d6b00, #556b2f)',
  chicken: 'linear-gradient(-45deg, #1a0a00, #3d2a00, #8b6914, #d2691e)',
  rice: 'linear-gradient(-45deg, #0a0a1a, #1a1a3d, #2d2d6b, #483d8b)',
};

function VideoBackground({ category = 'food', fallbackImage, className = '', children }) {
  const gradient = gradients[category] || gradients.food;
  const inlineStyles = `
    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
  `;

  return (
    <div style={{ ...styles.wrapper }} className={className}>
      <style>{inlineStyles}</style>
      {fallbackImage ? (
        <img
          src={fallbackImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div
          style={{
            ...styles.bg,
            background: gradient,
          }}
        />
      )}
      <div style={styles.overlay} />
      <div style={styles.content}>{children}</div>
    </div>
  );
}

export default VideoBackground;
