export default function StarField({ scrollY }) {
  const moderateStarsOpacity = Math.min(scrollY / 800, 1)
  const denseStarsOpacity = Math.max(0, Math.min((scrollY - 1200) / 800, 1))

  return (
    <>
      {/* Moderate Stars Overlay */}
      <div 
        className="fixed inset-0 -z-10 transition-opacity duration-1000"
        style={{
          opacity: moderateStarsOpacity,
          backgroundImage: `
            radial-gradient(1px 2px at 120px 130px, white, transparent),
            radial-gradient(1px 2px at 260px 260px, white, transparent),
            radial-gradient(2px 2px at 380px 420px, white, transparent),
            radial-gradient(1px 1px at 580px 220px, white, transparent),
            radial-gradient(1px 1px at 780px 400px, white, transparent),
            radial-gradient(1px 2px at 480px 300px, white, transparent),
            radial-gradient(2px 2px at 80px 340px, white, transparent),
            radial-gradient(2px 2px at 20px 30px, white, transparent),
            radial-gradient(2px 2px at 40px 70px, white, transparent),
            radial-gradient(1px 1px at 90px 40px, white, transparent),
            radial-gradient(1px 1px at 130px 180px, white, transparent),
            radial-gradient(2px 2px at 166px 30px, white, transparent),
            radial-gradient(1px 1px at 200px 60px, white, transparent),
            radial-gradient(1px 1px at 250px 20px, white, transparent),
            radial-gradient(2px 2px at 300px 90px, white, transparent),
            radial-gradient(1px 1px at 350px 50px, white, transparent),
            radial-gradient(1px 1px at 400px 10px, white, transparent),
            radial-gradient(2px 2px at 450px 70px, white, transparent),
            radial-gradient(1px 1px at 500px 30px, white, transparent),
            radial-gradient(1px 1px at 550px 80px, white, transparent),
            radial-gradient(2px 2px at 600px 40px, white, transparent),
            radial-gradient(1px 1px at 650px 20px, white, transparent),
            radial-gradient(1px 1px at 700px 60px, white, transparent),
            radial-gradient(2px 2px at 750px 90px, white, transparent),
            radial-gradient(1px 1px at 800px 10px, white, transparent),
            radial-gradient(1px 1px at 850px 50px, white, transparent),
            radial-gradient(2px 2px at 900px 30px, white, transparent)
          `,
          backgroundRepeat: 'repeat',
          backgroundSize: '1000px 1000px'
        }}
      />
      
      {/* Dense Star Field Overlay */}
      <div 
        className="fixed inset-0 -z-10 transition-opacity duration-1000"
        style={{
          opacity: denseStarsOpacity,
          backgroundImage: `
            radial-gradient(2px 2px at 20px 30px, white, transparent),
            radial-gradient(2px 2px at 40px 70px, white, transparent),
            radial-gradient(1px 1px at 90px 40px, white, transparent),
            radial-gradient(1px 1px at 130px 80px, white, transparent),
            radial-gradient(2px 2px at 160px 30px, white, transparent),
            radial-gradient(1px 1px at 200px 60px, white, transparent),
            radial-gradient(1px 1px at 250px 20px, white, transparent),
            radial-gradient(2px 2px at 300px 90px, white, transparent),
            radial-gradient(1px 1px at 350px 50px, white, transparent),
            radial-gradient(1px 1px at 400px 10px, white, transparent),
            radial-gradient(2px 2px at 450px 70px, white, transparent),
            radial-gradient(1px 1px at 500px 30px, white, transparent),
            radial-gradient(1px 1px at 550px 80px, white, transparent),
            radial-gradient(2px 2px at 600px 40px, white, transparent),
            radial-gradient(1px 1px at 650px 20px, white, transparent),
            radial-gradient(1px 1px at 700px 60px, white, transparent),
            radial-gradient(2px 2px at 750px 90px, white, transparent),
            radial-gradient(1px 1px at 800px 10px, white, transparent),
            radial-gradient(1px 1px at 850px 50px, white, transparent),
            radial-gradient(2px 2px at 900px 30px, white, transparent)
          `,
          backgroundRepeat: 'repeat',
          backgroundSize: '1000px 1000px'
        }}
      />
    </>
  )
}
