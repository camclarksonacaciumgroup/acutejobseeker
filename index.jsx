import { useState, useEffect, useRef } from "react";

const BRAND = {
  navy: "#002c5b",
  teal: "#0891b2",
  tealLight: "#06b6d4",
  tealPale: "#ecfeff",
  sky: "#e0f2fe",
  slate: "#0f172a",
  warmGray: "#f8fafc",
  border: "#e2e8f0",
  error: "#dc2626",
  errorBg: "#fef2f2",
  success: "#16a34a",
};

const STEPS = [
  { id: "eligibility", label: "Eligibility", icon: "🛂" },
  { id: "details", label: "Your Details", icon: "👤" },
  { id: "address", label: "Address", icon: "📍" },
  { id: "experience", label: "Experience", icon: "💼" },
  { id: "availability", label: "Availability", icon: "📅" },
  { id: "consent", label: "Consent", icon: "✓" },
];

const COUNTRIES = ["Afghanistan","Albania","Algeria","Andorra","Angola","Argentina","Armenia","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bermuda","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei Darussalam","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon","Canada","Cape Verde","Central African Republic","Chad","Chile","China","Colombia","Comoros","Congo","Cook Islands","Costa Rica","Croatia","Cuba","Cyprus","Czechia","Denmark","Djibouti","Dominica","Dominican Republic","Ecuador","Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia","Eswatini","Ethiopia","Fiji","Finland","France","Gabon","Gambia","Georgia","Germany","Ghana","Greece","Greenland","Grenada","Guatemala","Guinea","Guinea-Bissau","Guyana","Haiti","Honduras","Hungary","Iceland","India","Indonesia","Iraq","Ireland","Israel","Italy","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kiribati","Korea","Kosovo","Kuwait","Kyrgyzstan","Lao","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Mauritania","Mauritius","Mexico","Moldova","Monaco","Mongolia","Montenegro","Morocco","Mozambique","Myanmar","Namibia","Nauru","Nepal","Netherlands","New Caledonia","New Zealand","Nicaragua","Niger","Nigeria","North Macedonia","Norway","Oman","Pakistan","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Romania","Russian Federation","Rwanda","Samoa","San Marino","Saudi Arabia","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","Solomon Islands","Somalia","South Africa","South Sudan","Spain","Sri Lanka","Suriname","Sweden","Switzerland","Taiwan","Tajikistan","Tanzania","Thailand","Timor-Leste","Togo","Tonga","Trinidad and Tobago","Tunisia","Türkiye","Turkmenistan","Tuvalu","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Vanuatu","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"];

const STATES = [
  { label: "New South Wales", value: "NSW" },
  { label: "Queensland", value: "QLD" },
  { label: "Australia Capital Territory", value: "ACT" },
  { label: "Victoria", value: "VIC" },
  { label: "Western Australia", value: "WA" },
  { label: "North Territory", value: "NT" },
  { label: "South Australia", value: "SA" },
  { label: "Tasmania", value: "TA" },
];

const WORK_RIGHTS = ["Australian Citizen","New Zealand Citizen","Permanent Resident Visa","Temporary Work Visa","Student Visa","Working Holiday Visa","Bridging Visa"];

const ROLES = ["AIN","Child Health Nurse","Clinical Nurse Specialist","Dieticians","Director of Nursing","Enrolled Nurse","Midwife","Nurse Unit Managers","Occupational Therapist","Physiotherapist","Practice Managers","Practice Nurse","Registered Nurse","Remote Area Nurse","Social Workers","Speech Pathologist"];

const SALUTATIONS = ["Mr","Mrs","Ms","Mx","Dr","Miss"];

const COMMUTE_TIMES = ["30 minutes","60 minutes","2 hours"];
const START_DATES = ["More than a month away","Within the next month","Within the next two weeks","Immediately"];
const EXPERIENCE_OPTIONS = ["Less than 1 year","1-2 years","Over 2 years","Over 5 years"];
const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday"];
const TIMES_OF_DAY = ["Morning","Afternoon"];
const DAYS_COUNT = ["1","2","3","4","5"];

// --- Reusable form components ---

function TextField({ label, placeholder, required, value, onChange, type = "text", maxLength, helperText }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={styles.label}>
        {label} {required && <span style={styles.required}>*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxLength}
        style={styles.input}
        onFocus={(e) => { e.target.style.borderColor = BRAND.teal; e.target.style.boxShadow = `0 0 0 3px ${BRAND.teal}22`; }}
        onBlur={(e) => { e.target.style.borderColor = BRAND.border; e.target.style.boxShadow = "none"; }}
      />
      {helperText && <p style={styles.helperText}>{helperText}</p>}
    </div>
  );
}

function SelectField({ label, placeholder, required, value, onChange, options, helperText }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={styles.label}>
        {label} {required && <span style={styles.required}>*</span>}
      </label>
      <select
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        style={{ ...styles.input, color: value ? BRAND.slate : "#94a3b8", cursor: "pointer" }}
        onFocus={(e) => { e.target.style.borderColor = BRAND.teal; e.target.style.boxShadow = `0 0 0 3px ${BRAND.teal}22`; }}
        onBlur={(e) => { e.target.style.borderColor = BRAND.border; e.target.style.boxShadow = "none"; }}
      >
        <option value="" disabled>{placeholder || "Select..."}</option>
        {options.map((opt) => {
          const lbl = typeof opt === "string" ? opt : opt.label;
          const val = typeof opt === "string" ? opt : opt.value;
          return <option key={val} value={val}>{lbl}</option>;
        })}
      </select>
      {helperText && <p style={styles.helperText}>{helperText}</p>}
    </div>
  );
}

function RadioGroup({ label, required, options, value, onChange }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={styles.label}>
        {label} {required && <span style={styles.required}>*</span>}
      </label>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 6 }}>
        {options.map((opt) => (
          <label
            key={opt}
            style={{
              ...styles.radioLabel,
              borderColor: value === opt ? BRAND.teal : BRAND.border,
              backgroundColor: value === opt ? BRAND.tealPale : "#fff",
              color: value === opt ? BRAND.navy : "#475569",
            }}
            onClick={() => onChange(opt)}
          >
            <span style={{
              width: 18, height: 18, borderRadius: "50%", border: `2px solid ${value === opt ? BRAND.teal : "#cbd5e1"}`,
              display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.2s",
            }}>
              {value === opt && <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: BRAND.teal }} />}
            </span>
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}

function CheckboxGroup({ label, required, options, value = [], onChange }) {
  const toggle = (opt) => {
    if (value.includes(opt)) onChange(value.filter((v) => v !== opt));
    else onChange([...value, opt]);
  };
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={styles.label}>
        {label} {required && <span style={styles.required}>*</span>}
      </label>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 6 }}>
        {options.map((opt) => (
          <label
            key={opt}
            style={{
              ...styles.radioLabel,
              borderColor: value.includes(opt) ? BRAND.teal : BRAND.border,
              backgroundColor: value.includes(opt) ? BRAND.tealPale : "#fff",
              color: value.includes(opt) ? BRAND.navy : "#475569",
            }}
            onClick={() => toggle(opt)}
          >
            <span style={{
              width: 18, height: 18, borderRadius: 4, border: `2px solid ${value.includes(opt) ? BRAND.teal : "#cbd5e1"}`,
              display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              backgroundColor: value.includes(opt) ? BRAND.teal : "#fff", transition: "all 0.2s",
            }}>
              {value.includes(opt) && <span style={{ color: "#fff", fontSize: 12, fontWeight: 700, lineHeight: 1 }}>✓</span>}
            </span>
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}

function ConsentCheckbox({ label, required, checked, onChange }) {
  return (
    <label style={{ display: "flex", gap: 12, marginBottom: 20, cursor: "pointer", alignItems: "flex-start" }} onClick={() => onChange(!checked)}>
      <span style={{
        width: 22, height: 22, borderRadius: 4, border: `2px solid ${checked ? BRAND.teal : "#cbd5e1"}`,
        display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2,
        backgroundColor: checked ? BRAND.teal : "#fff", transition: "all 0.2s",
      }}>
        {checked && <span style={{ color: "#fff", fontSize: 14, fontWeight: 700, lineHeight: 1 }}>✓</span>}
      </span>
      <span style={{ fontSize: 13, lineHeight: 1.6, color: "#475569" }}>
        {label} {required && <span style={styles.required}>*</span>}
      </span>
    </label>
  );
}

function SectionHeading({ children }) {
  return (
    <h3 style={{
      fontSize: 18, fontWeight: 700, color: BRAND.navy, margin: "0 0 20px 0",
      paddingBottom: 10, borderBottom: `2px solid ${BRAND.teal}33`, fontFamily: "'DM Serif Display', Georgia, serif",
      letterSpacing: 0.3,
    }}>{children}</h3>
  );
}

function FileUpload({ label, required, value, onChange, helperText }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={styles.label}>
        {label} {required && <span style={styles.required}>*</span>}
      </label>
      <div style={{
        border: `2px dashed ${BRAND.border}`, borderRadius: 12, padding: "28px 20px", textAlign: "center",
        backgroundColor: "#f8fafc", cursor: "pointer", transition: "all 0.2s",
      }}
        onDragOver={(e) => e.preventDefault()}
      >
        <div style={{ fontSize: 32, marginBottom: 8 }}>📄</div>
        <p style={{ margin: 0, fontSize: 14, color: "#64748b" }}>
          {value ? value : "Drag & drop your file here, or click to browse"}
        </p>
        <input type="file" accept=".txt,.pdf,.docx" style={{ display: "none" }} onChange={(e) => onChange(e.target.files?.[0]?.name || "")} />
      </div>
      {helperText && <p style={styles.helperText}>{helperText}</p>}
    </div>
  );
}

// --- Main Form ---

export default function AcuteJobSeekerRegistration() {
  const [step, setStep] = useState(0);
  const [animDir, setAnimDir] = useState("forward");
  const [data, setData] = useState({
    liveInAus: "", futureAus: "", workRights: "", workRightsType: "",
    salutation: "", firstName: "", lastName: "", dob: "", email: "", mobile: "",
    addressSearch: "", manualAddress: false, street: "", city: "", state: "", postcode: "", country: "",
    cvFile: "", role: "", experience: "", sameDays: "", whichDays: [], howManyDays: "", timesOfDay: [],
    lastMinute: "", commuteTime: "", driversLicence: "", startDate: "", permanentRole: "", otherAgencies: "",
    consentCollection: false, consentTransfer: false,
  });
  const [errors, setErrors] = useState({});

  const update = (field, val) => {
    setData((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) setErrors((prev) => { const n = { ...prev }; delete n[field]; return n; });
  };

  const goNext = () => { setAnimDir("forward"); setStep((s) => Math.min(s + 1, STEPS.length - 1)); window.scrollTo?.({ top: 0 }); };
  const goPrev = () => { setAnimDir("back"); setStep((s) => Math.max(s - 1, 0)); window.scrollTo?.({ top: 0 }); };

  const progress = ((step + 1) / STEPS.length) * 100;

  const showAusFields = data.liveInAus === "Yes";
  const showWorkRightsType = data.workRights === "Yes";
  const showWhichDays = data.sameDays === "Yes";
  const showHowManyDays = data.sameDays === "No";

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f1f5f9", fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, ${BRAND.navy} 0%, #003d7a 50%, ${BRAND.teal} 100%)`,
        padding: "40px 24px 48px", color: "#fff", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
        <div style={{ position: "absolute", bottom: -40, left: -20, width: 140, height: 140, borderRadius: "50%", background: "rgba(255,255,255,0.03)" }} />
        <div style={{ maxWidth: 720, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <p style={{ fontSize: 13, letterSpacing: 2, textTransform: "uppercase", opacity: 0.7, margin: "0 0 8px", fontWeight: 600 }}>
            Pulse Acute
          </p>
          <h1 style={{ fontSize: 32, fontWeight: 700, margin: "0 0 8px", fontFamily: "'DM Serif Display', Georgia, serif", lineHeight: 1.2 }}>
            Job Seeker Registration
          </h1>
          <p style={{ fontSize: 15, opacity: 0.8, margin: 0, lineHeight: 1.5 }}>
            Complete the form below to register. All fields are required unless marked optional.
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ maxWidth: 720, margin: "-24px auto 0", padding: "0 24px", position: "relative", zIndex: 2 }}>
        <div style={{
          background: "#fff", borderRadius: 16, padding: "20px 24px", boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          border: `1px solid ${BRAND.border}`,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: BRAND.navy }}>
              Step {step + 1} of {STEPS.length}: {STEPS[step].label}
            </span>
            <span style={{ fontSize: 13, color: "#64748b", fontWeight: 500 }}>{Math.round(progress)}%</span>
          </div>
          <div style={{ height: 6, backgroundColor: "#e2e8f0", borderRadius: 3, overflow: "hidden" }}>
            <div style={{
              height: "100%", width: `${progress}%`, borderRadius: 3, transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)",
              background: `linear-gradient(90deg, ${BRAND.teal}, ${BRAND.tealLight})`,
            }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
            {STEPS.map((s, i) => (
              <div key={s.id} style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: 2, cursor: i <= step ? "pointer" : "default",
                opacity: i <= step ? 1 : 0.35, transition: "opacity 0.3s",
              }} onClick={() => { if (i <= step) { setAnimDir(i < step ? "back" : "forward"); setStep(i); } }}>
                <span style={{ fontSize: 16 }}>{s.icon}</span>
                <span style={{ fontSize: 10, fontWeight: 600, color: i === step ? BRAND.teal : "#64748b", letterSpacing: 0.2 }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form card */}
      <div style={{ maxWidth: 720, margin: "20px auto 40px", padding: "0 24px" }}>
        <div style={{
          background: "#fff", borderRadius: 16, padding: "32px 28px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: `1px solid ${BRAND.border}`,
        }}>

          {/* Step 0: Eligibility */}
          {step === 0 && (
            <div>
              <SectionHeading>Eligibility</SectionHeading>
              <RadioGroup label="Do you currently live in Australia?" required options={["Yes","No"]} value={data.liveInAus} onChange={(v) => update("liveInAus", v)} />
              {data.liveInAus === "No" && (
                <RadioGroup label="Will you be residing in Australia in the next month?" required options={["Yes","No"]} value={data.futureAus} onChange={(v) => update("futureAus", v)} />
              )}
              <RadioGroup label="Do you have valid working rights in Australia?" required options={["Yes","No"]} value={data.workRights} onChange={(v) => update("workRights", v)} />
              {showWorkRightsType && (
                <SelectField label="Work Rights" required placeholder="Choose which applies" options={WORK_RIGHTS} value={data.workRightsType} onChange={(v) => update("workRightsType", v)} />
              )}
            </div>
          )}

          {/* Step 1: Details */}
          {step === 1 && (
            <div>
              <SectionHeading>Contact Details</SectionHeading>
              <SelectField label="Title" required placeholder="Mr, Mrs, Miss etc" options={SALUTATIONS} value={data.salutation} onChange={(v) => update("salutation", v)} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <TextField label="First Name" required placeholder="Joe" value={data.firstName} onChange={(v) => update("firstName", v)} />
                <TextField label="Last Name" required placeholder="Bloggs" value={data.lastName} onChange={(v) => update("lastName", v)} />
              </div>
              <TextField label="Date of Birth" placeholder="DD/MM/YYYY" value={data.dob} onChange={(v) => update("dob", v)} type="date" helperText="Providing your date of birth allows us to send you a special birthday greeting. It will not be used for any other purpose." />
              <TextField label="Mobile Number" required placeholder="+614XXXXXXXX" value={data.mobile} onChange={(v) => update("mobile", v)} type="tel" helperText="Enter your Australian mobile, beginning with +61 and then your 9-digit number (e.g., +614XXXXXXXX)." />
              <TextField label="Email" required placeholder="example@email.com" value={data.email} onChange={(v) => update("email", v)} type="email" />
            </div>
          )}

          {/* Step 2: Address */}
          {step === 2 && (
            <div>
              <SectionHeading>Address</SectionHeading>
              {showAusFields && (
                <>
                  <TextField label="Address Search" placeholder="Start typing your address here..." value={data.addressSearch} onChange={(v) => update("addressSearch", v)} helperText="To get the most accurate address, please include your suburb." />
                  <label style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, cursor: "pointer", fontSize: 14, color: "#475569" }}
                    onClick={() => update("manualAddress", !data.manualAddress)}>
                    <span style={{
                      width: 40, height: 22, borderRadius: 11, backgroundColor: data.manualAddress ? BRAND.teal : "#cbd5e1",
                      position: "relative", display: "inline-block", transition: "all 0.2s", flexShrink: 0,
                    }}>
                      <span style={{
                        width: 18, height: 18, borderRadius: "50%", backgroundColor: "#fff", position: "absolute", top: 2,
                        left: data.manualAddress ? 20 : 2, transition: "left 0.2s", boxShadow: "0 1px 2px rgba(0,0,0,0.15)",
                      }} />
                    </span>
                    I need to enter my address manually.
                  </label>
                  <TextField label="Street Address" placeholder="Street Address" value={data.street} onChange={(v) => update("street", v)} />
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <TextField label="City" placeholder="City" value={data.city} onChange={(v) => update("city", v)} />
                    <SelectField label="State" placeholder="eg New South Wales" options={STATES} value={data.state} onChange={(v) => update("state", v)} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <TextField label="Postcode" placeholder="0000" value={data.postcode} onChange={(v) => update("postcode", v)} maxLength={4} />
                    <SelectField label="Country" placeholder="Country" options={COUNTRIES} value={data.country} onChange={(v) => update("country", v)} />
                  </div>
                </>
              )}
              {!showAusFields && (
                <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.6 }}>
                  Address fields are shown when you confirm you currently reside in Australia (Step 1: Eligibility).
                </p>
              )}
            </div>
          )}

          {/* Step 3: Experience */}
          {step === 3 && (
            <div>
              <SectionHeading>Experience</SectionHeading>
              <FileUpload label="Upload your CV" required value={data.cvFile} onChange={(v) => update("cvFile", v)} helperText="Accepted files include .txt, .pdf and .docx. Max file size 5MB." />
              <SelectField label="What is your role?" required placeholder="Select your role" options={ROLES} value={data.role} onChange={(v) => update("role", v)} />
              <RadioGroup label="How many years of full time equivalent experience do you have in Australia?" required options={EXPERIENCE_OPTIONS} value={data.experience} onChange={(v) => update("experience", v)} />
            </div>
          )}

          {/* Step 4: Availability */}
          {step === 4 && (
            <div>
              <SectionHeading>Availability</SectionHeading>
              <RadioGroup label="Are you available the same days per week?" required options={["Yes","No"]} value={data.sameDays} onChange={(v) => update("sameDays", v)} />
              {showWhichDays && (
                <CheckboxGroup label="Which days per week are you available?" required options={DAYS} value={data.whichDays} onChange={(v) => update("whichDays", v)} />
              )}
              {showHowManyDays && (
                <SelectField label="How many days are you available each week?" required placeholder="Select the relevant number of days" options={DAYS_COUNT} value={data.howManyDays} onChange={(v) => update("howManyDays", v)} />
              )}
              <CheckboxGroup label="What times of day are you available?" required options={TIMES_OF_DAY} value={data.timesOfDay} onChange={(v) => update("timesOfDay", v)} />
              <RadioGroup label="Are you prepared to do last minute work?" required options={["Yes","No"]} value={data.lastMinute} onChange={(v) => update("lastMinute", v)} />
              <SelectField label="What is your acceptable commute time?" required placeholder="Select a time value" options={COMMUTE_TIMES} value={data.commuteTime} onChange={(v) => update("commuteTime", v)} />
              <RadioGroup label="Do you have a drivers licence and car?" required options={["Yes","No"]} value={data.driversLicence} onChange={(v) => update("driversLicence", v)} />
              <SelectField label="What is your soonest preferred start date?" required placeholder="Select the relevant timeframe" options={START_DATES} value={data.startDate} onChange={(v) => update("startDate", v)} />
              <RadioGroup label="Are you seeking a permanent role?" required options={["Yes","No"]} value={data.permanentRole} onChange={(v) => update("permanentRole", v)} />
              <RadioGroup label="Do you work for any other agencies?" required options={["Yes","No"]} value={data.otherAgencies} onChange={(v) => update("otherAgencies", v)} />
            </div>
          )}

          {/* Step 5: Consent */}
          {step === 5 && (
            <div>
              <SectionHeading>Acknowledgement</SectionHeading>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: "#475569", marginBottom: 16 }}>
                By continuing, you confirm and agree as follows:
              </p>
              <ConsentCheckbox
                required
                checked={data.consentCollection}
                onChange={(v) => update("consentCollection", v)}
                label="To the extent that the proposed collection includes sensitive information, and such collection, use and disclosure is not required or authorised under an Australian law or court/tribunal order (as identified in our Privacy Collection Notice), I give my consent to the collection, use and disclosure of that sensitive information."
              />
              <ConsentCheckbox
                required
                checked={data.consentTransfer}
                onChange={(v) => update("consentTransfer", v)}
                label="I consent to the transfer of my personal information (including sensitive information) to overseas recipients as outlined in our Privacy Collection Notice. I acknowledge that, while Pulse takes reasonable steps to protect my information, international laws may not provide the same safeguards. I understand that Pulse will not be responsible or liable for the actions of those third parties regarding the collection and handling of my personal information."
              />
              <div style={{
                backgroundColor: "#f8fafc", borderRadius: 10, padding: "16px 18px", marginBottom: 20,
                border: `1px solid ${BRAND.border}`, fontSize: 13, lineHeight: 1.7, color: "#475569",
              }}>
                <p style={{ margin: "0 0 10px" }}>
                  <strong>You may withdraw either of the above consents at any time</strong> by contacting{" "}
                  <a href="mailto:dpo@acaciumgroup.com" style={{ color: BRAND.teal }}>dpo@acaciumgroup.com</a>,
                  subject to any legal or contractual limitations. Withdrawal will not affect the lawfulness of any collection,
                  use or disclosure that took place before withdrawal.
                </p>
                <p style={{ margin: "0 0 10px" }}>
                  You confirm that you have read and understood our{" "}
                  <a href="https://pulsechildcarecrew.com.au/privacy-collection-notice/" style={{ color: BRAND.teal }} target="_blank" rel="noopener noreferrer">
                    Privacy Collection Notice
                  </a>{" "}
                  and that you understand Pulse will collect, use and disclose your personal information (including sensitive information) for the purposes described in this Notice.
                </p>
                <p style={{ margin: 0 }}>
                  By submitting your details, you confirm you've read and understood our{" "}
                  <a href="https://pulsechildcarecrew.com.au/privacy-collection-notice/" style={{ color: BRAND.teal }} target="_blank" rel="noopener noreferrer">
                    Privacy Collection Notice
                  </a>.
                  We only share your personal data with companies in our group and other trusted third parties as outlined in that notice.
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div style={{
            display: "flex", justifyContent: step === 0 ? "flex-end" : "space-between",
            marginTop: 28, paddingTop: 20, borderTop: `1px solid ${BRAND.border}`,
          }}>
            {step > 0 && (
              <button onClick={goPrev} style={styles.btnSecondary}>
                ← Back
              </button>
            )}
            {step < STEPS.length - 1 ? (
              <button onClick={goNext} style={styles.btnPrimary}>
                Continue →
              </button>
            ) : (
              <button onClick={() => alert("Form submitted! In production this would push to FormTitan/Salesforce.")} style={styles.btnSubmit}>
                Submit Registration
              </button>
            )}
          </div>
        </div>

        <p style={{ textAlign: "center", fontSize: 12, color: "#94a3b8", marginTop: 20 }}>
          Pulse Acute — Job Seeker Registration
        </p>
      </div>
    </div>
  );
}

const styles = {
  label: {
    display: "block", fontSize: 14, fontWeight: 600, color: BRAND.navy, marginBottom: 6, lineHeight: 1.4,
  },
  required: { color: BRAND.error, marginLeft: 2 },
  input: {
    width: "100%", padding: "12px 14px", fontSize: 15, borderRadius: 10,
    border: `1.5px solid ${BRAND.border}`, outline: "none", transition: "all 0.2s",
    backgroundColor: "#fff", color: BRAND.slate, boxSizing: "border-box",
    fontFamily: "'DM Sans', system-ui, sans-serif",
  },
  helperText: { fontSize: 12, color: "#94a3b8", margin: "6px 0 0", lineHeight: 1.5 },
  radioLabel: {
    display: "flex", alignItems: "center", gap: 8, padding: "10px 16px", borderRadius: 10,
    border: "1.5px solid", cursor: "pointer", fontSize: 14, fontWeight: 500, transition: "all 0.2s",
    userSelect: "none",
  },
  btnPrimary: {
    padding: "12px 28px", fontSize: 15, fontWeight: 600, borderRadius: 10, border: "none", cursor: "pointer",
    background: `linear-gradient(135deg, ${BRAND.navy}, ${BRAND.teal})`, color: "#fff",
    transition: "all 0.2s", fontFamily: "'DM Sans', system-ui, sans-serif",
  },
  btnSecondary: {
    padding: "12px 24px", fontSize: 15, fontWeight: 600, borderRadius: 10, cursor: "pointer",
    border: `1.5px solid ${BRAND.border}`, backgroundColor: "#fff", color: "#475569",
    transition: "all 0.2s", fontFamily: "'DM Sans', system-ui, sans-serif",
  },
  btnSubmit: {
    padding: "14px 32px", fontSize: 16, fontWeight: 700, borderRadius: 10, border: "none", cursor: "pointer",
    background: `linear-gradient(135deg, ${BRAND.teal}, #059669)`, color: "#fff",
    transition: "all 0.2s", fontFamily: "'DM Sans', system-ui, sans-serif",
    boxShadow: `0 4px 12px ${BRAND.teal}33`,
  },
};
