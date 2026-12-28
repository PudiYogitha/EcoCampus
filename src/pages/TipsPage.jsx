import { useState } from "react";
import { ArrowUpRight, BatteryCharging, Bike, BookOpen, Check, CheckCircle2, ChevronRight, Droplets, Leaf, Lightbulb, Recycle, Send, ShoppingBag, Sparkles, Sprout, Sun, Utensils, Wind, X } from "lucide-react";
import PageHeading from "../components/PageHeading.jsx";

const categories = ["All ideas", "On campus", "At home", "On the go"];
const tips = [
  { category: "On campus", icon: Droplets, title: "Give your water bottle a sidekick", description: "Keep a reusable bottle in your bag. A refill station is never far, and single-use bottles can stay on the shelf.", tag: "A simple swap", color: "tip-blue", number: "01" },
  { category: "On campus", icon: Lightbulb, title: "Let the sunlight do its thing", description: "If you’re the last to leave a classroom, switch off the lights. Natural light is lovely—and free.", tag: "30-second habit", color: "tip-gold", number: "02" },
  { category: "At home", icon: Recycle, title: "Sort it once, sort it right", description: "Check what your local recycling accepts. A quick rinse and the right bin make a second life possible.", tag: "Waste less", color: "tip-green", number: "03" },
  { category: "On the go", icon: Bike, title: "Make the journey part of the day", description: "Try walking, biking, or sharing a ride for shorter trips. Fresh air is a pretty nice commute perk.", tag: "Move mindfully", color: "tip-peach", number: "04" },
  { category: "On campus", icon: Utensils, title: "Bring a little less packaging", description: "A reusable cup or lunch container makes takeaway easier on the bin—and often gets you a little discount.", tag: "A thoughtful lunch", color: "tip-lilac", number: "05" },
  { category: "At home", icon: BatteryCharging, title: "Unplug the little energy leaks", description: "Chargers still use a bit of power when they’re not charging. Unplug them when you’re done.", tag: "Save a little energy", color: "tip-green", number: "06" },
  { category: "On the go", icon: ShoppingBag, title: "Keep a tote close by", description: "Stash a foldable bag in your backpack so an unexpected shop never needs a new plastic bag.", tag: "Ready when you are", color: "tip-gold", number: "07" },
  { category: "At home", icon: Sprout, title: "Let leftovers have a second act", description: "A little meal planning makes it easier to use what you have. And yesterday’s veggies can become today’s great soup.", tag: "Waste less food", color: "tip-peach", number: "08" },
  { category: "On campus", icon: BookOpen, title: "Pass a good read along", description: "Swap or donate books and supplies when a semester wraps up. The next person will thank you.", tag: "Share the good stuff", color: "tip-lilac", number: "09" },
  { category: "At home", icon: Sun, title: "Make the most of a sunny day", description: "Air-dry a few clothes or open the curtains before reaching for a switch. Small choices add up.", tag: "Use what nature gives", color: "tip-gold", number: "10" },
  { category: "On the go", icon: Wind, title: "Take the scenic route", description: "For a short trip across campus, try the tree-lined path. It’s a calmer way to arrive, too.", tag: "A greener route", color: "tip-blue", number: "11" },
  { category: "On campus", icon: Sparkles, title: "Leave a shared space ready", description: "Take your cup and papers with you when you leave a study spot. The next person gets a fresh start.", tag: "Care is contagious", color: "tip-green", number: "12" },
];

export default function TipsPage() {
  const [active, setActive] = useState("All ideas");
  const [ideaOpen, setIdeaOpen] = useState(false);
  const [idea, setIdea] = useState({ title: "", category: "", description: "" });
  const [ideaErrors, setIdeaErrors] = useState({});
  const [ideaError, setIdeaError] = useState("");
  const [ideaSubmitted, setIdeaSubmitted] = useState(false);
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem("echo-campus-saved-tips") || "[]"); } catch { return []; }
  });
  const shown = active === "All ideas" ? tips : tips.filter((tip) => tip.category === active);

  const updateIdea = (event) => {
    setIdea({ ...idea, [event.target.name]: event.target.value });
    setIdeaErrors({ ...ideaErrors, [event.target.name]: "" });
    setIdeaError("");
    setIdeaSubmitted(false);
  };

  const submitIdea = (event) => {
    event.preventDefault();
    const errors = {};
    if (idea.title.trim().length < 5) errors.title = "Use at least 5 characters for the idea title.";
    if (!["On campus", "At home", "On the go", "Other"].includes(idea.category)) errors.category = "Choose a category.";
    if (idea.description.trim().length < 15) errors.description = "Add a little more detail (at least 15 characters).";
    setIdeaErrors(errors);
    if (Object.keys(errors).length) return;

    try {
      const storedIdeas = JSON.parse(localStorage.getItem("echo-campus-community-ideas") || "[]");
      if (!Array.isArray(storedIdeas)) throw new Error("Saved ideas data is invalid.");
      const nextIdeas = [{
        id: `IDEA-${Date.now()}`,
        title: idea.title.trim(),
        category: idea.category,
        description: idea.description.trim(),
        submittedAt: new Date().toISOString(),
      }, ...storedIdeas];
      localStorage.setItem("echo-campus-community-ideas", JSON.stringify(nextIdeas));
      setIdea({ title: "", category: "", description: "" });
      setIdeaErrors({});
      setIdeaError("");
      setIdeaSubmitted(true);
      setIdeaOpen(false);
    } catch {
      setIdeaError("We couldn't save your idea on this device. Check your available storage and try again.");
    }
  };

  const toggleSaved = (title) => {
    const next = saved.includes(title) ? saved.filter((item) => item !== title) : [...saved, title];
    setSaved(next);
    localStorage.setItem("echo-campus-saved-tips", JSON.stringify(next));
  };

  return (
    <div className="tips-page">
      <PageHeading eyebrow="A LITTLE GOES A LONG WAY" title={<>Ideas to help<br />good things <em>grow.</em></>} description="No big gestures required. Just small, thoughtful things you can bring into everyday life." />
      <section className="tips-hero"><div className="tips-hero-copy"><div className="tips-hero-label"><Leaf size={15} /> THE ECO EDIT</div><h2>Make room for<br /><em>better habits.</em></h2><p>Pick one that feels right for today. Little by little, we can make a difference.</p><a href="#tips-grid">Find an idea <ChevronRight size={16} /></a></div><div className="tips-hero-art"><div className="tips-sun" /><div className="tips-horizon" /><div className="tips-flower flower-one"><i /><b /></div><div className="tips-flower flower-two"><i /><b /></div><div className="tips-flower flower-three"><i /><b /></div><div className="tips-big-leaf"><Leaf size={111} strokeWidth={0.9} /></div><span className="tips-stamp">GROW<br />GOOD<br />THINGS</span></div><div className="tips-hero-index">FIELD NOTES — 001</div></section>
      <div className="tips-intro-row" id="tips-grid"><div><span className="eyebrow">THE LITTLE THINGS ADD UP</span><h2>Find your next <span>good thing.</span></h2></div><p>Save a tip for later, or share it with a friend. The best ideas are the ones we pass on.</p></div>
      <div className="tips-categories" role="tablist" aria-label="Filter tips by category">{categories.map((category) => <button key={category} className={active === category ? "active" : ""} onClick={() => setActive(category)} role="tab" aria-selected={active === category}>{category}<span>{category === "All ideas" ? tips.length : tips.filter((tip) => tip.category === category).length}</span></button>)}</div>
      <section className="tips-grid">{shown.map((tip) => {
        const Icon = tip.icon;
        const isSaved = saved.includes(tip.title);
        return <article className={`tip-card ${tip.color}`} key={tip.title}><div className="tip-card-top"><span className="tip-icon"><Icon size={20} /></span><span className="tip-number">{tip.number}</span></div><div className="tip-card-content"><span className="tip-tag">{tip.tag}</span><h3>{tip.title}</h3><p>{tip.description}</p></div><button className={`save-tip ${isSaved ? "saved" : ""}`} onClick={() => toggleSaved(tip.title)} aria-label={isSaved ? `Unsave ${tip.title}` : `Save ${tip.title}`} aria-pressed={isSaved}>{isSaved ? <><Check size={15} /> Saved</> : <>Save for later <ArrowUpRight size={15} /></>}</button></article>;
      })}</section>
      <section className="tips-bottom"><div className="tips-bottom-icon"><Leaf size={22} /></div><div><h3>{ideaSubmitted ? "Thanks for sharing a good idea!" : "Got a good idea of your own?"}</h3><p>{ideaSubmitted ? "Your suggestion is saved on this device in demo mode." : "Share a practical habit with the campus community."}</p></div><button type="button" className="share-idea-button" onClick={() => { setIdeaOpen(true); setIdeaError(""); }}>{ideaSubmitted ? "Share another idea" : "Share an idea"} <ArrowUpRight size={16} /></button></section>
      <p className="idea-demo-note">Demo mode: ideas are saved in this browser only; they are not sent to campus staff.</p>
      {ideaOpen && <div className="idea-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setIdeaOpen(false); }}>
        <section className="idea-modal" role="dialog" aria-modal="true" aria-labelledby="idea-modal-title" aria-describedby="idea-modal-help">
          <div className="idea-modal-heading"><div><span className="eyebrow">PASS A GOOD THING ON</span><h2 id="idea-modal-title">Share an eco idea</h2></div><button type="button" className="idea-modal-close" onClick={() => setIdeaOpen(false)} aria-label="Close form"><X size={19} /></button></div>
          <p id="idea-modal-help" className="idea-modal-help">Suggest a small, practical sustainability habit others could try.</p>
          {ideaError && <p className="form-message error-message" role="alert">{ideaError}</p>}
          <form onSubmit={submitIdea} noValidate>
            <label className="field-label">Idea title <span className="required">*</span><input className={`text-input ${ideaErrors.title ? "input-error" : ""}`} name="title" value={idea.title} onChange={updateIdea} maxLength={80} placeholder="e.g. Start a reusable mug shelf" />{ideaErrors.title && <span className="field-error">{ideaErrors.title}</span>}</label>
            <label className="field-label">Category <span className="required">*</span><select className={`text-input idea-select ${ideaErrors.category ? "input-error" : ""}`} name="category" value={idea.category} onChange={updateIdea}><option value="">Choose a category</option><option>On campus</option><option>At home</option><option>On the go</option><option>Other</option></select>{ideaErrors.category && <span className="field-error">{ideaErrors.category}</span>}</label>
            <label className="field-label">How does it help? <span className="required">*</span><textarea className={`text-input textarea ${ideaErrors.description ? "input-error" : ""}`} name="description" rows="4" maxLength={500} value={idea.description} onChange={updateIdea} placeholder="Describe the habit and why it makes a difference." /><span className="input-footnote">{ideaErrors.description || `${idea.description.length}/500 characters`}</span></label>
            <div className="idea-modal-actions"><button type="button" className="button button-quiet" onClick={() => setIdeaOpen(false)}>Cancel</button><button type="submit" className="button button-dark">Save idea <Send size={15} /></button></div>
          </form>
        </section>
      </div>}
      {ideaSubmitted && <p className="idea-feedback" role="status"><CheckCircle2 size={16} /> Idea saved on this device. It will not reach campus staff until a backend is connected.</p>}
    </div>
  );
}
