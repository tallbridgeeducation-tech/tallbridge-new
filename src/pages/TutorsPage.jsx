import React from 'react';

export default function TutorsPage() {
  return <>
  <header className={"header tutor-header"}>
    <a className={"brand"} href={"./"} aria-label={"Tall Bridge Education home"}>
      <img src={"media/tall-bridge-logo.webp"} alt={""} width={"30"} height={"38"} />
      <span>{"Tall Bridge "}<small>{"EDUCATION"}</small></span>
    </a>
    <button className={"menu-toggle"} type={"button"} aria-expanded={"false"} aria-controls={"site-menu"}><span className={"hamburger"} aria-hidden={"true"}></span><span>{"Menu"}</span></button>
    <nav className={"site-menu"} id={"site-menu"} aria-label={"Main navigation"}>
      <a href={"./"}>{"Home"}</a>
      <a href={"tutors.html"}>{"Our Tutors"}</a>
      <a href={"account.html?view=login"}>{"Log in"}</a>
      <a className={"signup-link"} href={"account.html"}>{"Sign up"}</a>
    </nav>
  </header>
  <main className={"tutor-main"} id={"tutor-main"}></main>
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
