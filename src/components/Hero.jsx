export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <span className="eyebrow">Learning by doing</span>
        <h1>Big ideas start with <span>small builds.</span></h1>
        <p>We bring robotics and STEM to life with hands-on kits and learning spaces made for curious minds.</p>
        <div className="actions">
          <a href="#products" className="btn">Explore products <span aria-hidden="true">↗</span></a>
          <a href="#contact" className="btn outline">Contact us</a>
        </div>
      </div>
      <div className="hero-art" aria-label="Illustration of a student-built robot" role="img">
        <div className="art-grid" aria-hidden="true" />
        <div className="float-tag tag-top"><span aria-hidden="true">✦</span> Build a bright future</div>
        <div className="robot-card" aria-hidden="true">
          <div className="robot"><div className="robot-eyes"><i /><i /></div><div className="robot-mouth" /><div className="robot-wheel" /></div>
        </div>
        <div className="float-tag tag-bottom"><span aria-hidden="true">⚡</span> Think. Make. Learn.</div>
      </div>
    </section>
  );
}
