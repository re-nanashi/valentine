import React, { useState, useEffect, useRef } from 'react';

export default function ValentineProposal() {
  const [isHoveringYes, setIsHoveringYes] = useState(false);
  const [isCursorNearNo, setIsCursorNearNo] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState(null);
  const [hasAccepted, setHasAccepted] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const noButtonRef = useRef(null);
  const containerRef = useRef(null);
  const yesButtonRef = useRef(null);
  const buttonContainerRef = useRef(null);

  var timeLastHovered = null;

  // Cat GIF URLs
  const catWithFlower = "https://media.tenor.com/gD1awOKldpcAAAAM/nanobombs-cat.gif";
  const dancingCat = "https://media.tenor.com/5BYK-WS0__gAAAAM/cool-fun.gif";
  const catWithGun = "https://media.tenor.com/dhuQV_msfiUAAAAM/cat-gun.gif"
  const catCouple = "https://media.tenor.com/XBi1N3KRSHMAAAAM/kiss.gif"

  const getCurrentGif = () => {
    if (hasAccepted) return catCouple;
    if (isCursorNearNo) return catWithGun;
    if (isHoveringYes) return dancingCat;

    while (Date.now - timeLastHovered < 3000) {
      // Do nothing
    }

    return catWithFlower;
  };

  // Track mouse movement to detect proximity to No button
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (hasAccepted || !noButtonRef.current || !containerRef.current) return;

      const noButton = noButtonRef.current;
      const rect = noButton.getBoundingClientRect();
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // Calculate distance from cursor to button center
      const buttonCenterX = rect.left + rect.width / 2;
      const buttonCenterY = rect.top + rect.height / 2;
      const distance = Math.sqrt(
        Math.pow(mouseX - buttonCenterX, 2) + Math.pow(mouseY - buttonCenterY, 2)
      );

      // Threshold distance for "near" detection (300px)
      const proximityThreshold = 300;

      if (distance < proximityThreshold) {
        setIsCursorNearNo(true);
        
        timeLastHovered = Date.now(); 

        // Move button away from cursor
        const containerRect = containerRef.current.getBoundingClientRect();
        const yesButtonRect = yesButtonRef.current?.getBoundingClientRect();
        
        const buttonWidth = 180;
        const buttonHeight = 70;
        const padding = 80;
        
        let newX, newY;
        let attempts = 0;
        const maxAttempts = 50;
        
        do {
          // Random position within safe bounds (relative to container)
          const randomX = Math.random() * (containerRect.width - buttonWidth - padding * 2) + padding;
          const randomY = Math.random() * (containerRect.height - buttonHeight - padding * 2) + padding;
          
          newX = randomX + buttonWidth / 2;
          newY = randomY + buttonHeight / 2;
          attempts++;
          
          // Check if new position overlaps with Yes button
          const noLeft = newX - buttonWidth / 2;
          const noRight = newX + buttonWidth / 2;
          const noTop = newY - buttonHeight / 2;
          const noBottom = newY + buttonHeight / 2;
          
          if (yesButtonRect) {
            const yesLeft = yesButtonRect.left - containerRect.left;
            const yesRight = yesLeft + yesButtonRect.width;
            const yesTop = yesButtonRect.top - containerRect.top;
            const yesBottom = yesTop + yesButtonRect.height;
            
            const overlaps = !(noRight < yesLeft - 30 || 
                              noLeft > yesRight + 30 || 
                              noBottom < yesTop - 30 || 
                              noTop > yesBottom + 30);
            
            if (!overlaps) break;
          } else {
            break;
          }
        } while (attempts < maxAttempts);
        
        setNoButtonPosition({ x: newX, y: newY });
      } else {
        setIsCursorNearNo(false);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, [hasAccepted]);

  // Generate confetti
  const generateConfetti = () => {
    const colors = ['#ff6b9d', '#c44569', '#f8b500', '#ff3838', '#ff6348', '#ffa502'];
    const newConfetti = [];
    
    for (let i = 0; i < 100; i++) {
      newConfetti.push({
        id: i,
        x: Math.random() * 100,
        y: -10,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 10 + 5,
        speedY: Math.random() * 3 + 2,
        speedX: (Math.random() - 0.5) * 2,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10
      });
    }
    
    setConfetti(newConfetti);
  };

  // Animate confetti
  useEffect(() => {
    if (!hasAccepted) return;

    const interval = setInterval(() => {
      setConfetti(prev => 
        prev.map(piece => ({
          ...piece,
          y: piece.y + piece.speedY,
          x: piece.x + piece.speedX,
          rotation: piece.rotation + piece.rotationSpeed
        })).filter(piece => piece.y < 110)
      );
    }, 50);

    return () => clearInterval(interval);
  }, [hasAccepted]);

  const handleYesClick = () => {
    setHasAccepted(true);
    generateConfetti();
  };

  return (
    <div 
      ref={containerRef}
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '"Playfair Display", Georgia, serif',
        position: 'relative',
        overflow: 'hidden',
        padding: '20px'
      }}
    >
      {/* Animated background hearts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Poppins:wght@400;600&display=swap');
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          10%, 30% { transform: scale(0.9); }
          20%, 40% { transform: scale(1.1); }
        }
        
        .valentine-title {
          animation: fadeInUp 0.8s ease-out;
        }
        
        .cat-container {
          animation: fadeInUp 1s ease-out 0.2s backwards;
        }
        
        .button-container {
          animation: fadeInUp 1s ease-out 0.4s backwards;
        }
        
        .yes-button {
          transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        
        .yes-button:hover {
          transform: scale(1.1);
          box-shadow: 0 10px 40px rgba(255, 107, 157, 0.6);
        }
        
        .no-button {
          transition: all 0.2s ease-out;
          position: absolute;
          cursor: pointer;
        }
        
        .heart-bg {
          position: absolute;
          font-size: 50px;
          opacity: 0.1;
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      {/* Floating hearts in background */}
      <div className="heart-bg" style={{ top: '10%', left: '10%', animationDelay: '0s' }}>💕</div>
      <div className="heart-bg" style={{ top: '20%', right: '15%', animationDelay: '1s' }}>❤️</div>
      <div className="heart-bg" style={{ bottom: '15%', left: '20%', animationDelay: '2s' }}>💖</div>
      <div className="heart-bg" style={{ bottom: '25%', right: '10%', animationDelay: '1.5s' }}>💝</div>
      <div className="heart-bg" style={{ top: '50%', left: '5%', animationDelay: '0.5s' }}>💗</div>
      <div className="heart-bg" style={{ top: '40%', right: '5%', animationDelay: '2.5s' }}>💓</div>

      {/* Confetti */}
      {confetti.map(piece => (
        <div
          key={piece.id}
          style={{
            position: 'absolute',
            left: `${piece.x}%`,
            top: `${piece.y}%`,
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            backgroundColor: piece.color,
            transform: `rotate(${piece.rotation}deg)`,
            borderRadius: '50%',
            pointerEvents: 'none'
          }}
        />
      ))}

      {/* Main content */}
      <div style={{
        textAlign: 'center',
        zIndex: 1,
        maxWidth: '1500px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <h1 
          className="valentine-title"
          style={{
            fontSize: 'clamp(2rem, 8vw, 5rem)',
            color: '#fff',
            marginBottom: '2rem',
            textShadow: '0 4px 20px rgba(0,0,0,0.3)',
            fontWeight: '900',
            letterSpacing: '2px'
          }}
        >
          {hasAccepted ? '🎉 YAY! 🎉' : 'Will you be my valentine, babu-san?'}
        </h1>

        {/* Cat GIF - Centered */}
        <div 
          className="cat-container"
          style={{
            marginBottom: '3rem',
            animation: isHoveringYes ? 'pulse 0.5s ease-in-out infinite' : 'none',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <img 
            src={getCurrentGif()} 
            alt="Cute cat"
            style={{
              width: '300px',
              height: '300px',
              objectFit: 'cover',
              borderRadius: '20px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
              border: '5px solid rgba(255,255,255,0.3)',
              transition: 'all 0.3s ease'
            }}
          />
        </div>

        {/* Buttons */}
        {!hasAccepted && (
          <div 
            ref={buttonContainerRef}
            className="button-container"
            style={{
              display: 'flex',
              gap: '2rem',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
              minHeight: '80px',
              width: '100%'
            }}
          >
            <button
              ref={yesButtonRef}
              className="yes-button"
              onMouseEnter={() => setIsHoveringYes(true)}
              onMouseLeave={() => setIsHoveringYes(false)}
              onClick={handleYesClick}
              style={{
                padding: '20px 60px',
                fontSize: '2rem',
                fontWeight: '600',
                fontFamily: '"Poppins", sans-serif',
                backgroundColor: '#ff6b9d',
                color: '#fff',
                border: 'none',
                borderRadius: '50px',
                cursor: 'pointer',
                boxShadow: '0 8px 30px rgba(255, 107, 157, 0.4)',
                zIndex: 2
              }}
            >
              Yes! 💖
            </button>

            <button
              ref={noButtonRef}
              className="no-button"
              style={{
                padding: '20px 60px',
                fontSize: '2rem',
                fontWeight: '600',
                fontFamily: '"Poppins", sans-serif',
                backgroundColor: '#e74c3c',
                color: '#fff',
                border: 'none',
                borderRadius: '50px',
                boxShadow: '0 8px 30px rgba(231, 76, 60, 0.4)',
                position: noButtonPosition ? 'fixed' : 'relative',
                left: noButtonPosition ? `${noButtonPosition.x}px` : 'auto',
                top: noButtonPosition ? `${noButtonPosition.y}px` : 'auto',
                transform: noButtonPosition ? 'translate(-50%, -50%)' : 'none',
                pointerEvents: 'none',
                zIndex: 1
              }}
            >
              No 😢
            </button>
          </div>
        )}

        {hasAccepted && (
          <p style={{
            fontSize: '2rem',
            color: '#fff',
            fontFamily: '"Poppins", sans-serif',
            textShadow: '0 2px 10px rgba(0,0,0,0.3)',
            animation: 'heartbeat 1s ease-in-out infinite'
          }}>
            wowowowowoowowow I love you so much babyyyyyyyyyyy 😻💕
            Send me the screenshot of your decision! 😁🥰
          </p>
        )}
      </div>
    </div>
  );
}