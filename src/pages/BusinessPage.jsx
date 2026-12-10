import React from 'react';

export default function BusinessPage() {
  return <>
  <header className={"header business-header"}>
    <a className={"brand"} href={"./"} aria-label={"Tall Bridge Education home"}>
      <img src={"media/tall-bridge-logo.webp"} alt={""} width={"30"} height={"38"} />
      <span>{"Tall Bridge "}<small>{"EDUCATION"}</small></span>
    </a>
    <button className={"menu-toggle"} type={"button"} aria-expanded={"false"} aria-controls={"site-menu"}><span className={"hamburger"} aria-hidden={"true"}></span><span>{"Menu"}</span></button>
    <nav className={"site-menu"} id={"site-menu"} aria-label={"Main navigation"}>
      <a href={"./"}>{"Home"}</a>
      <a href={"tutors.html"}>{"Our Tutors"}</a>
      <a href={"business.html"} aria-current={"page"}>{"Business"}</a>
    </nav>
  </header>
  <main className={"business-width"}>
    <section className={"biz-hero"} aria-labelledby={"biz-title"}>
      <div>
        <h1 id={"biz-title"}>{"English for customer support"}</h1>
        <p className={"biz-lead"}>{"Train your team to understand the issue, explain the solution and make the next step clear."}</p>
        <div className={"biz-actions"}><a className={"biz-button"} href={"#team-enquiry"}>{"Discuss team training"}</a><a className={"biz-button biz-button-secondary"} href={"#practice"}>{"Explore practice scenarios"}</a></div>
      </div>
      <aside className={"biz-outcomes"} aria-label={"Training outcomes"}>
        <h2>{"What your team will practise"}</h2>
        <ul><li>{"Clarify requests on calls and live chat"}</li><li>{"Handle complaints with empathy"}</li><li>{"Write useful follow-ups and handovers"}</li></ul>
      </aside>
    </section>

    <section className={"biz-section"} id={"practice"} aria-labelledby={"programmes"}>
      <h2 id={"programmes"}>{"Practise the situations your team handles"}</h2>
      <div className={"biz-tabs"} role={"tablist"} aria-label={"Customer support scenarios"}>
        <button type={"button"} role={"tab"} id={"tab-technology"} aria-controls={"scene-technology"} aria-selected={"true"} tabIndex={"0"}>{"Technology"}</button>
        <button type={"button"} role={"tab"} id={"tab-healthcare"} aria-controls={"scene-healthcare"} aria-selected={"false"} tabIndex={"-1"}>{"Healthcare"}</button>
        <button type={"button"} role={"tab"} id={"tab-aviation"} aria-controls={"scene-aviation"} aria-selected={"false"} tabIndex={"-1"}>{"Aviation"}</button>
        <button type={"button"} role={"tab"} id={"tab-construction"} aria-controls={"scene-construction"} aria-selected={"false"} tabIndex={"-1"}>{"Construction"}</button>
        <button type={"button"} role={"tab"} id={"tab-retail"} aria-controls={"scene-retail"} aria-selected={"false"} tabIndex={"-1"}>{"Retail"}</button>
      </div>
      <article className={"biz-scene"} role={"tabpanel"} id={"scene-technology"} aria-labelledby={"tab-technology"} tabIndex={"0"}>
        <div><h3>{"Troubleshoot a login issue"}</h3><p>{"Ask what the customer sees, explain one step at a time and confirm they can sign in."}</p></div>
        <div className={"biz-dialogue"}>
          <p><strong>{"Customer"}</strong>{"I reset my password, but I still can’t sign in."}</p>
          <p><strong>{"Support team"}</strong>{"What message do you see after you enter the new password?"}</p>
        </div>
      </article>
      <article className={"biz-scene"} role={"tabpanel"} id={"scene-healthcare"} aria-labelledby={"tab-healthcare"} tabIndex={"0"} hidden>
        <div><h3>{"Guide a patient through an appointment change"}</h3><p>{"Confirm the new time and tell the patient where to go and whom to contact."}</p></div>
        <div className={"biz-dialogue"}>
          <p><strong>{"Patient"}</strong>{"My appointment moved. Where do I check in now?"}</p>
          <p><strong>{"Support team"}</strong>{"You’re now booked for Tuesday. Please check in at the main reception desk."}</p>
        </div>
      </article>
      <article className={"biz-scene"} role={"tabpanel"} id={"scene-aviation"} aria-labelledby={"tab-aviation"} tabIndex={"0"} hidden>
        <div><h3>{"Help a passenger after a delay"}</h3><p>{"Acknowledge the concern, check the passenger’s options and explain when they’ll get an update."}</p></div>
        <div className={"biz-dialogue"}>
          <p><strong>{"Passenger"}</strong>{"Will I miss my connection?"}</p>
          <p><strong>{"Support team"}</strong>{"I’ll check your connection and let you know what options are available."}</p>
        </div>
      </article>
      <article className={"biz-scene"} role={"tabpanel"} id={"scene-construction"} aria-labelledby={"tab-construction"} tabIndex={"0"} hidden>
        <div><h3>{"Respond to a maintenance report"}</h3><p>{"Clarify the issue, record it accurately and tell the client when they’ll hear back."}</p></div>
        <div className={"biz-dialogue"}>
          <p><strong>{"Client"}</strong>{"Water is coming through the ceiling again."}</p>
          <p><strong>{"Support team"}</strong>{"I’ll flag this for urgent follow-up. Which room is affected?"}</p>
        </div>
      </article>
      <article className={"biz-scene"} role={"tabpanel"} id={"scene-retail"} aria-labelledby={"tab-retail"} tabIndex={"0"} hidden>
        <div><h3>{"Handle a return request"}</h3><p>{"Check the order, explain the return policy and confirm what the customer needs to do."}</p></div>
        <div className={"biz-dialogue"}>
          <p><strong>{"Customer"}</strong>{"Can I return this if I’ve opened it?"}</p>
          <p><strong>{"Support team"}</strong>{"Let me check the policy for this item. Could you share your order number?"}</p>
        </div>
      </article>
    </section>

    <section className={"biz-section biz-coaching"} aria-labelledby={"coaching"}>
      <h2 id={"coaching"}>{"How group coaching works"}</h2>
      <ol>
        <li><strong>{"Set a baseline"}</strong><span>{"Try a workplace scenario."}</span></li>
        <li><strong>{"Practise together"}</strong><span>{"Role-play and get feedback."}</span></li>
        <li><strong>{"Check progress"}</strong><span>{"Score a similar task for clarity, tone and next steps."}</span></li>
      </ol>
    </section>

    <section className={"biz-section"} aria-labelledby={"industries"}>
      <h2 id={"industries"}>{"Industries we train for"}</h2>
      <ul className={"biz-industries"}>
        <li>{"Technology & SaaS"}</li>
        <li>{"Healthcare & social care"}</li>
        <li>{"Aviation & airports"}</li>
        <li>{"Construction & property"}</li>
        <li>{"Banking, fintech & insurance"}</li>
        <li>{"Telecoms & utilities"}</li>
        <li>{"Retail & e-commerce"}</li>
        <li>{"Hospitality & tourism"}</li>
        <li>{"Logistics & delivery"}</li>
        <li>{"Contact centres & outsourcing"}</li>
        <li>{"Education & public services"}</li>
      </ul>
    </section>

    <section className={"biz-cta"} id={"team-enquiry"} aria-labelledby={"contact-heading"}>
      <div><h2 id={"contact-heading"}>{"Let’s talk about your team"}</h2><p>{"Tell us your industry and one situation you want your team to handle better."}</p></div>
      <a className={"biz-button"} href={"https://wa.me/message/MUXNECAUEGQRH1"}>{"Talk to us on WhatsApp"}</a>
    </section>
  </main>
  <footer className={"site-footer"}>
    <div className={"footer-content"}>
      <a className={"brand"} href={"./"} aria-label={"Tall Bridge Education home"}>
        <img src={"media/tall-bridge-logo.webp"} alt={""} width={"30"} height={"38"} />
        <span>{"Tall Bridge "}<small>{"EDUCATION"}</small></span>
      </a>
      <nav aria-labelledby={"footer-teachers"}>
        <h2 id={"footer-teachers"}>{"For teachers"}</h2>
        <a href={"https://wa.me/message/MUXNECAUEGQRH1"}>{"Teach with us"}</a>
      </nav>
      <nav aria-labelledby={"footer-students"}>
        <h2 id={"footer-students"}>{"For students"}</h2>
        <a href={"tutors.html"}>{"Find a tutor"}</a>
        <a href={"account.html?view=login"}>{"Student login"}</a>
      </nav>
      <nav aria-labelledby={"footer-support"}>
        <h2 id={"footer-support"}>{"Support"}</h2>
        <a href={"https://wa.me/message/MUXNECAUEGQRH1"}>{"Contact us"}</a>
        <label className={"site-language"}><span>{"Language"}</span><select data-language aria-label={"Language"}>
  <option value={"en"} lang={"en"}>{"English"}</option>
  <option value={"zh-CN"} lang={"zh-CN"}>{"简体中文"}</option>
  <option value={"ar"} lang={"ar"}>{"العربية"}</option>
  <option value={"es"} lang={"es"}>{"Español"}</option>
  <option value={"de"} lang={"de"}>{"Deutsch"}</option>
  <option value={"fr"} lang={"fr"}>{"Français"}</option>
</select></label>
      </nav>
    </div>
  </footer>
  </>;
}
