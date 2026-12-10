import React from 'react';

export default function IndexPage() {
  return <>
  <header className={"header"}>
    <a className={"brand"} href={"./"} aria-label={"Tall Bridge Education home"}>
      <img src={"media/tall-bridge-logo.webp"} alt={""} width={"38"} height={"48"} />
      <span>{"Tall Bridge "}<small>{"EDUCATION"}</small></span>
    </a>
    <button className={"menu-toggle"} type={"button"} aria-expanded={"false"} aria-controls={"site-menu"}><span className={"hamburger"} aria-hidden={"true"}></span><span>{"Menu"}</span></button>
    <nav className={"site-menu"} id={"site-menu"} aria-label={"Main navigation"}>
      <div className={"nav-group"}>
        <a href={"./"} aria-current={"page"}>{"Home"}</a>
        <a href={"tutors.html"}>{"Our Tutors"}</a>
        <a href={"kids.html"}>{"Kids"}</a>
        <a href={"business.html"}>{"Business"}</a>
        <a href={"#our-formula"}>{"Our Formula"}</a>
      </div>
      <div className={"nav-group nav-actions"}>
        <a className={"sign-up"} href={"account.html"}>{"Sign up"}</a>
        <a href={"account.html?view=login"}>{"Log in"}</a>
        <label className={"site-language"}><span>{"Language"}</span><select data-language aria-label={"Language"}>
  <option value={"en"} lang={"en"}>{"English"}</option>
  <option value={"zh-CN"} lang={"zh-CN"}>{"简体中文"}</option>
  <option value={"ar"} lang={"ar"}>{"العربية"}</option>
  <option value={"es"} lang={"es"}>{"Español"}</option>
  <option value={"de"} lang={"de"}>{"Deutsch"}</option>
  <option value={"fr"} lang={"fr"}>{"Français"}</option>
</select></label>
      </div>
    </nav>
  </header>
  <main>
    <section className={"hero"} aria-labelledby={"hero-title"}>
      <div className={"media"} aria-hidden={"true"}>
        <video className={"video-extension"} muted loop playsInline preload={"none"} poster={"media/hero-poster.webp"} aria-hidden={"true"}>
          <source media={"(max-width: 640px)"} src={"media/conversation-mobile.mp4"} type={"video/mp4"} />
          <source src={"media/conversation-loop.mp4"} type={"video/mp4"} />
        </video>
        <video autoPlay muted loop playsInline preload={"auto"} poster={"media/hero-poster.webp"} aria-hidden={"true"}>
          <source media={"(max-width: 640px)"} src={"media/conversation-mobile.mp4"} type={"video/mp4"} />
          <source src={"media/conversation-loop.mp4"} type={"video/mp4"} />
        </video>
      </div>
      <div className={"copy"}>
        <h1 id={"hero-title"}>{"A world of possibility."}<br /><span>{"Make it yours."}</span></h1>
        <p className={"intro"}>{"Speak with confidence, connect with people, learn English for the life you want to lead."}</p>
        <a className={"cta"} href={"account.html"}>{"Get started"}</a>
      </div>
    </section>
    <section className={"home-section home-about home-width"} id={"about"} aria-labelledby={"about-title"}>
      <div className={"home-about-heading"}>
        <p className={"home-eyebrow"}>{"About Tall Bridge Education"}</p>
        <h2 id={"about-title"}>{"English for the moments that matter."}</h2>
      </div>
      <div className={"home-about-copy"}>
        <p>{"We’re an online English learning platform for children, adults, and teams. Our work starts with a simple belief: talent is everywhere, and language can help more people access opportunity."}</p>
        <p>{"We help learners practise the English they’ll actually use, whether they’re raising a hand in class, starting a conversation in a new place, or helping a customer understand what happens next."}</p>
      </div>
    </section>

    <section className={"home-section home-width"} aria-labelledby={"pathways-title"}>
      <h2 id={"pathways-title"}>{"Find the right place to start"}</h2>
      <div className={"home-pathways"}>
        <article className={"home-pathway"}>
          <img src={"media/kids-lesson.webp"} width={"1100"} height={"618"} alt={""} loading={"lazy"} />
          <div><h3>{"English for kids"}</h3><p>{"Build reading, writing, and speaking confidence through stories, games, and one-to-one practice."}</p><a href={"kids.html"}>{"Explore Kids"}</a></div>
        </article>
        <article className={"home-pathway"}>
          <img src={"media/home-conversation.webp"} width={"900"} height={"506"} alt={""} loading={"lazy"} />
          <div><h3>{"Everyday English"}</h3><p>{"Work with a tutor on the conversations you want to have, from meeting new people to speaking up at work."}</p><a href={"tutors.html?audience=Adults+%26+business"}>{"Browse adult tutors"}</a></div>
        </article>
        <article className={"home-pathway"}>
          <img src={"media/business-coaching.webp"} width={"1100"} height={"618"} alt={""} loading={"lazy"} />
          <div><h3>{"English for customer support"}</h3><p>{"Coach your team to handle calls, chats, complaints, and handovers with clarity and empathy."}</p><a href={"business.html"}>{"Explore team training"}</a></div>
        </article>
      </div>
    </section>

    <section className={"home-width home-formula"} id={"our-formula"} tabIndex={"-1"} aria-labelledby={"home-formula-title"}>
      <div><h2 id={"home-formula-title"}>{"Our Formula"}</h2><p>{"Start with what you want to do in English. Then practise it."}</p></div>
      <ol>
        <li><strong>{"Choose a goal"}</strong><span>{"Pick a skill or a situation you want to feel more confident in."}</span></li>
        <li><strong>{"Practise with a tutor"}</strong><span>{"Work through a conversation or task that matters to you."}</span></li>
        <li><strong>{"Use your feedback"}</strong><span>{"Take one thing you learned into your next conversation."}</span></li>
      </ol>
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
      </nav>
    </div>
  </footer>
  </>;
}
