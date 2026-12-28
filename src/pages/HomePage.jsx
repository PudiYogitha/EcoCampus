import { ArrowDown, ArrowRight, ArrowUpRight, Check, Droplets, Leaf, Lightbulb, Recycle, Sprout, Trees, Wind } from "lucide-react";
import { Link } from "react-router-dom";
import Brand from "../components/Brand.jsx";

const features = [
  { icon: Droplets, title: "Report what you notice", text: "Spot a leak, a light left on, or a full recycling bin? Let the right people know in seconds.", color: "mint" },
  { icon: Wind, title: "See good things grow", text: "Follow each report from the first heads-up to the moment your campus gets a little better.", color: "peach" },
  { icon: Sprout, title: "Make greener habits stick", text: "Pick up small, practical ideas that add up to a healthier place to learn and live.", color: "yellow" },
];

export default function HomePage() {
  return (
    <div className="landing">
      <header className="landing-nav">
        <Brand />
        <nav className="landing-links" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a><a href="#impact">Our impact</a><a href="#tips">Eco tips</a>
        </nav>
        <div className="landing-actions"><Link className="nav-login" to="/login">Log in</Link><Link className="button button-dark nav-cta" to="/register">Join the movement <ArrowRight size={16} /></Link></div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <div className="hero-note"><span className="note-dot" /> A little care goes a long way</div>
            <h1>Your campus.<br />A little <em>greener.</em><br />Every day.</h1>
            <p className="hero-description">A better campus starts with the people who call it home. Notice something? Say something. Together, we can make good change happen.</p>
            <div className="hero-actions"><Link className="button button-dark" to="/register">Get started <ArrowRight size={17} /></Link><Link className="button button-quiet" to="/login">I have an account <ArrowUpRight size={16} /></Link></div>
            <div className="hero-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span><Leaf size={13} /></span></div><div><strong>Good things grow together</strong><small>Join your campus community</small></div></div>
          </div>
          <div className="hero-art">
            <div className="art-sun" />
            <div className="art-top-label"><span className="pulse-dot" /> YOUR CAMPUS, IN BLOOM</div>
            <div className="art-cloud cloud-a" /><div className="art-cloud cloud-b" />
            <div className="art-hill hill-back" /><div className="art-hill hill-front" />
            <div className="art-building">
              <div className="building-roof" /><div className="building-face"><span /><span /><span /><span /><span /><span /><div className="building-door" /></div>
              <div className="building-base" />
            </div>
            <div className="art-tree tree-left"><i /><b /><span /></div>
            <div className="art-tree tree-right"><i /><b /><span /></div>
            <div className="art-bush bush-one" /><div className="art-bush bush-two" />
            <div className="floating-card"><div className="float-icon"><Check size={17} /></div><div><strong>One more fix</strong><small>Campus getting greener</small></div><span className="float-spark">✳</span></div>
            <div className="art-bottom-line"><span>NOTICE</span><i /><span>REPORT</span><i /><span>GROW</span></div>
          </div>
          <a className="scroll-cue" href="#how-it-works"><ArrowDown size={15} /> Scroll to explore</a>
        </section>

        <section className="home-intro" id="how-it-works">
          <div><span className="eyebrow">A BETTER WAY TO CARE</span><h2>Small actions.<br /><span>Real impact.</span></h2></div>
          <p>Echo Campus brings students and campus teams together to make sustainability part of everyday life—not another thing on your to-do list.</p>
        </section>

        <section className="feature-grid">
          {features.map(({ icon: Icon, title, text, color }, index) => (
            <article className="feature-card" key={title}>
              <div className={`feature-icon ${color}`}><Icon size={21} /></div><span className="feature-number">0{index + 1}</span>
              <h3>{title}</h3><p>{text}</p><Link to="/register" aria-label={`Get started: ${title}`}><ArrowUpRight size={17} /></Link>
            </article>
          ))}
        </section>

        <section className="impact-section" id="impact">
          <div className="impact-orb" />
          <div className="impact-copy"><span className="eyebrow eyebrow-light">THE RIPPLE EFFECT</span><h2>Care is contagious.<br /><em>Pass it on.</em></h2><p>When we make it easy to speak up, little fixes find their way to the people who can make them. And every good fix inspires the next one.</p><Link className="button button-lime" to="/register">Be part of it <ArrowRight size={16} /></Link></div>
          <div className="impact-stats">
            <div className="impact-stat"><strong>01</strong><span>Notice something<br />that could be better</span></div><div className="impact-line" />
            <div className="impact-stat"><strong>02</strong><span>Share it with your<br />campus community</span></div><div className="impact-line" />
            <div className="impact-stat"><strong>∞</strong><span>Watch good change<br />keep on growing</span></div>
          </div>
          <div className="impact-leaf"><Leaf size={125} strokeWidth={0.8} /></div>
        </section>

        <section className="home-tips" id="tips"><div><span className="eyebrow">A LITTLE INSPIRATION</span><h2>Good habits, <span>good energy.</span></h2><p>Thoughtful tips for a more sustainable student life.</p></div><Link className="button button-outline" to="/login">Explore eco tips <ArrowRight size={16} /></Link></section>
        <div className="tip-strip"><div><Droplets size={18} /><span>Bring a reusable bottle</span></div><div><Lightbulb size={18} /><span>Switch off when you leave</span></div><div><Recycle size={18} /><span>Give your waste a second life</span></div><div><Trees size={18} /><span>Choose the greener route</span></div></div>
        <section className="home-bottom"><div><span className="eyebrow">YOUR CAMPUS IS YOURS</span><h2>Let's make it<br /><em>feel like it.</em></h2></div><Link className="button button-dark" to="/register">Make your first report <ArrowRight size={17} /></Link><div className="bottom-stem"><Leaf size={44} /></div></section>
      </main>
      <footer className="landing-footer"><Brand /><p>For the place that brings us together.</p><span>© 2026 Echo Campus · Growing a little greener, together.</span></footer>
    </div>
  );
}
