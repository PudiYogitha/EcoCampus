import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, CheckCircle2, ImagePlus, MapPin, Paperclip, RotateCcw, Send, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import MapPinPicker from "../components/MapPinPicker.jsx";
import PageHeading from "../components/PageHeading.jsx";
import { useApp } from "../context/AppContext.jsx";
import { CAMPUS } from "../config/campus.js";

const categories = [
  { name: "Water", emoji: "💧", hint: "Leaks, taps, or water waste" },
  { name: "Electricity", emoji: "💡", hint: "Lighting or energy use" },
  { name: "Waste Management", emoji: "♻️", hint: "Recycling and litter" },
  { name: "Cleanliness", emoji: "✨", hint: "Shared spaces and upkeep" },
  { name: "Other", emoji: "🌱", hint: "Something else to improve" },
];

export default function ReportIssuePage() {
  const { addReport } = useApp();
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const emptyForm = { title: "", category: "", description: "", location: "", coordinates: null };
  const [form, setForm] = useState(emptyForm);
  const [photo, setPhoto] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setErrors({ ...errors, [event.target.name]: "" });
    setSuccess("");
    setSubmitError("");
  };

  const uploadPhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors({ ...errors, photo: "Choose an image file." });
      event.target.value = "";
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrors({ ...errors, photo: "Please choose an image under 2 MB." });
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPhoto({ name: file.name, preview: reader.result });
      setErrors({ ...errors, photo: "" });
    };
    reader.onerror = () => setErrors({ ...errors, photo: "This image couldn't be read. Try another." });
    reader.readAsDataURL(file);
  };

  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (form.title.trim().length < 5) nextErrors.title = "Add a short, descriptive title (at least 5 characters).";
    if (!form.category) nextErrors.category = "Choose the category that fits best.";
    if (form.description.trim().length < 15) nextErrors.description = "Please add a little more detail (at least 15 characters).";
    if (!form.coordinates) nextErrors.coordinates = "Select the issue location on the campus map.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 450));
    try {
      const locationName = form.location.trim() || `${CAMPUS.shortName} campus pin`;
      addReport({
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        location: locationName,
        coordinates: { ...form.coordinates, name: locationName },
        status: "Pending",
        createdAt: new Date().toISOString(),
        image: photo?.preview || null,
      });
      setSuccess("Your report has been shared with the campus team.");
      setForm(emptyForm);
      setPhoto(null);
      if (fileRef.current) fileRef.current.value = "";
    } catch {
      setSubmitError("We couldn't save this report on your device. Check your available storage and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <PageHeading eyebrow="LET'S MAKE IT BETTER" title="Report an issue" description="A small heads-up can make a big difference to the whole campus." />
      {success && <div className="success-banner"><CheckCircle2 size={20} /><div><strong>Thanks for speaking up.</strong><span>{success}</span></div><button onClick={() => navigate("/reports")}>See my reports <ArrowRight size={15} /></button></div>}
      {submitError && <div className="form-message error-message">{submitError}</div>}
      <div className="form-layout">
        <form className="issue-form" onSubmit={submit} noValidate>
          <div className="form-section"><div className="form-section-heading"><span className="step-number">01</span><div><h2>What's going on?</h2><p>Give your report a clear, helpful title.</p></div></div>
            <label className="field-label">Issue title <span className="required">*</span><input className={`text-input ${errors.title ? "input-error" : ""}`} name="title" value={form.title} onChange={change} maxLength={100} placeholder="e.g. Dripping tap in the library bathroom" />{errors.title && <span className="field-error">{errors.title}</span>}</label>
            <label className="field-label">A few more details <span className="required">*</span><textarea className={`text-input textarea ${errors.description ? "input-error" : ""}`} name="description" rows="4" maxLength={800} value={form.description} onChange={change} placeholder="What did you notice? When did it start? Anything else that might help?" /><span className="input-footnote">{errors.description || `${form.description.length}/800 characters`}</span></label>
          </div>
          <div className="form-section"><div className="form-section-heading"><span className="step-number">02</span><div><h2>Help us find it</h2><p>A little context gets your report to the right people.</p></div></div>
            <fieldset className="category-fieldset"><legend>Choose a category <span className="required">*</span></legend><div className="category-grid">{categories.map((category) => <button type="button" className={`category-option ${form.category === category.name ? "selected" : ""}`} key={category.name} onClick={() => { setForm({ ...form, category: category.name }); setErrors({ ...errors, category: "" }); }}><span className="category-emoji">{category.emoji}</span><span className="category-option-copy"><strong>{category.name}</strong><small>{category.hint}</small></span>{form.category === category.name && <Check size={16} className="category-check" />}</button>)}</div>{errors.category && <span className="field-error">{errors.category}</span>}</fieldset>
            <label className="field-label">Building or area <span className="optional">(optional)</span><div className="location-input"><MapPin size={17} /><input name="location" value={form.location} onChange={change} placeholder="Building, floor, room, or nearby landmark" /></div></label>
            {form.location.trim().length >= 3 && <a className="map-location-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(form.location.trim())}`} target="_blank" rel="noreferrer">View location in Google Maps <ArrowUpRight size={14} /></a>}
            <MapPinPicker
              key={form.coordinates ? "pin-selected" : "campus-default"}
              value={form.coordinates}
              locationName={form.location}
              error={errors.coordinates}
              onChange={(coordinates) => {
                setForm((current) => ({ ...current, coordinates }));
                setErrors((current) => ({ ...current, coordinates: "" }));
              }}
            />
          </div>
          <div className="form-section photo-section"><div className="form-section-heading"><span className="step-number">03</span><div><h2>A picture helps <span className="optional">(optional)</span></h2><p>A photo can help the campus team understand the issue faster.</p></div></div>
            <input ref={fileRef} type="file" accept="image/*" className="visually-hidden" onChange={uploadPhoto} />
            {photo ? <div className="photo-preview"><img src={photo.preview} alt="Preview of your selected report attachment" /><div><strong>{photo.name}</strong><span>Ready to attach</span></div><button type="button" onClick={() => { setPhoto(null); if (fileRef.current) fileRef.current.value = ""; }} aria-label="Remove photo"><X size={17} /></button></div> : <button type="button" className="upload-area" onClick={() => fileRef.current?.click()}><span className="upload-icon"><ImagePlus size={21} /></span><span><strong>Add a photo</strong><small>JPG, PNG or GIF · up to 2 MB</small></span><Paperclip size={17} className="upload-paperclip" /></button>}
            {errors.photo && <span className="field-error">{errors.photo}</span>}
          </div>
          <div className="form-actions"><button type="button" className="button button-quiet" onClick={() => { setForm(emptyForm); setErrors({}); setPhoto(null); setSuccess(""); setSubmitError(""); if (fileRef.current) fileRef.current.value = ""; }}><RotateCcw size={15} /> Clear form</button><button className="button button-dark submit-report" type="submit" disabled={loading}>{loading ? <><span className="spinner" /> Sharing report…</> : <>Share report <Send size={16} /></>}</button></div>
        </form>
        <aside className="report-aside"><div className="report-aside-illustration"><div className="aside-sun" /><div className="aside-land" /><div className="aside-leaf"><span /><span /><i /></div></div><span className="eyebrow">A GOOD THING TO REMEMBER</span><h3>Noticing is the first step to changing things.</h3><p>Your report goes to the campus community so the right people can take a look. Thank you for caring about this place.</p><div className="privacy-note"><CheckCircle2 size={16} /><span>Your report is shared with campus staff, not publicly.</span></div></aside>
      </div>
    </div>
  );
}
