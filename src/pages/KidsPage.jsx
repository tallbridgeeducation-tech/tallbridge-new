import React from 'react';

export default function KidsPage() {
  return <>
  <header className={"header kids-header"}>
    <a className={"brand"} href={"./"} aria-label={"Tall Bridge Education home"}>
      <img src={"media/tall-bridge-logo.webp"} alt={""} width={"30"} height={"38"} />
      <span>{"Tall Bridge "}<small>{"EDUCATION"}</small></span>
    </a>
  </header>
  <main>
    <section className={"kids-hero kids-width"} aria-labelledby={"kids-heading"}>
      <div className={"kids-copy"}>
        <p className={"kids-label"}>{"Tall Bridge Kids"}</p>
        <h1 id={"kids-heading"}>{"Big ideas."}<br />{"Braver English."}</h1>
        <p className={"kids-lead"}>{"Help your child find the words to tell a story, join a classroom discussion, or make a new friend. Explore one-to-one online English practice built around the way children learn."}</p>
        <a className={"kids-button"} href={"kids-tutors.html"}>{"Book a session"}</a>
      </div>
      <figure className={"kids-figure"}>
        <img src={"media/kids-lesson.webp"} width={"1100"} height={"618"} alt={"A young learner and an adult tutor on a video call"} />
      </figure>
    </section>
    <section className={"kids-skills kids-width"} aria-labelledby={"skills-heading"}>
      <h2 id={"skills-heading"}>{"How we support our kiddies"}</h2>
      <p>{"Every child starts somewhere different. We build lessons around what your child already knows and what they’re ready to try next."}</p>
      <div className={"skill-tabs"} role={"tablist"} aria-label={"English skills"}>
        <button type={"button"} id={"tab-reading"} role={"tab"} aria-controls={"skill-reading"} aria-selected={"true"} tabIndex={"0"}>{"1. Reading"}</button>
        <button type={"button"} id={"tab-writing"} role={"tab"} aria-controls={"skill-writing"} aria-selected={"false"} tabIndex={"-1"}>{"2. Writing"}</button>
        <button type={"button"} id={"tab-speaking"} role={"tab"} aria-controls={"skill-speaking"} aria-selected={"false"} tabIndex={"-1"}>{"3. Speaking and listening"}</button>
        <button type={"button"} id={"tab-school"} role={"tab"} aria-controls={"skill-school"} aria-selected={"false"} tabIndex={"-1"}>{"4. School support"}</button>
      </div>
      <article className={"skill-panel"} id={"skill-reading"} role={"tabpanel"} aria-labelledby={"tab-reading"} tabIndex={"0"}>
        <div className={"skill-art"}><img src={"media/kids-skill-1.webp"} width={"640"} height={"427"} alt={""} /></div>
        <div className={"skill-copy"}><h3>{"Reading"}</h3><p>{"From picture books to reading with understanding."}</p><ul><li>{"Read aloud with more fluency"}</li><li>{"Work out unfamiliar words from context"}</li><li>{"Retell a story and explain what might happen next"}</li></ul></div>
      </article>
      <article className={"skill-panel"} id={"skill-writing"} role={"tabpanel"} aria-labelledby={"tab-writing"} tabIndex={"0"} hidden>
        <div className={"skill-art"}><img src={"media/kids-skill-2.webp"} width={"640"} height={"427"} alt={""} /></div>
        <div className={"skill-copy"}><h3>{"Writing"}</h3><p>{"Turn small ideas into writing they’re proud to share."}</p><ul><li>{"Build clear sentences with the right words"}</li><li>{"Practise grammar and punctuation as they write"}</li><li>{"Plan stories and put ideas in order"}</li></ul></div>
      </article>
      <article className={"skill-panel"} id={"skill-speaking"} role={"tabpanel"} aria-labelledby={"tab-speaking"} tabIndex={"0"} hidden>
        <div className={"skill-art"}><img src={"media/kids-skill-3.webp"} width={"640"} height={"427"} alt={""} /></div>
        <div className={"skill-copy"}><h3>{"Speaking and listening"}</h3><p>{"Give children space to find their voice in English."}</p><ul><li>{"Practise pronunciation through games"}</li><li>{"Take turns, ask questions and keep a conversation going"}</li><li>{"Listen for details and explain ideas in their own words"}</li></ul></div>
      </article>
      <article className={"skill-panel"} id={"skill-school"} role={"tabpanel"} aria-labelledby={"tab-school"} tabIndex={"0"} hidden>
        <div className={"skill-art"}><img src={"media/kids-skill-4.webp"} width={"640"} height={"427"} alt={""} /></div>
        <div className={"skill-copy"}><h3>{"School support"}</h3><p>{"Build the English children can use in the classroom."}</p><ul><li>{"Follow instructions and ask for clarification"}</li><li>{"Practise the language used in school subjects"}</li><li>{"Explain an answer or prepare a short presentation"}</li></ul></div>
      </article>
    </section>
    <section className={"kids-trial kids-width"} id={"trial"} aria-labelledby={"trial-heading"}>
      <div>
        <h2 id={"trial-heading"}>{"Help your child use English with confidence"}</h2>
        <p>{"Meet the Kids tutors and choose who your child would like to try a 25-minute lesson with."}</p>
        <p className={"kids-preview"}>{"Preview only. Availability and pricing are illustrative."}</p>
      </div>
      <a className={"kids-button"} href={"kids-tutors.html"}>{"Book a session"}</a>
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
